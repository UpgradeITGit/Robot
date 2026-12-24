#!/usr/bin/env python3
"""RE·FORMER founding-lodtrækning – rækkefølge blandt alle tilmeldte.

Input: CSV eksporteret fra ActiveCampaign liste 48 med kolonnerne
  id, email, tilmeldt (YYYY-MM-DD), henvist_af (kontakt-ID eller veninde-kode, eller tom),
  min_kode (veninde-kode fra re-former.dk, eller tom), status (1 = aktiv)
Regler (besluttet 24/12-2026, kan justeres i REGLER nedenfor):
  - Alle aktive tilmeldte har 1 lod.
  - +1 lod for tilmelding før TIDLIG_FRIST.
  - Veninde: når B tilmelder sig via A's link (henvist_af = A's id), og B ikke er A selv
    og ikke var på listen før, får A +1 og B +1.
  - Højst MAX_EKSTRA ekstra lodder pr. person.
Lodtrækningen giver en fuld rækkefølge (vægtet, uden tilbagelægning). De første 200
får købsadgang først; resten går videre i bølger, til alle 200 pladser er solgt.

Gennemsigtighed: seed er en offentlig tekst, der vælges/oplæses ved lodtrækningen
(fx "RE-FORMER 2027-01-15 kl. 12:00 + vidnets navn"). Samme seed + samme CSV giver
altid samme resultat, så det kan efterprøves.

Brug: python3 lodtraekning.py liste48.csv "SEED-TEKST" > resultat.csv
"""
import csv, hashlib, sys

TIDLIG_FRIST = "2027-01-01"
MAX_EKSTRA = 3

def lodder(rows):
    aktive = {r["id"]: r for r in rows if r.get("status", "1") == "1"}
    ekstra = {i: 0 for i in aktive}
    for i, r in aktive.items():
        if r["tilmeldt"] < TIDLIG_FRIST:
            ekstra[i] += 1
    kode = {(r.get("min_kode") or "").strip().lower(): i for i, r in aktive.items() if (r.get("min_kode") or "").strip()}
    for i, r in aktive.items():
        ref = (r.get("henvist_af") or "").strip()
        ref = kode.get(ref.lower(), ref)
        if ref and ref != i and ref in aktive and aktive[ref]["tilmeldt"] <= r["tilmeldt"]:
            ekstra[ref] += 1
            ekstra[i] += 1
    return {i: 1 + min(MAX_EKSTRA, e) for i, e in ekstra.items()}

def u(seed, i):
    h = hashlib.sha256(f"{seed}|{i}".encode()).digest()
    return (int.from_bytes(h[:8], "big") + 1) / (2**64 + 2)

def main():
    path, seed = sys.argv[1], sys.argv[2]
    with open(path, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    w = lodder(rows)
    # Efraimidis–Spirakis: nøgle = u^(1/vægt); størst først
    order = sorted(w, key=lambda i: u(seed, i) ** (1 / w[i]), reverse=True)
    out = csv.writer(sys.stdout)
    out.writerow(["plads_i_raekkefoelge", "id", "lodder", "boelge"])
    for n, i in enumerate(order, 1):
        out.writerow([n, i, w[i], 1 + (n - 1) // 200])

if __name__ == "__main__":
    main()

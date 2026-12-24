<?php
/* RE·FORMER: antal i puljen (aktive kontakter på ActiveCampaign-liste 48).
   Henter tallet på serveren, så API-nøglen aldrig kommer ud i browseren.
   Svaret caches i 5 minutter. Nøglen ligger i taeller-config.php (ikke i git). */
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');

$LISTE = 48;
$CACHE = __DIR__ . '/.taeller-cache.json';
$LEVETID = 300;

if (is_file($CACHE) && time() - filemtime($CACHE) < $LEVETID) {
  readfile($CACHE); exit;
}

$cfg = __DIR__ . '/taeller-config.php';
if (!is_file($cfg)) { http_response_code(503); echo '{"fejl":"mangler config"}'; exit; }
require $cfg; /* definerer $AC_URL og $AC_KEY */

$url = rtrim($AC_URL, '/') . '/api/3/contacts?listid=' . $LISTE . '&status=1&limit=1';
$ch = curl_init($url);
curl_setopt_array($ch, [
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 8,
  CURLOPT_HTTPHEADER => ['Api-Token: ' . $AC_KEY, 'Accept: application/json'],
]);
$svar = curl_exec($ch);
$kode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
unset($ch);

$data = json_decode((string)$svar, true);
if ($kode !== 200 || !isset($data['meta']['total'])) {
  if (is_file($CACHE)) { readfile($CACHE); exit; }   /* brug sidste kendte tal */
  http_response_code(502); echo '{"fejl":"ingen data"}'; exit;
}

$ud = json_encode(['tilmeldte' => (int)$data['meta']['total'], 'opdateret' => date('c')]);
@file_put_contents($CACHE, $ud, LOCK_EX);
echo $ud;

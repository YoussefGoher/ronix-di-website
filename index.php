<?php
// RONIX DI DEC-03 demo entry page for PHP hosting. Adds a fresh CSP nonce to the Angular page on every request,
// as demo/competition/node/server.js does for Node.js hosting.
declare(strict_types=1);

// ?lang=ar selects the page whose link-preview tags are Arabic. The app reads the same parameter.
$template = ($_GET['lang'] ?? '') === 'ar' ? 'index.ar.template.html' : 'index.template.html';
$html = file_get_contents(__DIR__ . '/' . $template);
if ($html === false) {
    http_response_code(500);
    exit;
}
$nonce = base64_encode(random_bytes(16));
header_remove('X-Powered-By');
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header("Content-Security-Policy: default-src 'none'; script-src 'self' 'nonce-$nonce'; style-src 'self' 'nonce-$nonce'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; form-action 'none'; base-uri 'self'; frame-ancestors 'none'");
echo str_replace('RONIX_CSP_NONCE', $nonce, $html);

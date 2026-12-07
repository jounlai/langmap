<?php
/**
 * index.php — front controller for the SSR SEO "big-text" pages.
 *
 * Canonical URLs (UI prefix always required):
 *     /{ui}/                    -> per-UI hub
 *     /{ui}/wordmap/            -> Word Map index
 *     /{ui}/word/               -> word index (one page per word)
 *     /{ui}/word/{wordID}       -> e.g. /en/word/chocolate
 *     /{ui}/wordmap/{langID}    -> Word Map language page
 *     /{ui}/hanmap/             -> Han Map index
 *     /{ui}/hanmap/{langID}     -> Han Map language page
 *  where {ui} is one of SEO_UI_LANGS.
 *
 * Legacy / non-prefixed paths 301-redirect to the /en/ equivalent:
 *     /                  -> /en/
 *     /wordmap/...       -> /en/wordmap/...
 *     /hanmap/...        -> /en/hanmap/...
 *     /word/..., /trivia/... -> /en/word/..., /en/trivia/...
 *  Any other path without a UI prefix has no /en twin: 404, not 301.
 *
 * Run locally with PHP's built-in server:
 *     php -S localhost:8080 router.php
 */

declare(strict_types=1);

// The decoded SEO JSON is far larger than the files (seo/README.md, "PHP-FPM
// memory limit"): a Han Map language page peaks near 250 MB. With the server's
// 256 MB default, every Han Map trivia article and some Han Map language pages
// (/en/hanmap/ko) were a 500 on 2026-12-07. Raise it here as well, in case the
// pool setting in the README is not in place; ini_set is ignored if the pool
// pins memory_limit with php_admin_value, which is the intended setup.
(static function (): void {
    $v = trim((string) ini_get('memory_limit'));
    if ($v === '' || $v === '-1') return;
    $n = (float) $v;
    $u = strtoupper(substr($v, -1));
    $mb = $u === 'G' ? $n * 1024 : ($u === 'M' ? $n : ($u === 'K' ? $n / 1024 : $n / 1048576));
    if ($mb < 512) @ini_set('memory_limit', '512M');
})();

require_once __DIR__ . '/seo/lib.php';

// Determine the requested path. Prefer an explicit route from router.php,
// otherwise parse REQUEST_URI.
$path = $_GET['__seo_route'] ?? parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$path = '/' . trim((string) $path, '/');

/** 301 to the /en equivalent of a (UI-less) path, preserving query string. */
function seo_redirect_to_en(string $path): void
{
    $target = '/en' . ($path === '/' ? '/' : $path);
    $qs = $_SERVER['QUERY_STRING'] ?? '';
    // Drop the internal routing param if present.
    parse_str($qs, $q);
    unset($q['__seo_route']);
    $clean = http_build_query($q);
    if ($clean !== '') {
        $target .= '?' . $clean;
    }
    header('Location: ' . $target, true, 301);
    http_response_code(301);
    exit;
}

// Sitemap for the SEO pages (generated; UI-agnostic, no prefix).
// /sitemap-seo.xml is the INDEX; the URLs live in /sitemap-seo-<n>.xml parts,
// because one file with 19 hreflang alternates per URL was at 94.9% of the
// 52,428,800-byte limit, over which the whole file is rejected rather than
// truncated. seo/sitemap.php reads $seo_sitemap_part.
// /sitemap-seo.xml serves the static index that tools/build_seo_sitemaps.js
// writes, instead of rendering it live. Rendering decodes every *_seo.json at
// once (~250 MB with trivia), which runs past PHP-FPM's memory_limit and gave
// a 500. The live render also pointed at uncompressed parts that production
// nginx does not route to PHP, so they all 404'd. The static index points at
// the .xml.gz parts, which nginx serves directly.
if ($path === '/sitemap-seo.xml') {
    $idx = __DIR__ . '/sitemap-seo-index.xml';
    if (!is_file($idx)) {
        seo_404('Sitemap not built', 'en');
        return;
    }
    header('Content-Type: application/xml; charset=utf-8');
    header('Content-Length: ' . filesize($idx));
    readfile($idx);
    return;
}
if (preg_match('#^/sitemap-seo-([0-9]{1,3})\.xml$#', $path, $m)) {
    header('Location: /sitemap-seo-' . $m[1] . '.xml.gz', true, 301);
    return;
}

// Split off the first path segment as the (candidate) UI lang.
$segs = $path === '/' ? [] : explode('/', ltrim($path, '/'));
$first = $segs[0] ?? '';
$ui = seo_ui_norm($first);

if ($ui === null) {
    // A legacy SEO address (/, /wordmap/ja, /trivia/x) 301s to its /en/ twin.
    // Anything else — a mistyped /wordmap.htm, /favicon.ico, /zh-Hans/ — has
    // no page under /en/ either, and a permanent redirect that only lands on
    // the 404 is cached by browsers and crawlers: 404 here (rally 2026-11-14 r06).
    if ($path === '/' || in_array($first, ['wordmap', 'hanmap', 'word', 'trivia'], true)) {
        seo_redirect_to_en($path);
        return;
    }
    seo_404('No SEO page for: ' . $path, 'en');
    return;
}

// We have a UI prefix. Inspect the rest: /{ui}, /{ui}/{map}, /{ui}/{map}/{id}.
$rest = array_slice($segs, 1);
$seo_ui = $ui;

// /{ui} or /{ui}/  -> per-UI hub.
if (count($rest) === 0) {
    header('Content-Type: text/html; charset=utf-8');
    seo_render_hub($seo_ui);
    return;
}

$map = $rest[0];

// /{ui}/trivia[/{slug}] — the long-form articles. Slugs are kebab-case, so
// they need a looser pattern than the language codes below.
if ($map === 'trivia') {
    $seo_id = isset($rest[1]) ? rawurldecode($rest[1]) : '';
    if (count($rest) > 2) {
        seo_404('Page not found', $seo_ui);
        return;
    }
    if ($seo_id !== '' && !preg_match('#^[a-z0-9][a-z0-9\-]*$#', $seo_id)) {
        seo_404('Invalid article id.', $seo_ui);
        return;
    }
    header('Content-Type: text/html; charset=utf-8');
    require __DIR__ . '/seo/trivia.php';
    return;
}

// /{ui}/word[/{id}] — one page per WORD, the other slice of the same data.
// Word ids are the concept keys in words/*.js: lowercase, digits, underscore
// (n99, zh_tang has none here but the class is the same as word_manifest's).
if ($map === 'word') {
    $seo_id = isset($rest[1]) ? rawurldecode($rest[1]) : '';
    if (count($rest) > 2) {
        seo_404('Page not found', $seo_ui);
        return;
    }
    if ($seo_id !== '' && !preg_match('#^[a-z0-9_]+$#', $seo_id)) {
        seo_404('Invalid word id.', $seo_ui);
        return;
    }
    header('Content-Type: text/html; charset=utf-8');
    require __DIR__ . '/seo/word.php';
    return;
}

if ($map === 'wordmap' || $map === 'hanmap') {
    $seo_id = isset($rest[1]) ? rawurldecode($rest[1]) : '';
    // Reject deeper paths (/{ui}/wordmap/x/y).
    if (count($rest) > 2) {
        seo_404('Page not found', $seo_ui);
        return;
    }
    // Basic id sanity: codes are [A-Za-z0-9_:-]. Reject path tricks.
    if ($seo_id !== '' && !preg_match('#^[A-Za-z0-9_:\-]+$#', $seo_id)) {
        seo_404('Invalid language id.', $seo_ui);
        return;
    }
    // A language whose code we corrected keeps its old URL working, but the
    // 301 now happens inside seo/{map}.php, after that map's own lookup has
    // failed — the two maps do not share a code space, and pko/pst/paa/phm are
    // live Han Map codes while the Word Map has moved them to p_kor/p_sit/etc.
    header('Content-Type: text/html; charset=utf-8');
    require __DIR__ . '/seo/' . $map . '.php';
    return;
}

seo_404('No SEO page for: ' . $path, $seo_ui);


/** Render the per-UI hub page (/{ui}/). */
function seo_render_hub(string $ui): void
{
    seo_head([
        'title' => seo_t($ui, 'hub_title', ['n' => seo_int(seo_counts()['langs'], $ui)]),
        'description' => seo_t($ui, 'hub_desc', ['n' => seo_int(seo_counts()['langs'], $ui)]),
        'canonical' => SEO_SITE . seo_path($ui, ''),
        'ui' => $ui,
        'altpath' => '/',
    ]);
    echo '<header class="seo-hero"><h1>' . e(seo_t($ui, 'hub_h1')) . '</h1>'
        . '<p class="sub">' . e(seo_t($ui, 'hub_sub')) . '</p></header>';
    echo '<section class="seo-section"><h2>' . e(seo_t($ui, 'maps')) . '</h2><ul class="seo-index-list">'
        . '<li><a href="' . e(seo_path($ui, 'wordmap')) . '">' . e(seo_t($ui, 'wm_link')) . '</a></li>'
        // The word index. It is the crawl entry point for /{ui}/word/*, which
        // in turn links out to every language page — so this one line is what
        // makes 86 x 19 pages reachable without touching robots.txt.
        . '<li><a href="' . e(seo_path($ui, 'word')) . '">' . e(seo_t($ui, 'wd_link')) . '</a></li>'
        . '<li><a href="' . e(seo_path($ui, 'hanmap')) . '">' . e(seo_t($ui, 'hm_link')) . '</a></li>'
        . '<li><a href="' . e(seo_path($ui, 'trivia')) . '">' . e(seo_t($ui, 'tri_link')) . '</a></li>'
        . '<li><a href="/sinosphere/" lang="en" dir="ltr">Sinosphere</a></li>'
        . '<li><a href="' . e(seo_home($ui)) . '">' . e(seo_t($ui, 'home')) . '</a></li>'
        . '</ul></section>';
    seo_foot($ui);
}

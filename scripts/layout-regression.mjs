import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

function readRequiredFile(path) {
  assert.ok(existsSync(path), `Expected ${path} to exist`);
  return readFileSync(path, 'utf8');
}

const pkg = JSON.parse(readRequiredFile('package.json'));
const vercel = JSON.parse(readRequiredFile('vercel.json'));
const nav = readRequiredFile('src/components/NavBar.vue');
const visitorInfo = readRequiredFile('src/components/VisitorInfo.vue');
const app = readRequiredFile('src/App.vue');
const main = readRequiredFile('src/main.js');
const router = readRequiredFile('src/router/index.js');
const mockApi = readRequiredFile('src/services/mockApi.js');
const homeView = readRequiredFile('src/views/HomeView.vue');
const hero = readRequiredFile('src/components/HeroSection.vue');
const ticketView = readRequiredFile('src/views/TicketsView.vue');
const eventsView = readRequiredFile('src/views/EventsView.vue');
const cafeView = readRequiredFile('src/views/CafeView.vue');

function cssBlock(source, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = source.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `Expected to find CSS block for ${selector}`);
  return match[1];
}

function assertOpacityFromTweensAreSafe(source, label) {
  const matches = source.match(/gsap\.from\([^;]+?\}\);/gs) ?? [];
  const unsafe = matches.filter((block) => {
    return /opacity\s*:\s*0/.test(block) && !/immediateRender\s*:\s*false/.test(block);
  });

  assert.equal(unsafe.length, 0, `${label} animations must not gate route content visibility`);
}

const navCta = cssBlock(nav, '.nav-cta');
assert.match(navCta, /white-space\s*:\s*nowrap\s*;/, 'Buy Tickets CTA must stay on one line');
assert.match(navCta, /flex-shrink\s*:\s*0\s*;/, 'Buy Tickets CTA must not shrink until text overflows');
const hamburgerBlock = cssBlock(nav, '.hamburger');
assert.match(hamburgerBlock, /flex\s*:\s*0\s+0\s+44px\s*;/, 'Mobile hamburger must not shrink out of the phone viewport');
const navBlock = cssBlock(nav, '.nav');
assert.doesNotMatch(navBlock, /transform\s*:/, 'Navbar must not create a transform containing block for the mobile fixed drawer');
assert.match(nav, /watch\(\s*\(\)\s*=>\s*route\.path[\s\S]*?closeMobile\(\)/, 'Mobile menu must close when route changes');
assert.match(nav, /<Teleport\s+to=["']body["']>/, 'Mobile drawer must be teleported to body');
assert.match(nav, /class="mobile-drawer"/, 'Mobile drawer must be separate from desktop nav links');
assert.match(
  nav,
  /@media \(max-width: 860px\)[\s\S]*?\.nav\s*\{[\s\S]*?background\s*:\s*rgba\(248,\s*249,\s*250,\s*0\.94\)/,
  'Mobile home navbar must keep a visible solid background'
);
assert.match(
  nav,
  /@media \(max-width: 860px\)[\s\S]*?\.brand\s*\{[\s\S]*?max-width\s*:\s*calc\(100%\s*-\s*4rem\)/,
  'Mobile brand must leave room for the hamburger button'
);
const mobileDrawerBlock = cssBlock(nav, '.mobile-drawer');
assert.match(mobileDrawerBlock, /width\s*:\s*100dvw\s*;/, 'Mobile drawer must fit dynamic viewport width');
assert.match(mobileDrawerBlock, /height\s*:\s*100dvh\s*;/, 'Mobile drawer must fit dynamic viewport height');
assert.match(mobileDrawerBlock, /overflow-y\s*:\s*auto\s*;/, 'Mobile drawer must scroll internally on short phones');

assert.doesNotMatch(
  nav,
  /\.nav-links\s+a\s*\{[\s\S]*?padding\s*:\s*0\.4rem\s+0\s*;/,
  'Generic nav-link padding must not override the Buy Tickets CTA padding'
);

assert.doesNotMatch(
  nav,
  /gsap\.from\s*\(\s*navRef\.value[\s\S]*?opacity\s*:\s*0/,
  'Navbar visibility must not depend on a GSAP opacity-from animation'
);

const ticketRow = cssBlock(visitorInfo, '.ticket-row');
assert.match(ticketRow, /touch-action\s*:\s*pan-y\s*;/, 'Ticket rows should preserve vertical touch scrolling');

const facility = cssBlock(visitorInfo, '.facility');
assert.match(facility, /touch-action\s*:\s*pan-y\s*;/, 'Facility cards should preserve vertical touch scrolling');

assert.ok(pkg.dependencies?.['vue-router'], 'vue-router must be installed as an app dependency');
assert.ok(Array.isArray(vercel.rewrites), 'Vercel config must define SPA rewrites');
assert.ok(
  vercel.rewrites.some((rule) => rule.source === '/(.*)' && rule.destination === '/index.html'),
  'Vercel config must rewrite direct Vue Router URLs to index.html'
);

assert.match(main, /import\s+router\s+from\s+['"]\.\/router['"]/, 'main.js must import the app router');
assert.match(main, /\.use\(router\)\.mount\(['"]#app['"]\)/, 'Vue app must install router before mounting');

assert.match(app, /<RouterView\s*\/>|<router-view\s*\/>/, 'App.vue must render the active route');
assert.match(homeView, /<HeroSection\s*\/>/, 'Home route must keep the existing landing sections');
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero\s*\{[\s\S]*?text-align\s*:\s*center/,
  'Mobile home hero must center text content'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-grid\s*\{[\s\S]*?justify-items\s*:\s*center/,
  'Mobile home hero grid must center its children'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-grid\s*\{[\s\S]*?grid-template-columns\s*:\s*minmax\(0,\s*1fr\)/,
  'Mobile home hero grid column must be allowed to shrink to the viewport'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-text\s*\{[\s\S]*?align-items\s*:\s*center/,
  'Mobile home hero text stack must be centered'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-text\s*\{[\s\S]*?min-width\s*:\s*0/,
  'Mobile home hero text must be allowed to shrink inside the phone viewport'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-title\s*\{[\s\S]*?max-width\s*:\s*100%/,
  'Mobile home hero title must not overflow its text column'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-title\s*\{[\s\S]*?min-width\s*:\s*0/,
  'Mobile home hero title must not force a wider grid track'
);
assert.match(
  hero,
  /@media \(max-width: 600px\)[\s\S]*?\.hero-slices\s*\{[\s\S]*?justify-content\s*:\s*center/,
  'Mobile home hero image slices must stay centered'
);

for (const path of ['/', '/tickets', '/events', '/cafe']) {
  assert.match(router, new RegExp(`path:\\s*['"]${path.replace('/', '\\/')}['"]`), `Router must define ${path}`);
}

for (const viewName of ['HomeView', 'TicketsView', 'EventsView', 'CafeView']) {
  assert.match(router, new RegExp(`name:\\s*['"]${viewName}['"]`), `Router must name ${viewName}`);
}

for (const exportedFn of ['fetchTicketOptions', 'createTicketBooking', 'checkReservationStatus', 'fetchEvents', 'fetchCafeMenu']) {
  assert.match(mockApi, new RegExp(`export\\s+function\\s+${exportedFn}\\b`), `mockApi must export ${exportedFn}`);
}
assert.doesNotMatch(mockApi, /window\.setTimeout/, 'mock API must not depend on window.setTimeout');
assert.match(mockApi, /function\s+clonePayload\b/, 'mock API must provide a structuredClone fallback');

assert.match(ticketView, /mode\s*===\s*['"]group['"][\s\S]*?10|Math\.max\(\s*10/, 'Group reservations must enforce a 10-person minimum');
assert.match(ticketView, /checkReservationStatus/, 'Tickets page must consume mock reservation status API');
assert.match(ticketView, /createTicketBooking/, 'Tickets page must consume mock booking API');
assert.match(ticketView, /calendar-grid/, 'Tickets page must include a custom calendar grid');
assertOpacityFromTweensAreSafe(ticketView, 'Tickets page');

assert.match(eventsView, /fetchEvents/, 'Events page must fetch event data from mock API');
assert.match(eventsView, /Draggable|ScrollTrigger/, 'Events carousel must use GSAP Draggable or ScrollTrigger');
assert.match(eventsView, /gsap\.context/, 'Events GSAP animations must be scoped');
assert.match(eventsView, /ctx\?\.revert\(\)|ctx\.revert\(\)/, 'Events page must clean up GSAP context');
assertOpacityFromTweensAreSafe(eventsView, 'Events page');
assert.match(eventsView, /image-skeleton/, 'Events page must render image skeleton placeholders');
assert.match(eventsView, /@load="markImageLoaded/, 'Events images must clear skeletons on load');
assert.match(eventsView, /@error="markImageLoaded/, 'Events images must clear skeletons on error');

assert.match(cafeView, /fetchCafeMenu/, 'Cafe page must fetch menu data from mock API');
assert.match(cafeView, /Cafe Garden Celosia/, 'Cafe page must include Cafe Garden Celosia');
assert.match(cafeView, /Celosia Signature Resto/, 'Cafe page must include Celosia Signature Resto');
assert.match(cafeView, /menu-mosaic/, 'Cafe page must use an asymmetrical menu grid');
assert.match(cafeView, /gsap\.context/, 'Cafe GSAP animations must be scoped');
assert.match(cafeView, /ctx\?\.revert\(\)|ctx\.revert\(\)/, 'Cafe page must clean up GSAP context');
assertOpacityFromTweensAreSafe(cafeView, 'Cafe page');
assert.match(cafeView, /image-skeleton/, 'Cafe page must render image skeleton placeholders');
assert.match(cafeView, /@load="markImageLoaded/, 'Cafe images must clear skeletons on load');
assert.match(cafeView, /@error="markImageLoaded/, 'Cafe images must clear skeletons on error');

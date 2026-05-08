<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoUrl from '../assets/logo.png';

gsap.registerPlugin(ScrollTrigger);

const navRef = ref(null);
const mobileOpen = ref(false);
const route = useRoute();
const navItems = [
  { label: 'Home',    to: '/'        },
  { label: 'Tickets', to: '/tickets' },
  { label: 'Events',  to: '/events'  },
  { label: 'Cafe',    to: '/cafe'    },
];

let trigger = null;

onMounted(async () => {
  await nextTick();
  if (!navRef.value) return;

  trigger = ScrollTrigger.create({
    start: 60,
    end: 'max',
    toggleClass: { targets: navRef.value, className: 'is-solid' },
  });
});

onUnmounted(() => {
  trigger?.kill();
  document.body.style.overflow = '';
});

watch(mobileOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

watch(
  () => route.path,
  () => closeMobile()
);

function toggleMobile() { mobileOpen.value = !mobileOpen.value; }
function closeMobile()  { mobileOpen.value = false; }
</script>

<template>
  <header
    ref="navRef"
    class="nav"
    :class="{ 'is-open': mobileOpen, 'is-route-page': route.path !== '/' }"
  >
    <RouterLink :to="{ path: '/', hash: '#top' }" class="brand" @click="closeMobile">
      <img :src="logoUrl" alt="New Celosia logo" class="brand-logo" />
      <span class="brand-name">
        <span class="brand-line-1">New Celosia</span>
        <span class="brand-line-2">Taman Bunga</span>
      </span>
    </RouterLink>

    <nav class="nav-links" aria-label="Primary navigation">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        @click="closeMobile"
      >
        {{ item.label }}
      </RouterLink>
      <RouterLink
        to="/tickets"
        class="nav-cta"
        @click="closeMobile"
      >
        Buy Tickets
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </RouterLink>
    </nav>

    <button
      class="hamburger"
      :aria-expanded="String(mobileOpen)"
      :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
      type="button"
      @click="toggleMobile"
    >
      <span></span>
      <span></span>
    </button>
  </header>

  <Teleport to="body">
    <nav
      class="mobile-drawer"
      :class="{ 'is-open': mobileOpen }"
      :aria-hidden="String(!mobileOpen)"
      aria-label="Mobile navigation"
    >
      <RouterLink
        v-for="item in navItems"
        :key="`mobile-${item.to}`"
        :to="item.to"
        @click="closeMobile"
      >
        {{ item.label }}
      </RouterLink>
      <RouterLink
        to="/tickets"
        class="nav-cta"
        @click="closeMobile"
      >
        Buy Tickets
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </RouterLink>
    </nav>
  </Teleport>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem var(--gutter);
  padding-top: max(1rem, env(safe-area-inset-top));
  color: white;
  background: transparent;
  opacity: 1;
  transition:
    background      0.45s var(--ease-out-quart),
    color           0.45s var(--ease-out-quart),
    backdrop-filter 0.45s var(--ease-out-quart),
    box-shadow      0.45s var(--ease-out-quart),
    padding         0.45s var(--ease-out-quart);
}

.nav.is-solid {
  /* Opacity bumped to 0.96 — even if backdrop-filter glitches mid-scroll,
   * the navbar is still readable. The blur is a nice-to-have, not load-bearing. */
  background: rgba(248, 249, 250, 0.96);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  color: var(--text-dark);
  box-shadow: 0 1px 0 var(--line-light);
  padding-block: 0.7rem;
}

.nav.is-route-page {
  background: rgba(248, 249, 250, 0.96);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  color: var(--text-dark);
  box-shadow: 0 1px 0 var(--line-light);
}

/* ── Brand ──────────────────────────────────────────────────────────────── */
.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
  z-index: 110;
  position: relative;
}

.brand-logo {
  width: auto;
  height: 38px;
  object-fit: contain;
  display: block;
  transition: filter 0.4s var(--ease-out-quart);
}

/* When over the dark hero, lift the logo so it sits well on green.
 * If your 1.png is dark, this keeps it readable. Comment out if your
 * logo is already light-on-transparent. */
.nav:not(.is-solid) .brand-logo {
  filter: brightness(1.05);
}

.brand-name {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1;
}

.brand-line-1 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-line-2 {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.7;
  margin-top: 0.3rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ── Links ──────────────────────────────────────────────────────────────── */
.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
  font-size: 0.92rem;
  font-weight: 500;
}

.nav-links a:not(.nav-cta) {
  position: relative;
  padding: 0.4rem 0;
}

.nav-links a:not(.nav-cta)::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right center;
  transition: transform 0.45s var(--ease-out-expo);
}

.nav-links a:not(.nav-cta):hover::after {
  transform: scaleX(1);
  transform-origin: left center;
}

.nav-links a.router-link-active:not(.nav-cta)::after {
  transform: scaleX(1);
  transform-origin: left center;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  justify-content: center;
  min-width: max-content;
  padding: 0.7rem 1.3rem;
  border-radius: 999px;
  background: var(--bg-yellow);
  color: var(--text-dark);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.01em;
  white-space: nowrap;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);
  transition:
    background 0.3s ease,
    color      0.3s ease,
    transform  0.3s var(--ease-out-expo),
    box-shadow 0.3s ease;
}

.nav-cta svg {
  width: 14px;
  height: 14px;
  transition: transform 0.4s var(--ease-out-expo);
}

.nav-cta:hover {
  background: var(--bg-yellow-soft);
  transform: translateY(-1px);
}

.nav-cta:hover svg { transform: translateX(3px); }
.nav-cta:active { transform: translateY(0); }

.is-solid .nav-cta {
  background: var(--bg-dark-green);
  color: white;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04), 0 6px 18px rgba(27, 67, 50, 0.22);
}

.is-solid .nav-cta:hover { background: var(--bg-dark-green-soft); }

/* ── Hamburger ──────────────────────────────────────────────────────────── */
.mobile-drawer {
  position: fixed;
  inset: 0;
  z-index: 90;
  width: 100dvw;
  height: 100dvh;
  max-width: 100dvw;
  max-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(1rem, 4vh, 1.75rem);
  padding: max(6rem, calc(env(safe-area-inset-top) + 5rem)) var(--gutter) max(2rem, env(safe-area-inset-bottom));
  background: rgba(248, 249, 250, 0.98);
  color: var(--text-dark);
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 7vw, 2rem);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  transform: translateY(-100%);
  transition: transform 0.55s var(--ease-out-expo);
  pointer-events: none;
}

.mobile-drawer.is-open {
  transform: translateY(0);
  pointer-events: auto;
}

.mobile-drawer a:not(.nav-cta) {
  display: block;
  padding: 0.35rem 0;
}

.mobile-drawer .nav-cta {
  margin-top: 0.75rem;
  font-family: var(--font-body);
  font-size: 1rem;
  padding: 1rem 1.8rem;
  background: var(--bg-dark-green);
  color: white;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04), 0 8px 24px rgba(27, 67, 50, 0.28);
}

.hamburger {
  display: none;
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  background: transparent;
  border: 0;
  cursor: pointer;
  padding: 0;
  position: relative;
  z-index: 110;
  -webkit-tap-highlight-color: transparent;
}

.hamburger span {
  position: absolute;
  left: 11px;
  right: 11px;
  height: 2px;
  background: currentColor;
  border-radius: 2px;
  transition:
    transform 0.4s var(--ease-out-expo),
    top       0.4s var(--ease-out-expo);
}

.hamburger span:nth-child(1) { top: 17px; }
.hamburger span:nth-child(2) { top: 25px; }

.is-open .hamburger { color: var(--text-dark); }
.is-open .hamburger span:nth-child(1) { top: 21px; transform: rotate(45deg);  }
.is-open .hamburger span:nth-child(2) { top: 21px; transform: rotate(-45deg); }

/* ── Mobile drawer ──────────────────────────────────────────────────────── */
@media (max-width: 860px) {
  .nav {
    background: rgba(248, 249, 250, 0.94);
    backdrop-filter: blur(20px) saturate(150%);
    -webkit-backdrop-filter: blur(20px) saturate(150%);
    color: var(--text-dark);
    box-shadow: 0 1px 0 var(--line-light);
    padding: 0.7rem var(--gutter);
    padding-top: max(0.7rem, env(safe-area-inset-top));
  }

  .brand {
    max-width: calc(100% - 4rem);
  }

  .nav:not(.is-solid) .brand-logo {
    filter: none;
  }

  .hamburger {
    display: block;
    margin-left: 0.75rem;
    border: 1px solid rgba(27, 67, 50, 0.18);
    border-radius: 999px;
    background: rgba(27, 67, 50, 0.06);
  }

  .hamburger span {
    background: var(--text-dark);
  }

  .nav-links { display: none; }
  .mobile-drawer .nav-cta svg { width: 16px; height: 16px; }
}

@media (min-width: 861px) {
  .mobile-drawer { display: none; }
}

@media (max-width: 420px) {
  .brand-line-2 { display: none; }
  .brand-logo { height: 32px; }
}
</style>

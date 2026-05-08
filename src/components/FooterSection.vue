<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoUrl from '../assets/logo.png';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
let ctx = null;
const newsletterEmail = ref('');

const currentYear = new Date().getFullYear();

const columns = [
  {
    title: 'Visit',
    items: [
      { type: 'text', label: 'Jl. Candi Gedong Songo' },
      { type: 'text', label: 'Bandungan, Semarang 50662' },
      { type: 'text', label: 'Central Java, Indonesia' },
      { type: 'link', label: 'View on Google Maps →', href: '#' },
      { type: 'link', label: 'Get Directions →',     href: '#' },
    ],
  },
  {
    title: 'Contact',
    items: [
      { type: 'link', label: 'hello@newcelosia.id',       href: 'mailto:hello@newcelosia.id' },
      { type: 'link', label: 'press@newcelosia.id',       href: 'mailto:press@newcelosia.id' },
      { type: 'link', label: '+62 298 000 000',           href: 'tel:+62298000000' },
      { type: 'link', label: 'WhatsApp: +62 812 0000 000', href: '#' },
    ],
  },
  {
    title: 'Hours',
    items: [
      { type: 'text', label: 'Mon — Fri  ·  08:00–17:00' },
      { type: 'text', label: 'Sat — Sun  ·  07:00–18:00' },
      { type: 'text', label: 'Public Holidays  ·  07:00–18:00' },
      { type: 'text', label: 'Last entry 30 min before close' },
      { type: 'text', label: 'Closed: Idul Fitri Day 1' },
    ],
  },
  {
    title: 'Explore',
    items: [
      { type: 'link', label: 'About New Celosia',  href: '#' },
      { type: 'link', label: 'Events Calendar',    href: '#' },
      { type: 'link', label: 'Photo Gallery',      href: '#' },
      { type: 'link', label: 'Press Coverage',     href: '#' },
      { type: 'link', label: 'Careers',            href: '#' },
      { type: 'link', label: 'FAQ',                href: '#' },
    ],
  },
  {
    title: 'Follow',
    items: [
      { type: 'link', label: 'Instagram  @newcelosia',  href: '#' },
      { type: 'link', label: 'TikTok  @newcelosia',     href: '#' },
      { type: 'link', label: 'YouTube  /newcelosia',    href: '#' },
      { type: 'link', label: 'Facebook  /newcelosia',   href: '#' },
      { type: 'text', label: '420K+ followers' },
    ],
  },
];

const press = ['Tempo', 'Detik', 'Tatler Asia', 'Visit Java', 'CN Traveller', 'Femina'];

const legal = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Use',   href: '#' },
  { label: 'Cookie Notice',  href: '#' },
  { label: 'Sitemap',        href: '#' },
  { label: 'Accessibility',  href: '#' },
];

onMounted(async () => {
  await nextTick();
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    /* All animations are wrapped to be defensive:
     *   - immediateRender: false → CSS default state stays visible until trigger
     *   - once: true              → fires once, never reverses
     * If JS or ScrollTrigger fails for any reason, the footer is still
     * fully readable. Animations are an enhancement, not a gatekeeper. */
    const safeFrom = (selector, vars) =>
      gsap.from(selector, {
        ...vars,
        immediateRender: false,
        scrollTrigger: { ...vars.scrollTrigger, once: true },
      });

    safeFrom('.footer-mark, .footer-tagline', {
      y: 50, opacity: 0,
      duration: 1.1, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 92%' },
    });

    safeFrom('.footer-newsletter > *', {
      y: 30, opacity: 0,
      duration: 0.85, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer-newsletter', start: 'top 92%' },
    });

    safeFrom('.footer-col', {
      y: 30, opacity: 0,
      duration: 0.85, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer-cols', start: 'top 95%' },
    });

    safeFrom('.press-item', {
      y: 20, opacity: 0,
      duration: 0.7, stagger: 0.06, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer-press', start: 'top 95%' },
    });
  }, sectionRef.value);
});

onUnmounted(() => ctx?.revert());

function onSubscribe(e) {
  e.preventDefault();
  newsletterEmail.value = '';
}
</script>

<template>
  <footer id="contact" ref="sectionRef" class="footer">
    <div class="footer-inner">
      <!-- ── Top: brand + tagline ─────────────────────────────────────── -->
      <div class="footer-top">
        <div class="footer-mark">
          <img :src="logoUrl" alt="New Celosia logo" class="footer-logo" />
          <span>New Celosia</span>
        </div>

        <h2 class="footer-tagline">
          Where the slope of the mountain<br />
          becomes a tapestry of bloom.
        </h2>
      </div>

      <!-- ── Newsletter widget ────────────────────────────────────────── -->
      <div class="footer-newsletter">
        <div class="newsletter-text">
          <span class="newsletter-eyebrow">Stay in Bloom</span>
          <p>Monthly visitor tips, event invites, and the next bloom forecast — delivered.</p>
        </div>
        <form class="newsletter-form" @submit="onSubscribe">
          <input
            v-model="newsletterEmail"
            type="email"
            inputmode="email"
            placeholder="you@example.com"
            aria-label="Email address"
            required
          />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      <!-- ── Five columns ─────────────────────────────────────────────── -->
      <div class="footer-cols">
        <div
          v-for="col in columns"
          :key="col.title"
          class="footer-col"
        >
          <span class="footer-col-title">{{ col.title }}</span>
          <ul class="footer-col-list">
            <li v-for="(item, i) in col.items" :key="i">
              <a v-if="item.type === 'link'" :href="item.href">{{ item.label }}</a>
              <span v-else>{{ item.label }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- ── Press strip ──────────────────────────────────────────────── -->
      <div class="footer-press">
        <span class="press-eyebrow">As featured in</span>
        <ul class="press-list">
          <li v-for="(name, i) in press" :key="i" class="press-item">{{ name }}</li>
        </ul>
      </div>

      <!-- ── Bottom row ───────────────────────────────────────────────── -->
      <div class="footer-bottom">
        <span class="footer-copy">
          &copy; {{ currentYear }} Taman Bunga New Celosia. All rights reserved.
        </span>
        <ul class="footer-legal">
          <li v-for="(l, i) in legal" :key="i">
            <a :href="l.href">{{ l.label }}</a>
          </li>
        </ul>
        <span class="footer-credits">Crafted with care in Central Java.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-dark-green);
  color: rgba(255, 255, 255, 0.85);
  padding: clamp(4rem, 9vw, 7rem) var(--gutter) 2rem;
  padding-bottom: max(2rem, env(safe-area-inset-bottom));
  position: relative;
  overflow: hidden;
}

.footer::before {
  content: '';
  position: absolute;
  top: -20%;
  left: 30%;
  width: 30rem;
  height: 30rem;
  background: radial-gradient(circle, rgba(253, 208, 83, 0.14), transparent 60%);
  pointer-events: none;
}

.footer-inner {
  width: min(100%, var(--container));
  margin-inline: auto;
  position: relative;
}

/* ── Top row ────────────────────────────────────────────────────────────── */
.footer-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  padding-bottom: 3.5rem;
  border-bottom: 1px solid var(--line-dark);
}

.footer-mark {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.footer-logo {
  width: auto;
  height: 44px;
  object-fit: contain;
  filter: brightness(1.05);
}

.footer-tagline {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.5rem, 3vw, 2.4rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: white;
  max-width: 22ch;
  text-align: right;
  text-wrap: balance;
}

/* ── Newsletter ─────────────────────────────────────────────────────────── */
.footer-newsletter {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: center;
  padding: 3rem 0;
  border-bottom: 1px solid var(--line-dark);
}

.newsletter-eyebrow {
  display: block;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--bg-yellow);
  margin-bottom: 0.7rem;
}

.newsletter-text p {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.1rem, 1.6vw, 1.4rem);
  line-height: 1.3;
  color: white;
  max-width: 28ch;
}

.newsletter-form {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--line-dark);
  border-radius: 999px;
  padding: 0.4rem 0.4rem 0.4rem 1.4rem;
  max-width: 28rem;
  justify-self: end;
  width: 100%;
}

.newsletter-form input {
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  color: white;
  padding: 0.7rem 0.5rem;
  font-size: 0.95rem;
  min-width: 0;
}

.newsletter-form input::placeholder {
  color: rgba(255, 255, 255, 0.45);
}

.newsletter-form button {
  flex-shrink: 0;
  border: 0;
  cursor: pointer;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  background: var(--bg-yellow);
  color: var(--text-dark);
  font-weight: 600;
  font-size: 0.92rem;
  transition: background 0.3s ease, transform 0.3s var(--ease-out-expo);
}

.newsletter-form button:hover {
  background: var(--bg-yellow-soft);
  transform: translateY(-1px);
}

/* ── 5 columns ──────────────────────────────────────────────────────────── */
.footer-cols {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 2rem;
  padding: 3.5rem 0;
}

.footer-col {
  display: grid;
  gap: 0.55rem;
  font-size: 0.9rem;
  line-height: 1.55;
  align-content: start;
}

.footer-col-title {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--bg-yellow);
  margin-bottom: 0.7rem;
}

.footer-col-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.footer-col-list a {
  display: inline-block;
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s ease, color 0.3s ease;
  width: fit-content;
}

.footer-col-list a:hover {
  border-color: var(--bg-yellow);
  color: white;
}

/* ── Press strip ────────────────────────────────────────────────────────── */
.footer-press {
  padding: 2rem 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
  border-top: 1px solid var(--line-dark);
  border-bottom: 1px solid var(--line-dark);
}

.press-eyebrow {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
  margin-right: 1rem;
}

.press-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
}

.press-item {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 500;
  font-size: 1.05rem;
  color: rgba(255, 255, 255, 0.78);
  letter-spacing: -0.005em;
}

/* ── Bottom row ─────────────────────────────────────────────────────────── */
.footer-bottom {
  padding-top: 2rem;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1.5rem;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
}

.footer-legal {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.4rem 1.4rem;
}

.footer-legal a {
  transition: color 0.3s ease;
}

.footer-legal a:hover { color: white; }

.footer-credits {
  font-style: italic;
  text-align: right;
}

/* ── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 1080px) {
  .footer-cols { grid-template-columns: repeat(3, 1fr); gap: 2.25rem 2rem; }
}

@media (max-width: 860px) {
  .footer-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
  }
  .footer-tagline { text-align: left; }

  .footer-newsletter {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  .newsletter-form { justify-self: stretch; }

  .footer-bottom {
    grid-template-columns: 1fr;
    text-align: left;
  }
  .footer-legal { justify-content: flex-start; }
  .footer-credits { text-align: left; }
}

@media (max-width: 600px) {
  .footer-cols { grid-template-columns: repeat(2, 1fr); gap: 2rem 1.5rem; }
}

@media (max-width: 420px) {
  .footer-cols { grid-template-columns: 1fr; gap: 2rem; }
  .newsletter-form { padding: 0.4rem; }
  .newsletter-form button { padding: 0.75rem 1.1rem; font-size: 0.85rem; }
}
</style>

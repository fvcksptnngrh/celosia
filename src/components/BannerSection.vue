<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const email = ref('');
let ctx = null;

onMounted(async () => {
  await nextTick();
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    gsap.from('.banner-art', {
      x: -40,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 80%' },
    });

    gsap.from('.banner-content > *', {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.banner-content', start: 'top 80%' },
    });

    /* The CTA button gets a small extra pop after the form fades in */
    gsap.from('.banner-form button', {
      scale: 0.85,
      duration: 0.6,
      ease: 'back.out(1.8)',
      scrollTrigger: { trigger: '.banner-form', start: 'top 80%' },
      delay: 0.4,
    });
  }, sectionRef.value);
});

onUnmounted(() => ctx?.revert());

function onSubmit(e) {
  e.preventDefault();
  /* Wire to the real newsletter endpoint here */
  email.value = '';
}
</script>

<template>
  <section ref="sectionRef" class="banner">
    <div class="banner-inner">
      <!-- ─── Left: flat editorial illustration ──────────────────────── -->
      <div class="banner-art" aria-hidden="true">
        <svg viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Paper plane -->
          <g transform="translate(20, 30)">
            <path d="M0 32 L62 0 L48 22 Z" fill="#1B4332"/>
            <path d="M0 32 L62 0 L24 50 Z" fill="#FFFFFF" stroke="#1B4332" stroke-width="1.6"/>
            <path d="M-4 62 Q 14 50 36 32" stroke="#1B4332" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>
          </g>

          <!-- Envelope with card popping out -->
          <g transform="translate(78, 118)">
            <rect x="0" y="0" width="170" height="106" rx="6" fill="#FFFFFF" stroke="#1B4332" stroke-width="2"/>
            <path d="M0 0 L85 64 L170 0" stroke="#1B4332" stroke-width="2" fill="none" opacity="0.5"/>

            <rect x="22" y="-32" width="126" height="78" rx="3" fill="#1B4332" stroke="#1B4332" stroke-width="2"/>
            <line x1="38" y1="-12" x2="132" y2="-12" stroke="#FDD053" stroke-width="2"/>
            <line x1="38" y1="0"   x2="108" y2="0"   stroke="#FFFFFF" stroke-width="1.5" opacity="0.55"/>
            <line x1="38" y1="12"  x2="124" y2="12"  stroke="#FFFFFF" stroke-width="1.5" opacity="0.55"/>
            <line x1="38" y1="24"  x2="92"  y2="24"  stroke="#FFFFFF" stroke-width="1.5" opacity="0.55"/>
          </g>

          <!-- Flower in vase -->
          <g transform="translate(282, 152)">
            <path d="M-28 64 L28 64 L22 110 L-22 110 Z" fill="#1B4332"/>
            <line x1="0" y1="64" x2="0" y2="-2"   stroke="#1B4332" stroke-width="2"/>
            <line x1="-12" y1="64" x2="-18" y2="22" stroke="#1B4332" stroke-width="2"/>
            <line x1="12" y1="64" x2="22" y2="32"  stroke="#1B4332" stroke-width="2"/>
            <circle cx="0"   cy="-2" r="14" fill="#FDD053" stroke="#1B4332" stroke-width="2"/>
            <circle cx="0"   cy="-2" r="5"  fill="#1B4332"/>
            <circle cx="-18" cy="22" r="10" fill="#FFFFFF" stroke="#1B4332" stroke-width="2"/>
            <circle cx="-18" cy="22" r="3"  fill="#1B4332"/>
            <circle cx="22"  cy="32" r="9"  fill="#FDD053" stroke="#1B4332" stroke-width="2"/>
          </g>
        </svg>
      </div>

      <!-- ─── Right: title + form ────────────────────────────────────── -->
      <div class="banner-content">
        <h2 class="banner-title">Get the bloom forecast.</h2>
        <p class="banner-sub">
          Monthly notes on what's flowering, special events, and the perfect
          days to visit Bandungan.
        </p>

        <form class="banner-form" @submit="onSubmit">
          <input
            v-model="email"
            type="email"
            inputmode="email"
            placeholder="Enter your email"
            aria-label="Email address"
            required
          />
          <button type="submit">Subscribe Now</button>
        </form>

        <span class="banner-note">
          Get monthly bloom updates and exclusive visitor tips, straight to your inbox.
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.banner {
  background: var(--bg-yellow);
  color: var(--text-dark);
  padding: clamp(3.5rem, 8vw, 6rem) var(--gutter);
}

.banner-inner {
  width: min(100%, var(--container));
  margin-inline: auto;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
  gap: 3rem;
}

/* ── Illustration ───────────────────────────────────────────────────────── */
.banner-art {
  width: 100%;
  max-width: 460px;
  justify-self: center;
  will-change: transform, opacity;
}

.banner-art svg {
  width: 100%;
  height: auto;
}

/* ── Content ────────────────────────────────────────────────────────────── */
.banner-content {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  max-width: 32rem;
}

.banner-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.8rem, 3.6vw, 2.7rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--text-dark);
  text-wrap: balance;
}

.banner-sub {
  font-size: 0.98rem;
  line-height: 1.55;
  color: rgba(26, 26, 26, 0.72);
}

/* Inline form — input + dark pill button */
.banner-form {
  display: flex;
  align-items: center;
  background: white;
  border-radius: 999px;
  padding: 0.4rem 0.4rem 0.4rem 1.4rem;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);
  margin-top: 0.4rem;
  max-width: 28rem;
}

.banner-form input {
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  padding: 0.7rem 0.5rem;
  font-size: 0.95rem;
  color: var(--text-dark);
  min-width: 0;
}

.banner-form input::placeholder {
  color: var(--text-mute);
}

.banner-form button {
  flex-shrink: 0;
  border: 0;
  cursor: pointer;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  background: var(--text-dark);
  color: white;
  font-weight: 600;
  font-size: 0.92rem;
  letter-spacing: 0.01em;
  transition: background 0.3s ease, transform 0.3s var(--ease-out-expo);
  will-change: transform;
}

.banner-form button:hover {
  background: var(--bg-dark-green);
  transform: translateY(-1px);
}

.banner-note {
  font-size: 0.82rem;
  color: rgba(26, 26, 26, 0.6);
  margin-top: 0.2rem;
}

/* ── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 860px) {
  .banner-inner {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: left;
  }
  .banner-art { max-width: 320px; }
}

@media (max-width: 520px) {
  .banner-form {
    padding: 0.5rem;
  }
  .banner-form button {
    padding: 0.8rem 1.2rem;
    font-size: 0.85rem;
  }
}
</style>

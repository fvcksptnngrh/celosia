<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);

/* Three vertical slices — replace with real garden photos when available.
 * Picsum seeds return deterministic random photos — never 404. */
const slices = [
  { src: 'https://picsum.photos/seed/celosia-meadow/600/900',  alt: 'Celosia field at golden hour' },
  { src: 'https://picsum.photos/seed/celosia-petals/600/900',  alt: 'Close-up of bloom petals' },
  { src: 'https://picsum.photos/seed/celosia-pier/600/900',    alt: 'White pier into the bloom' },
];

/* Resting Y positions for the staggered slice arrangement (high · low · high) */
const sliceOffsets = [-26, 36, -10];

let ctx = null;

onMounted(async () => {
  await nextTick();
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    /* Initial states — set via gsap.set so there's no FOUC.
     * CSS also sets opacity:0 on these elements as a belt-and-braces
     * fallback in case the JS runs late. */
    gsap.set('.hero-eyebrow, .hero-title-line, .hero-lead, .hero-meta', { y: 40, opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.2 });

    tl.to('.hero-eyebrow',     { y: 0, opacity: 1, duration: 0.85 })
      .to('.hero-title-line',  { y: 0, opacity: 1, duration: 1, stagger: 0.13 }, '-=0.55')
      .to('.hero-lead',        { y: 0, opacity: 1, duration: 0.9 }, '-=0.65')
      .to('.hero-meta',        { y: 0, opacity: 1, duration: 0.85 }, '-=0.65')
      .fromTo('.hero-slice',
        { y: (i) => sliceOffsets[i] + 90, opacity: 0 },
        {
          y: (i) => sliceOffsets[i],
          opacity: 1,
          duration: 1.15,
          stagger: 0.18,
          ease: 'power4.out',
        },
        '-=1.4');

    /* Subtle scroll-out — slices and text drift up as the hero leaves */
    gsap.to('.hero-text, .hero-slices', {
      y: -60,
      opacity: 0.4,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top top',
        end:   'bottom top',
        scrub: 0.6,
      },
    });
  }, sectionRef.value);
});

onUnmounted(() => ctx?.revert());
</script>

<template>
  <section id="top" ref="sectionRef" class="hero">
    <div class="hero-grid">
      <!-- ── Left: editorial text block ────────────────────────────────── -->
      <div class="hero-text">
        <span class="hero-eyebrow">Bandungan &middot; Central Java &middot; Est. 2017</span>

        <h1 class="hero-title">
          <span class="hero-title-line">Taman Bunga</span>
          <span class="hero-title-line">Places a <em>Great</em></span>
          <span class="hero-title-line">Emphasis on Bloom.</span>
        </h1>

        <p class="hero-lead">
          New Celosia is your Indonesian destination on the cool slopes of
          Mount Ungaran — a living tapestry of color, woven from a million
          patient blooms.
        </p>

        <div class="hero-meta">
          <a href="#visit" class="hero-cta">
            Plan Your Visit
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <span class="hero-meta-info">Open Daily &mdash; 08:00 to 17:00 WIB</span>
        </div>
      </div>

      <!-- ── Right: 3 vertical slices, staggered high·low·high ─────────── -->
      <div class="hero-slices" aria-hidden="true">
        <figure
          v-for="(slice, i) in slices"
          :key="i"
          class="hero-slice"
          :class="`hero-slice--${i + 1}`"
        >
          <img :src="slice.src" :alt="slice.alt" loading="eager" />
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  background: var(--bg-dark-green);
  color: var(--text-light);
  padding: 9rem var(--gutter) 5rem;
  padding-top: max(9rem, calc(env(safe-area-inset-top) + 8rem));
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-grid {
  width: min(100%, var(--container));
  margin-inline: auto;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 4.5rem;
  align-items: center;
}

/* ─── Left: text block ──────────────────────────────────────────────────── */
.hero-text {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  will-change: transform, opacity;
}

.hero-eyebrow {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.65);
  will-change: transform, opacity;
}

.hero-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2.6rem, 6.2vw, 5.4rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 0.05em;
}

.hero-title-line {
  display: block;
  will-change: transform, opacity;
}

.hero-title-line em {
  font-style: italic;
  font-weight: 400;
  color: var(--bg-yellow);
}

.hero-lead {
  font-family: var(--font-body);
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  line-height: 1.6;
  max-width: 38ch;
  color: rgba(255, 255, 255, 0.78);
  will-change: transform, opacity;
}

.hero-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
  will-change: transform, opacity;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1rem 1.7rem;
  background: var(--bg-yellow);
  color: var(--text-dark);
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.92rem;
  letter-spacing: 0.01em;
  transition: transform 0.4s var(--ease-out-expo), background 0.3s ease;
}

.hero-cta:hover {
  transform: translateX(4px);
  background: var(--bg-yellow-soft);
}

.hero-cta svg { width: 16px; height: 16px; }

.hero-meta-info {
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}

/* ─── Right: 3 vertical slices ──────────────────────────────────────────── */
.hero-slices {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.9rem;
  height: clamp(420px, 65vh, 620px);
  will-change: transform, opacity;
}

.hero-slice {
  position: relative;
  flex: 1;
  margin: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-dark-green-soft);
  height: 100%;
  opacity: 0;                 /* prevent flash before GSAP runs */
  will-change: transform, opacity;
}

.hero-slice img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.78) brightness(0.92) contrast(1.08);
}

/* Cohesive editorial green wash on every photo */
.hero-slice::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg,
    rgba(27, 67, 50, 0.22) 0%,
    rgba(27, 67, 50, 0.0) 35%,
    rgba(27, 67, 50, 0.30) 100%);
  pointer-events: none;
}

.hero-slice--1 { aspect-ratio: 3 / 5;   }
.hero-slice--2 { aspect-ratio: 3 / 5.4; }
.hero-slice--3 { aspect-ratio: 3 / 5;   }

/* ─── Responsive ────────────────────────────────────────────────────────── */
@media (max-width: 980px) {
  .hero { padding: 8rem var(--gutter) 4rem; }
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .hero-slices {
    height: clamp(280px, 40vh, 420px);
    gap: 0.7rem;
  }
  .hero-title { font-size: clamp(2.4rem, 8vw, 4rem); }
}

@media (max-width: 600px) {
  .hero {
    padding: 7rem max(1rem, env(safe-area-inset-right)) 3.5rem max(1rem, env(safe-area-inset-left));
    justify-content: center;
    text-align: center;
  }

  .hero-grid {
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
  }

  .hero-text {
    width: 100%;
    max-width: 34rem;
    min-width: 0;
    align-items: center;
  }

  .hero-eyebrow {
    max-width: 100%;
    font-size: 0.65rem;
    letter-spacing: 0.18em;
  }

  .hero-title {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    font-size: clamp(2.1rem, 9.5vw, 3.2rem);
    line-height: 1.05;
  }

  .hero-title-line {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: break-word;
  }

  .hero-lead {
    max-width: 32ch;
  }

  .hero-meta {
    width: 100%;
    justify-content: center;
  }

  .hero-slices {
    width: 100%;
    max-width: 100%;
    height: clamp(220px, 50vw, 320px);
    justify-content: center;
    gap: 0.5rem;
  }

  .hero-slice {
    min-width: 0;
  }
}

@media (max-width: 420px) {
  .hero-title {
    font-size: clamp(1.95rem, 9vw, 2.25rem);
  }

  .hero-cta {
    width: 100%;
    justify-content: center;
  }

  .hero-meta-info {
    text-align: center;
  }
}
</style>

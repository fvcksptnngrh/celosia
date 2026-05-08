<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);

/* Four small zone articles (left, 2×2) */
const zones = [
  {
    id: 'korea',
    image: 'https://picsum.photos/seed/celosia-korea/600/400',
    date: '08 Mar 2026',
    author: 'Editorial',
    title: 'Little Korea: Hanbok, hanok, and a sea of pink Celosia.',
  },
  {
    id: 'italy',
    image: 'https://picsum.photos/seed/celosia-italy/600/400',
    date: '02 Mar 2026',
    author: 'Editorial',
    title: 'Little Italy: A whisper of Tuscany on the slopes of Ungaran.',
  },
  {
    id: 'holland',
    image: 'https://picsum.photos/seed/celosia-holland/600/400',
    date: '24 Feb 2026',
    author: 'Editorial',
    title: 'Little Holland: How a single white windmill became our compass.',
  },
  {
    id: 'cafe',
    image: 'https://picsum.photos/seed/celosia-cafe/600/400',
    date: '18 Feb 2026',
    author: 'Editorial',
    title: 'Cafe Garden: Coffee, light bites, and a window onto the bloom.',
  },
];

/* The single feature article (right, spans both rows) */
const feature = {
  id: 'pier',
  image: 'https://picsum.photos/seed/celosia-pier-feature/900/700',
  date: '12 Mar 2026',
  author: 'Editorial',
  title: 'Dermaga Putih at Golden Hour: why visitors return year after year.',
  excerpt:
    'The white pier curves into a thousand petals like a single brushstroke. At 4:45 PM the slope of the mountain catches the last gold of the afternoon, and the bloom does the rest.',
};

let ctx = null;

onMounted(async () => {
  await nextTick();
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    /* Header rises once */
    gsap.from('.zones-head > *', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.zones-head', start: 'top 82%' },
    });

    /* Editorial entrance — clean fade-up, no spring.
     * ScrollTrigger.batch keeps the stagger in sync regardless of layout. */
    ScrollTrigger.batch('.zone-article', {
      start: 'top 88%',
      onEnter: (batch) =>
        gsap.fromTo(batch,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
            overwrite: true,
          }),
    });
  }, sectionRef.value);
});

onUnmounted(() => ctx?.revert());
</script>

<template>
  <section id="zones" ref="sectionRef" class="zones">
    <header class="zones-head">
      <h2 class="zones-heading">Featured Zones</h2>
      <p class="zones-lead">Top picks and bloom highlights from across the garden.</p>
    </header>

    <div class="zones-grid">
      <!-- ── Left: 2×2 articles ──────────────────────────────────────── -->
      <div class="zones-left">
        <article
          v-for="zone in zones"
          :key="zone.id"
          class="zone-article"
        >
          <a href="#" class="zone-media">
            <img :src="zone.image" :alt="zone.title" loading="lazy" />
          </a>
          <h3 class="zone-title">
            <a href="#">{{ zone.title }}</a>
          </h3>
          <div class="zone-meta">
            <span>{{ zone.date }}</span>
            <span class="dot"></span>
            <span>By {{ zone.author }}</span>
          </div>
        </article>
      </div>

      <!-- ── Right: feature article ──────────────────────────────────── -->
      <article class="zone-article zone-feature">
        <a href="#" class="zone-media zone-media--feature">
          <img :src="feature.image" :alt="feature.title" loading="lazy" />
        </a>
        <h3 class="zone-title zone-title--feature">
          <a href="#">{{ feature.title }}</a>
        </h3>
        <p class="zone-excerpt">{{ feature.excerpt }}</p>
        <div class="zone-meta">
          <span>{{ feature.date }}</span>
          <span class="dot"></span>
          <span>By {{ feature.author }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.zones {
  background: var(--bg-light);
  color: var(--text-dark);
  padding: clamp(5rem, 10vw, 8rem) var(--gutter);
}

/* ── Heading ────────────────────────────────────────────────────────────── */
.zones-head {
  width: min(100%, var(--container));
  margin-inline: auto;
  margin-bottom: 3rem;
  display: grid;
  gap: 0.7rem;
}

.zones-heading {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  letter-spacing: -0.015em;
  line-height: 1.1;
  color: var(--text-dark);
}

.zones-lead {
  font-size: 0.92rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--text-mute);
}

/* ── Asymmetric grid: left 2×2 + right tall feature ─────────────────────── */
.zones-grid {
  width: min(100%, var(--container));
  margin-inline: auto;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 2.5rem 3rem;
  align-items: start;
}

.zones-left {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem 1.5rem;
}

/* ── Editorial articles — no border, no shadow, no card background ──────── */
.zone-article {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  will-change: transform, opacity;
}

.zone-media {
  display: block;
  border-radius: 6px;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--bg-cream);
}

.zone-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-out-expo);
}

.zone-article:hover .zone-media img {
  transform: scale(1.04);
}

.zone-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.05rem, 1.4vw, 1.25rem);
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--text-dark);
  margin: 0;
}

.zone-title a {
  background-image: linear-gradient(currentColor, currentColor);
  background-size: 0 1px;
  background-repeat: no-repeat;
  background-position: 0 100%;
  transition: background-size 0.4s var(--ease-out-expo);
  padding-bottom: 2px;
}

.zone-title a:hover {
  background-size: 100% 1px;
}

.zone-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-mute);
}

.zone-meta .dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--text-mute-soft);
}

/* ── Feature (right) ────────────────────────────────────────────────────── */
.zone-feature {
  gap: 1.1rem;
}

.zone-media--feature {
  aspect-ratio: 4 / 3.2;
  border-radius: 8px;
}

.zone-title--feature {
  font-size: clamp(1.3rem, 2vw, 1.85rem);
  line-height: 1.2;
  margin-top: 0.3rem;
}

.zone-excerpt {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-mute);
  max-width: 46ch;
}

/* ── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 980px) {
  .zones-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

@media (max-width: 600px) {
  .zones-left {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
}
</style>

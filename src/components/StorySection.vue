<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const storyRef   = ref(null);

const story = `Nestled on the cool slopes of Mount Ungaran, Taman Bunga New Celosia is not just a garden—it is a living, breathing canvas of colors. Born from a vision to bring world-class floral beauty to Central Java, it has blossomed into a magical sanctuary. Here, millions of blooming Celosia flowers weave a vibrant tapestry around miniature global wonders like Little Italy, Little Holland, and Little Korea. It is a place where nature's tranquility seamlessly blends with joyful exploration, offering every visitor a breathtaking journey across continents without ever leaving Indonesia.`;

const words = computed(() => story.split(' '));

let ctx = null;

onMounted(async () => {
  await nextTick();
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    gsap.from('.story-meta > *', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.story-meta', start: 'top 82%' },
    });

    gsap.fromTo(
      '.story-text .w',
      { color: 'rgba(26, 26, 26, 0.18)' },
      {
        color: 'rgba(26, 26, 26, 1)',
        ease: 'none',
        stagger: 0.04,
        scrollTrigger: {
          trigger: storyRef.value,
          start: 'top 75%',
          end:   'bottom 65%',
          scrub: 0.6,
        },
      }
    );

    gsap.from('.story-aside .story-stat', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.story-aside', start: 'top 78%' },
    });
  }, sectionRef.value);
});

onUnmounted(() => ctx?.revert());
</script>

<template>
  <section id="story" ref="sectionRef" class="story">
    <div class="story-grid">
      <header class="story-meta">
        <span class="eyebrow">Our Story</span>
        <h2>A canvas of color, painted by patience.</h2>
      </header>

      <div ref="storyRef" class="story-text-wrap">
        <p class="story-text">
          <template v-for="(word, i) in words" :key="i">
            <span class="w">{{ word }}</span><span v-if="i < words.length - 1">&nbsp;</span>
          </template>
        </p>
        <a href="#zones" class="story-link">
          <span>Explore the gardens</span>
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

      <aside class="story-aside" aria-label="At a glance">
        <div class="story-stat">
          <span class="story-stat-num">1M+</span>
          <span class="story-stat-label">Blooming Celosia</span>
        </div>
        <div class="story-stat">
          <span class="story-stat-num">4</span>
          <span class="story-stat-label">Themed Zones</span>
        </div>
        <div class="story-stat">
          <span class="story-stat-num">900m</span>
          <span class="story-stat-label">Above Sea Level</span>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.story {
  position: relative;
  padding: clamp(5rem, 11vw, 9rem) var(--gutter);
  background: var(--bg-light);
}

.story-grid {
  width: min(100%, var(--container));
  margin-inline: auto;
  display: grid;
  grid-template-columns: 0.9fr 1.5fr 0.7fr;
  gap: 4rem;
  align-items: start;
}

.story-meta {
  position: sticky;
  top: 7rem;
}

.story-meta h2 {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.8rem, 2.6vw, 2.6rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--text-dark);
  margin: 1.25rem 0 0;
  max-width: 12ch;
  text-wrap: balance;
}

.story-text-wrap {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.4rem, 2vw, 2.05rem);
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.story-text { margin: 0; }

.story-text .w {
  display: inline-block;
  white-space: pre;
  will-change: color;
}

/* Drop-cap flourish — dark green italic */
.story-text .w:first-child::first-letter {
  font-weight: 700;
  font-style: italic;
  color: var(--bg-dark-green);
}

.story-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 2.75rem;
  padding-bottom: 0.45rem;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  border-bottom: 1px solid var(--line-light-strong);
  transition: gap 0.4s var(--ease-out-expo), border-color 0.3s ease, color 0.3s ease;
}

.story-link:hover {
  gap: 1rem;
  border-color: var(--bg-dark-green);
  color: var(--bg-dark-green);
}

.story-link svg { width: 16px; height: 16px; }

/* ── Stats column ───────────────────────────────────────────────────────── */
.story-aside {
  display: grid;
  gap: 1.25rem;
  padding-block: 0.5rem;
}

.story-stat {
  padding: 1.6rem 1.4rem;
  background: var(--bg-cream);
  border-radius: 4px;
}

.story-stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1;
  color: var(--bg-dark-green);
  letter-spacing: -0.02em;
}

.story-stat:nth-child(2) .story-stat-num { color: var(--text-dark); }
.story-stat:nth-child(3) .story-stat-num { color: var(--bg-dark-green); }

.story-stat-label {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-mute);
}

@media (max-width: 1080px) {
  .story-grid { grid-template-columns: 1fr; gap: 3rem; }
  .story-meta { position: static; }
}

@media (max-width: 600px) {
  .story-text-wrap { font-size: 1.2rem; }
  .story-stat { padding: 1.3rem 1.2rem; }
  .story-stat-num { font-size: 1.9rem; }
}
</style>

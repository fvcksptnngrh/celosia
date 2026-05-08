<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchCafeMenu } from '../services/mockApi';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const venues = ref([]);
const loading = ref(true);
const loadedImages = ref({});
let ctx = null;

onMounted(async () => {
  venues.value = await fetchCafeMenu();
  loading.value = false;
  await nextTick();

  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    gsap.from('.cafe-animate', {
      y: 38,
      opacity: 0,
      immediateRender: false,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        once: true,
      },
    });

    gsap.from('.menu-card', {
      y: 42,
      opacity: 0,
      immediateRender: false,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.menu-mosaic',
        start: 'top 82%',
        once: true,
      },
    });
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function imageKey(type, id) {
  return `${type}-${id}`;
}

function markImageLoaded(key) {
  loadedImages.value = {
    ...loadedImages.value,
    [key]: true,
  };
}

function isImageLoaded(key) {
  return Boolean(loadedImages.value[key]);
}
</script>

<template>
  <section ref="sectionRef" class="cafe-page">
    <div class="cafe-shell">
      <header class="cafe-header cafe-animate">
        <span class="eyebrow">Cafe & Resto</span>
        <h1>A slower table after the garden walk.</h1>
        <p class="cafe-lead">
          Cafe Garden Celosia handles terrace coffee and desserts, while
          Celosia Signature Resto serves Indonesian plates for a longer pause.
        </p>
      </header>

      <div v-if="loading" class="cafe-loading">
        <div class="venue-hero venue-hero--skeleton">
          <figure class="image-shell">
            <span class="image-skeleton" aria-hidden="true"></span>
          </figure>
          <div>
            <span class="text-skeleton short"></span>
            <span class="text-skeleton title"></span>
            <span class="text-skeleton"></span>
          </div>
        </div>
        <div class="menu-mosaic loading-mosaic">
          <section v-for="index in 3" :key="index" class="menu-card menu-card--skeleton">
            <figure class="image-shell">
              <span class="image-skeleton" aria-hidden="true"></span>
            </figure>
            <div class="menu-copy">
              <span class="text-skeleton short"></span>
              <span class="text-skeleton"></span>
              <span class="text-skeleton medium"></span>
            </div>
          </section>
        </div>
      </div>

      <div v-else class="venues">
        <article
          v-for="venue in venues"
          :key="venue.id"
          class="venue-block cafe-animate"
        >
          <div class="venue-hero">
            <figure
              class="image-shell"
              :class="{ 'is-loaded': isImageLoaded(imageKey('venue', venue.id)) }"
            >
              <span class="image-skeleton" aria-hidden="true"></span>
              <img
                :src="venue.heroImage"
                :alt="venue.venue"
                @load="markImageLoaded(imageKey('venue', venue.id))"
                @error="markImageLoaded(imageKey('venue', venue.id))"
              />
            </figure>
            <div>
              <span class="eyebrow eyebrow--on-dark">Venue</span>
              <h2>{{ venue.venue }}</h2>
              <p>{{ venue.summary }}</p>
            </div>
          </div>

          <div class="menu-mosaic">
            <section
              v-for="category in venue.categories"
              :key="category.id"
              class="menu-card"
            >
              <figure
                class="image-shell"
                :class="{ 'is-loaded': isImageLoaded(imageKey('category', category.id)) }"
              >
                <span class="image-skeleton" aria-hidden="true"></span>
                <img
                  :src="category.image"
                  :alt="category.title"
                  @load="markImageLoaded(imageKey('category', category.id))"
                  @error="markImageLoaded(imageKey('category', category.id))"
                />
              </figure>
              <div class="menu-copy">
                <span>{{ category.title }}</span>
                <ul>
                  <li v-for="item in category.items" :key="item.name">
                    <div>
                      <strong>{{ item.name }}</strong>
                      <p>{{ item.description }}</p>
                    </div>
                    <em>{{ formatCurrency(item.price) }}</em>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cafe-page {
  min-height: 100vh;
  padding: clamp(8rem, 12vw, 10rem) var(--gutter) clamp(5rem, 9vw, 7rem);
  background: var(--bg-light);
  color: var(--text-dark);
}

.cafe-shell {
  width: min(100%, var(--container));
  margin-inline: auto;
}

.cafe-header {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(280px, 0.65fr);
  gap: 2rem;
  align-items: end;
  margin-bottom: 3rem;
}

.cafe-header h1 {
  font-family: var(--font-display);
  font-size: clamp(2.7rem, 7vw, 6.4rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.02em;
  max-width: 11ch;
}

.cafe-lead {
  color: var(--text-mute);
  max-width: 36rem;
}

.venues {
  display: grid;
  gap: clamp(3rem, 8vw, 6rem);
}

.venue-block {
  display: grid;
  gap: 1.25rem;
}

.venue-hero {
  min-height: clamp(360px, 48vw, 560px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 0.62fr);
  align-items: end;
  border-radius: 8px;
  overflow: hidden;
  background: var(--bg-dark-green);
  color: white;
}

.venue-hero figure {
  margin: 0;
  min-height: inherit;
  height: 100%;
}

.venue-hero img {
  width: 100%;
  height: 100%;
  min-height: inherit;
  object-fit: cover;
  filter: saturate(0.9) brightness(0.82);
}

.venue-hero div {
  display: grid;
  gap: 1rem;
  padding: clamp(1.5rem, 4vw, 3rem);
}

.venue-hero h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 4.4rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
}

.venue-hero p {
  color: rgba(255, 255, 255, 0.72);
}

.menu-mosaic {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 1.25rem;
  align-items: stretch;
}

.menu-card {
  display: grid;
  grid-template-columns: 0.75fr 1fr;
  min-height: 360px;
  overflow: hidden;
  border-radius: 8px;
  background: var(--bg-surface);
  border: 1px solid var(--line-light);
}

.menu-card:nth-child(1) {
  grid-row: span 2;
  grid-template-columns: 1fr;
}

.menu-card:nth-child(1) figure {
  min-height: 320px;
}

.menu-card:nth-child(3) {
  grid-column: 2;
}

.menu-card figure {
  margin: 0;
  background: var(--bg-cream);
}

.menu-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-shell {
  position: relative;
  overflow: hidden;
}

.image-skeleton,
.text-skeleton {
  display: block;
  overflow: hidden;
  background: linear-gradient(
    100deg,
    rgba(27, 67, 50, 0.08) 0%,
    rgba(27, 67, 50, 0.16) 42%,
    rgba(27, 67, 50, 0.08) 78%
  );
  background-size: 220% 100%;
  animation: skeleton-sheen 1.35s ease-in-out infinite;
}

.image-skeleton {
  position: absolute;
  inset: 0;
  z-index: 1;
  background-color: var(--bg-cream);
}

.image-shell img {
  opacity: 0;
  transition: opacity 0.45s ease;
}

.image-shell.is-loaded .image-skeleton {
  opacity: 0;
  pointer-events: none;
}

.image-shell.is-loaded img { opacity: 1; }

.text-skeleton {
  width: 100%;
  height: 0.95rem;
  border-radius: 999px;
}

.text-skeleton.short { width: 8rem; }
.text-skeleton.medium { width: 70%; }
.text-skeleton.title {
  width: min(100%, 28rem);
  height: 3rem;
  border-radius: 6px;
}

.venue-hero--skeleton,
.menu-card--skeleton {
  pointer-events: none;
}

.loading-mosaic {
  margin-top: 1.25rem;
}

@keyframes skeleton-sheen {
  0% { background-position: 120% 0; }
  100% { background-position: -120% 0; }
}

.menu-copy {
  display: grid;
  align-content: start;
  gap: 1rem;
  padding: clamp(1.25rem, 3vw, 2rem);
}

.menu-copy > span {
  color: var(--bg-dark-green);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.menu-copy ul {
  list-style: none;
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
}

.menu-copy li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line-light);
}

.menu-copy li:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.menu-copy strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.22rem;
  line-height: 1.15;
}

.menu-copy p {
  margin-top: 0.25rem;
  color: var(--text-mute);
  font-size: 0.9rem;
  line-height: 1.45;
}

.menu-copy em {
  color: var(--bg-dark-green);
  font-style: normal;
  font-weight: 800;
  white-space: nowrap;
}

.cafe-loading {
  color: var(--text-mute);
}

@media (max-width: 980px) {
  .cafe-header,
  .venue-hero,
  .menu-mosaic {
    grid-template-columns: 1fr;
  }

  .menu-card,
  .menu-card:nth-child(1) {
    grid-column: auto;
    grid-row: auto;
    grid-template-columns: 0.75fr 1fr;
  }

  .menu-card:nth-child(3) {
    grid-column: auto;
  }
}

@media (max-width: 680px) {
  .venue-hero,
  .menu-card,
  .menu-card:nth-child(1) {
    grid-template-columns: 1fr;
  }

  .venue-hero figure,
  .venue-hero img,
  .menu-card figure,
  .menu-card:nth-child(1) figure {
    min-height: 240px;
  }

  .menu-copy li {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }
}
</style>

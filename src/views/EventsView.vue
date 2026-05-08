<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { fetchEvents } from '../services/mockApi';

gsap.registerPlugin(Draggable);

const sectionRef = ref(null);
const viewportRef = ref(null);
const trackRef = ref(null);
const events = ref([]);
const activeIndex = ref(0);
const loading = ref(true);
const loadedImages = ref({});

let ctx = null;
let draggable = null;
let snapPoints = [];
let maxScroll = 0;

onMounted(async () => {
  events.value = await fetchEvents();
  loading.value = false;
  await nextTick();
  setupMotion();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  draggable?.kill();
  ctx?.revert();
});

function setupMotion() {
  const section = sectionRef.value;
  const viewport = viewportRef.value;
  const track = trackRef.value;

  if (!section || !viewport || !track) return;

  draggable?.kill();
  ctx?.revert();

  maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
  const cards = gsap.utils.toArray('.event-card', track);
  snapPoints = cards.map((card) => -Math.min(maxScroll, card.offsetLeft));

  ctx = gsap.context(() => {
    gsap.from('.events-animate', {
      y: 36,
      opacity: 0,
      immediateRender: false,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
    });

    if (maxScroll <= 0) return;

    draggable = Draggable.create(track, {
      type: 'x',
      bounds: { minX: -maxScroll, maxX: 0 },
      edgeResistance: 0.86,
      dragResistance: 0.08,
      inertia: false,
      cursor: 'grab',
      activeCursor: 'grabbing',
      snap: (value) => gsap.utils.snap(snapPoints, value),
      onDrag: function updateDuringDrag() {
        updateActiveIndex(this.x);
      },
      onDragEnd: function updateAfterDrag() {
        updateActiveIndex(this.x);
      },
    })[0];
  }, section);
}

function handleResize() {
  setupMotion();
  goTo(activeIndex.value, 0);
}

function updateActiveIndex(x) {
  if (!snapPoints.length) return;

  const closest = snapPoints.reduce((bestIndex, point, index) => {
    const bestDistance = Math.abs(snapPoints[bestIndex] - x);
    const distance = Math.abs(point - x);
    return distance < bestDistance ? index : bestIndex;
  }, 0);

  activeIndex.value = closest;
}

function goTo(index, duration = 0.7) {
  const track = trackRef.value;
  if (!track || !snapPoints.length) return;

  const nextIndex = Math.min(Math.max(index, 0), snapPoints.length - 1);
  const target = snapPoints[nextIndex];
  activeIndex.value = nextIndex;

  gsap.to(track, {
    x: target,
    duration,
    ease: 'power3.out',
    onUpdate: () => {
      draggable?.update();
    },
  });
}

function move(offset) {
  goTo(activeIndex.value + offset);
}

function imageKey(id) {
  return `event-${id}`;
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
  <section ref="sectionRef" class="events-page">
    <div class="events-shell">
      <header class="events-header events-animate">
        <span class="eyebrow eyebrow--on-dark">Shows & Events</span>
        <h1>Seasonal gatherings in full bloom.</h1>
        <p>
          A horizontal editorial calendar of garden performances, night walks,
          portrait weekends, and long-table dining.
        </p>
      </header>

      <div class="events-toolbar events-animate">
        <div class="counter">
          <span>{{ String(activeIndex + 1).padStart(2, '0') }}</span>
          <span>/</span>
          <span>{{ String(events.length || 1).padStart(2, '0') }}</span>
        </div>
        <div class="carousel-buttons" aria-label="Carousel controls">
          <button type="button" aria-label="Previous event" @click="move(-1)">
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" aria-label="Next event" @click="move(1)">
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      <div v-if="loading" class="events-loading">
        <div class="event-card event-card--skeleton">
          <figure class="image-shell">
            <span class="image-skeleton" aria-hidden="true"></span>
          </figure>
          <div class="event-copy">
            <span class="text-skeleton short"></span>
            <span class="text-skeleton title"></span>
            <span class="text-skeleton"></span>
            <span class="text-skeleton medium"></span>
          </div>
        </div>
      </div>

      <div v-else ref="viewportRef" class="carousel-viewport events-animate">
        <div ref="trackRef" class="carousel-track">
          <article
            v-for="event in events"
            :key="event.id"
            class="event-card"
          >
            <figure
              class="image-shell"
              :class="{ 'is-loaded': isImageLoaded(imageKey(event.id)) }"
            >
              <span class="image-skeleton" aria-hidden="true"></span>
              <img
                :src="event.image"
                :alt="event.title"
                @load="markImageLoaded(imageKey(event.id))"
                @error="markImageLoaded(imageKey(event.id))"
              />
            </figure>
            <div class="event-copy">
              <span>{{ event.date }}</span>
              <h2>{{ event.title }}</h2>
              <p>{{ event.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events-page {
  min-height: 100vh;
  padding: clamp(8rem, 12vw, 10rem) 0 clamp(4rem, 8vw, 6rem);
  overflow: hidden;
  background: var(--bg-dark-green);
  color: white;
}

.events-shell {
  width: min(100%, calc(var(--container) + (var(--gutter) * 2)));
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.events-header {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(280px, 0.55fr);
  gap: 2rem;
  align-items: end;
  margin-bottom: 2.5rem;
}

.events-header h1 {
  grid-column: 1;
  font-family: var(--font-display);
  font-size: clamp(2.7rem, 7vw, 6.8rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.02em;
  max-width: 11ch;
}

.events-header p {
  grid-column: 2;
  color: rgba(255, 255, 255, 0.72);
  max-width: 34rem;
}

.events-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.counter {
  display: inline-flex;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.68);
  font-family: var(--font-display);
  font-size: 1.2rem;
}

.counter span:first-child {
  color: var(--bg-yellow);
}

.carousel-buttons {
  display: flex;
  gap: 0.65rem;
}

.carousel-buttons button {
  width: 46px;
  height: 46px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.08);
  color: white;
  cursor: pointer;
  font-size: 1.5rem;
  transition: background 0.25s ease, color 0.25s ease, transform 0.25s var(--ease-out-expo);
}

.carousel-buttons button:hover {
  background: var(--bg-yellow);
  color: var(--text-dark);
  transform: translateY(-1px);
}

.carousel-viewport {
  overflow: visible;
  cursor: grab;
}

.carousel-track {
  display: flex;
  align-items: stretch;
  gap: clamp(1rem, 2vw, 1.5rem);
  will-change: transform;
}

.event-card {
  flex: 0 0 min(78vw, 920px);
  min-height: clamp(520px, 68vh, 720px);
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  background: var(--bg-cream);
  color: var(--text-dark);
  border-radius: 8px;
  overflow: hidden;
}

.event-card figure {
  margin: 0;
  min-height: 100%;
  background: var(--bg-dark-green-soft);
}

.event-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.88) contrast(1.05);
}

.event-copy {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 1rem;
  padding: clamp(1.5rem, 4vw, 3rem);
}

.event-copy span {
  color: var(--bg-dark-green);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.event-copy h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 4.2rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
}

.event-copy p {
  max-width: 36rem;
  color: var(--text-mute);
}

.events-loading { color: rgba(255, 255, 255, 0.7); }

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
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0.2) 42%,
    rgba(255, 255, 255, 0.08) 78%
  );
  background-size: 220% 100%;
  animation: skeleton-sheen 1.35s ease-in-out infinite;
}

.image-skeleton {
  position: absolute;
  inset: 0;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.08);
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

.event-card--skeleton {
  pointer-events: none;
}

@keyframes skeleton-sheen {
  0% { background-position: 120% 0; }
  100% { background-position: -120% 0; }
}

@media (max-width: 900px) {
  .events-header {
    grid-template-columns: 1fr;
  }

  .events-header p {
    grid-column: 1;
  }

  .event-card {
    flex-basis: min(88vw, 680px);
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .event-card figure {
    aspect-ratio: 4 / 3;
  }
}

@media (max-width: 560px) {
  .events-toolbar {
    align-items: flex-start;
  }

  .event-card {
    flex-basis: calc(100vw - (var(--gutter) * 2));
  }
}
</style>

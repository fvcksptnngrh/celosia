<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { RouterLink } from 'vue-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);

const tickets = [
  {
    name: 'Daily Admission',
    note: 'Individual entry for garden access',
    price: 'Rp 25K',
    meta: 'Weekday',
    accent: true,
  },
  {
    name: 'Weekend Admission',
    note: 'Entry for peak days and holidays',
    price: 'Rp 30K',
    meta: 'Weekend',
    accent: false,
  },
  {
    name: 'Group Reservation',
    note: 'Minimum 10 visitors with booking ID',
    price: 'Custom',
    meta: '10+ People',
    accent: false,
  },
];

const facilities = [
  { title: 'Prayer Room', text: 'Quiet indoor space for daily prayer.' },
  { title: 'Parking Area', text: 'Vehicle parking close to the main gate.' },
  { title: 'Photo Spots', text: 'Garden installations across themed zones.' },
  { title: 'Cafe Access', text: 'Coffee, snacks, and warm meals on site.' },
];

const visitNotes = [
  'Open daily from 08:00 to 17:00 WIB.',
  'Best light for photos is before 10:00 or after 15:00.',
  'Bring a light jacket for the Bandungan hillside weather.',
];

let ctx = null;

onMounted(async () => {
  await nextTick();
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    gsap.from('.visit-copy > *, .visit-card', {
      y: 42,
      opacity: 0,
      duration: 0.9,
      stagger: 0.09,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 78%',
      },
    });
  }, sectionRef.value);
});

onUnmounted(() => ctx?.revert());
</script>

<template>
  <section id="visit" ref="sectionRef" class="visit">
    <div class="visit-grid">
      <div class="visit-copy">
        <span class="eyebrow">Plan Your Visit</span>
        <h2>Tickets, timing, and a smoother day in the garden.</h2>
        <p>
          Choose the admission format that fits your visit, then continue to
          the ticketing page for date selection, booking checks, and group
          reservations.
        </p>

        <div class="visit-actions">
          <RouterLink to="/tickets" class="visit-button">
            Buy Tickets
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </RouterLink>
          <RouterLink to="/cafe" class="visit-link">See cafe menu</RouterLink>
        </div>
      </div>

      <div class="visit-card ticket-panel">
        <div class="panel-head">
          <span>Admission</span>
          <strong>Today</strong>
        </div>

        <div class="ticket-list" aria-label="Ticket options">
          <article
            v-for="ticket in tickets"
            :key="ticket.name"
            class="ticket-row"
            :class="{ 'ticket-row--accent': ticket.accent }"
          >
            <div>
              <span class="ticket-meta">{{ ticket.meta }}</span>
              <h3>{{ ticket.name }}</h3>
              <p>{{ ticket.note }}</p>
            </div>
            <strong>{{ ticket.price }}</strong>
          </article>
        </div>
      </div>

      <div class="visit-card note-panel">
        <div class="panel-head">
          <span>Before Arrival</span>
          <strong>Guide</strong>
        </div>

        <ul class="note-list">
          <li v-for="note in visitNotes" :key="note">{{ note }}</li>
        </ul>
      </div>

      <div class="visit-card facility-panel">
        <div class="panel-head">
          <span>Facilities</span>
          <strong>On Site</strong>
        </div>

        <div class="facility-grid">
          <article
            v-for="facility in facilities"
            :key="facility.title"
            class="facility"
          >
            <h3>{{ facility.title }}</h3>
            <p>{{ facility.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.visit {
  position: relative;
  padding: clamp(5rem, 10vw, 8rem) var(--gutter);
  background: var(--bg-dark-green);
  color: var(--text-light);
  overflow: hidden;
}

.visit-grid {
  width: min(100%, var(--container));
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 1rem;
  align-items: stretch;
}

.visit-copy {
  grid-row: span 3;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5rem;
  padding-right: clamp(1rem, 4vw, 4rem);
}

.visit-copy .eyebrow {
  color: rgba(255, 255, 255, 0.68);
}

.visit-copy h2 {
  max-width: 11ch;
  font-family: var(--font-display);
  font-size: clamp(2.3rem, 5vw, 4.8rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.02em;
  color: white;
}

.visit-copy p {
  max-width: 42ch;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.7;
}

.visit-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem 1.4rem;
  margin-top: 0.8rem;
}

.visit-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-width: max-content;
  padding: 1rem 1.55rem;
  border-radius: 999px;
  background: var(--bg-yellow);
  color: var(--text-dark);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition: transform 0.35s var(--ease-out-expo), background 0.25s ease;
}

.visit-button:hover {
  background: var(--bg-yellow-soft);
  transform: translateY(-2px);
}

.visit-button svg {
  width: 16px;
  height: 16px;
}

.visit-link {
  padding-bottom: 0.35rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.32);
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.94rem;
  font-weight: 600;
  transition: color 0.25s ease, border-color 0.25s ease;
}

.visit-link:hover {
  color: white;
  border-color: white;
}

.visit-card {
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.2rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.panel-head span {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.58);
}

.panel-head strong {
  color: var(--bg-yellow);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ticket-list {
  display: grid;
  gap: 0.75rem;
  padding: 1rem;
}

.ticket-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  touch-action: pan-y;
}

.ticket-row--accent {
  background: var(--bg-yellow);
  color: var(--text-dark);
}

.ticket-meta {
  display: block;
  margin-bottom: 0.35rem;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: currentColor;
  opacity: 0.58;
}

.ticket-row h3,
.facility h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 600;
  line-height: 1.1;
}

.ticket-row p,
.facility p {
  margin-top: 0.45rem;
  color: currentColor;
  font-size: 0.88rem;
  line-height: 1.5;
  opacity: 0.68;
}

.ticket-row strong {
  font-family: var(--font-display);
  font-size: 1.35rem;
  white-space: nowrap;
}

.note-list {
  display: grid;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.note-list li {
  padding: 1.15rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.76);
  line-height: 1.55;
}

.note-list li:last-child {
  border-bottom: 0;
}

.facility-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  padding: 1rem;
}

.facility {
  min-height: 9rem;
  padding: 1rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  touch-action: pan-y;
}

.facility:nth-child(2),
.facility:nth-child(3) {
  background: rgba(253, 208, 83, 0.14);
}

@media (max-width: 980px) {
  .visit-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .visit-copy {
    grid-row: auto;
    padding-right: 0;
    margin-bottom: 1rem;
  }

  .visit-copy h2 {
    max-width: 14ch;
  }
}

@media (max-width: 600px) {
  .visit {
    padding-inline: max(1rem, env(safe-area-inset-left)) max(1rem, env(safe-area-inset-right));
  }

  .visit-grid {
    gap: 0.85rem;
  }

  .visit-copy {
    text-align: center;
    align-items: center;
  }

  .visit-copy h2,
  .visit-copy p {
    max-width: 100%;
  }

  .visit-actions {
    justify-content: center;
    width: 100%;
  }

  .visit-button {
    width: 100%;
    min-width: 0;
  }

  .ticket-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .ticket-row strong {
    font-size: 1.2rem;
  }

  .facility-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .facility {
    min-height: auto;
  }
}
</style>

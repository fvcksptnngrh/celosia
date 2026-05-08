<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  checkReservationStatus,
  createTicketBooking,
  fetchTicketOptions,
} from '../services/mockApi';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const mode = ref('individual');
const ticketOptions = ref([]);
const quantity = ref(1);
const activeMonth = ref(startOfMonth(new Date()));
const selectedDate = ref(stripTime(new Date()));
const bookingId = ref('');
const loading = ref(true);
const submitting = ref(false);
const checking = ref(false);
const bookingResult = ref(null);
const statusResult = ref(null);
const ctx = ref(null);

const modes = [
  { id: 'individual', label: 'Individual' },
  { id: 'group', label: 'Group Reservation' },
];

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const minQuantity = computed(() => (mode.value === 'group' ? 10 : 1));

const selectedTicket = computed(() => {
  if (mode.value === 'group') {
    return ticketOptions.value.find((ticket) => ticket.mode === 'group');
  }

  return ticketOptions.value.find((ticket) =>
    isWeekend(selectedDate.value)
      ? ticket.id === 'individual-weekend'
      : ticket.id === 'individual-weekday'
  );
});

const totalPrice = computed(() => {
  return (selectedTicket.value?.price ?? 0) * quantity.value;
});

const monthLabel = computed(() =>
  activeMonth.value.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
);

const calendarDays = computed(() => {
  const year = activeMonth.value.getFullYear();
  const month = activeMonth.value.getMonth();
  const firstDay = new Date(year, month, 1);
  const monthLength = new Date(year, month + 1, 0).getDate();
  const today = stripTime(new Date());
  const days = [];

  for (let index = 0; index < firstDay.getDay(); index += 1) {
    days.push({ key: `blank-${index}`, blank: true });
  }

  for (let day = 1; day <= monthLength; day += 1) {
    const date = new Date(year, month, day);
    days.push({
      key: date.toISOString(),
      day,
      date,
      disabled: stripTime(date) < today,
      selected: sameDate(date, selectedDate.value),
      weekend: isWeekend(date),
    });
  }

  return days;
});

watch(mode, () => {
  normalizeQuantity();
  bookingResult.value = null;
});

watch(quantity, () => {
  normalizeQuantity();
});

onMounted(async () => {
  ticketOptions.value = await fetchTicketOptions();
  loading.value = false;
  await nextTick();

  if (!sectionRef.value) return;

  ctx.value = gsap.context(() => {
    gsap.from('.ticket-animate', {
      y: 34,
      opacity: 0,
      immediateRender: false,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        once: true,
      },
    });
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx.value?.revert();
});

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function sameDate(left, right) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function selectDate(day) {
  if (!day.date || day.disabled) return;
  selectedDate.value = stripTime(day.date);
  bookingResult.value = null;
}

function moveMonth(offset) {
  activeMonth.value = new Date(
    activeMonth.value.getFullYear(),
    activeMonth.value.getMonth() + offset,
    1
  );
}

function normalizeQuantity() {
  const nextQuantity =
    mode.value === 'group'
      ? Math.max(10, Number(quantity.value) || 10)
      : Math.max(1, Number(quantity.value) || 1);

  if (nextQuantity !== quantity.value) {
    quantity.value = nextQuantity;
  }
}

async function submitBooking() {
  normalizeQuantity();
  if (!selectedTicket.value || !selectedDate.value) return;

  submitting.value = true;
  bookingResult.value = null;

  bookingResult.value = await createTicketBooking({
    mode: mode.value,
    quantity: quantity.value,
    visitDate: selectedDate.value.toISOString(),
    ticketId: selectedTicket.value.id,
    total: totalPrice.value,
  });

  submitting.value = false;
}

async function checkBooking() {
  if (!bookingId.value.trim()) return;

  checking.value = true;
  statusResult.value = null;
  statusResult.value = await checkReservationStatus(bookingId.value);
  checking.value = false;
}
</script>

<template>
  <section ref="sectionRef" class="tickets-page">
    <div class="tickets-shell">
      <header class="tickets-header ticket-animate">
        <span class="eyebrow">Ticketing</span>
        <h1>Reserve a quiet day among the blooms.</h1>
        <p>
          Choose a visit date, select the right admission type, and receive a
          mock booking confirmation from the local service layer.
        </p>
      </header>

      <div class="tickets-layout">
        <article class="purchase-panel ticket-animate">
          <div class="mode-tabs" role="tablist" aria-label="Ticket purchase mode">
            <button
              v-for="item in modes"
              :key="item.id"
              type="button"
              :class="{ active: mode === item.id }"
              @click="mode = item.id"
            >
              {{ item.label }}
            </button>
          </div>

          <div class="calendar-card">
            <div class="calendar-top">
              <button type="button" aria-label="Previous month" @click="moveMonth(-1)">
                <span aria-hidden="true">‹</span>
              </button>
              <strong>{{ monthLabel }}</strong>
              <button type="button" aria-label="Next month" @click="moveMonth(1)">
                <span aria-hidden="true">›</span>
              </button>
            </div>

            <div class="weekday-row">
              <span v-for="day in weekDays" :key="day">{{ day }}</span>
            </div>

            <div class="calendar-grid">
              <button
                v-for="day in calendarDays"
                :key="day.key"
                type="button"
                :disabled="day.blank || day.disabled"
                :class="{
                  blank: day.blank,
                  selected: day.selected,
                  weekend: day.weekend,
                }"
                @click="selectDate(day)"
              >
                <span>{{ day.day }}</span>
              </button>
            </div>
          </div>

          <div class="quantity-row">
            <label for="ticket-quantity">
              Quantity
              <span v-if="mode === 'group'">Minimum 10 people</span>
            </label>
            <input
              id="ticket-quantity"
              v-model.number="quantity"
              type="number"
              :min="minQuantity"
              inputmode="numeric"
              @blur="normalizeQuantity"
            />
          </div>
        </article>

        <aside class="summary-panel ticket-animate">
          <span class="eyebrow">Summary</span>
          <div v-if="loading" class="loading-line">Loading ticket options...</div>
          <template v-else>
            <h2>{{ selectedTicket?.label }}</h2>
            <p>{{ selectedTicket?.note }}</p>

            <dl>
              <div>
                <dt>Visit Date</dt>
                <dd>
                  {{
                    selectedDate.toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  }}
                </dd>
              </div>
              <div>
                <dt>Guests</dt>
                <dd>{{ quantity }}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>{{ formatCurrency(selectedTicket?.price ?? 0) }}</dd>
              </div>
              <div class="total-line">
                <dt>Total</dt>
                <dd>{{ formatCurrency(totalPrice) }}</dd>
              </div>
            </dl>

            <button class="primary-action" type="button" :disabled="submitting" @click="submitBooking">
              {{ submitting ? 'Reserving...' : 'Reserve Ticket' }}
            </button>

            <div v-if="bookingResult" class="result-box" :class="bookingResult.status">
              <strong>{{ bookingResult.title }}</strong>
              <span>{{ bookingResult.id }}</span>
              <p>{{ bookingResult.message }}</p>
            </div>
          </template>
        </aside>
      </div>

      <section class="status-panel ticket-animate" aria-labelledby="reservation-status-title">
        <div>
          <span class="eyebrow">Reservation Check</span>
          <h2 id="reservation-status-title">Look up a booking status.</h2>
        </div>
        <form class="status-form" @submit.prevent="checkBooking">
          <input
            v-model="bookingId"
            type="text"
            placeholder="Enter Booking ID"
            aria-label="Booking ID"
          />
          <button type="submit" :disabled="checking">
            {{ checking ? 'Checking...' : 'Check Status' }}
          </button>
        </form>
        <div v-if="statusResult" class="result-box compact" :class="statusResult.status">
          <strong>{{ statusResult.title }}</strong>
          <span>{{ statusResult.id }}</span>
          <p>{{ statusResult.message }}</p>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.tickets-page {
  min-height: 100vh;
  padding: clamp(8rem, 12vw, 10rem) var(--gutter) clamp(5rem, 9vw, 7rem);
  background: var(--bg-cream);
  color: var(--text-dark);
}

.tickets-shell {
  width: min(100%, var(--container));
  margin-inline: auto;
}

.tickets-header {
  display: grid;
  gap: 1rem;
  max-width: 48rem;
  margin-bottom: 3rem;
}

.tickets-header h1,
.status-panel h2,
.summary-panel h2 {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.02em;
}

.tickets-header h1 {
  font-size: clamp(2.5rem, 6vw, 5.6rem);
  max-width: 12ch;
}

.tickets-header p {
  max-width: 44rem;
  color: var(--text-mute);
  font-size: 1rem;
}

.tickets-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(320px, 0.75fr);
  gap: 1.25rem;
  align-items: start;
}

.purchase-panel,
.summary-panel,
.status-panel {
  background: var(--bg-surface);
  border: 1px solid var(--line-light);
  border-radius: 8px;
}

.purchase-panel {
  padding: clamp(1.25rem, 3vw, 2rem);
}

.mode-tabs {
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
  padding: 0.35rem;
  background: var(--bg-light);
  border-radius: 999px;
  margin-bottom: 1.5rem;
}

.mode-tabs button,
.calendar-top button,
.calendar-grid button,
.primary-action,
.status-form button {
  border: 0;
  cursor: pointer;
  font: inherit;
}

.mode-tabs button {
  min-width: 9.5rem;
  padding: 0.75rem 1rem;
  border-radius: 999px;
  background: transparent;
  color: var(--text-mute);
  font-weight: 600;
  line-height: 1;
  transition: background 0.25s ease, color 0.25s ease;
}

.mode-tabs button.active {
  background: var(--bg-dark-green);
  color: white;
}

.calendar-card {
  border-top: 1px solid var(--line-light);
  padding-top: 1.5rem;
}

.calendar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.2rem;
}

.calendar-top strong {
  font-family: var(--font-display);
  font-size: 1.4rem;
  line-height: 1;
}

.calendar-top button {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--bg-light);
  color: var(--bg-dark-green);
  font-size: 1.4rem;
  transition: background 0.25s ease, transform 0.25s var(--ease-out-expo);
}

.calendar-top button:hover {
  background: var(--bg-yellow-soft);
  transform: translateY(-1px);
}

.weekday-row,
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.45rem;
}

.weekday-row {
  margin-bottom: 0.45rem;
  color: var(--text-mute);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: center;
}

.calendar-grid button {
  aspect-ratio: 1;
  min-width: 0;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--bg-light);
  color: var(--text-dark);
  font-weight: 600;
  transition: background 0.25s ease, color 0.25s ease, transform 0.25s var(--ease-out-expo);
}

.calendar-grid button.weekend {
  color: var(--bg-dark-green);
}

.calendar-grid button.selected {
  background: var(--bg-dark-green);
  color: white;
}

.calendar-grid button:not(:disabled):hover {
  background: var(--bg-yellow);
  color: var(--text-dark);
  transform: translateY(-1px);
}

.calendar-grid button:disabled {
  cursor: not-allowed;
  color: var(--text-mute-soft);
  opacity: 0.45;
}

.calendar-grid button.blank {
  visibility: hidden;
}

.quantity-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line-light);
}

.quantity-row label {
  display: grid;
  gap: 0.25rem;
  font-weight: 700;
}

.quantity-row label span {
  color: var(--text-mute);
  font-size: 0.78rem;
  font-weight: 500;
}

.quantity-row input {
  width: 7rem;
  border: 1px solid var(--line-light-strong);
  border-radius: 8px;
  background: white;
  padding: 0.75rem 0.9rem;
  font-weight: 700;
  text-align: center;
}

.summary-panel {
  position: sticky;
  top: 6.5rem;
  display: grid;
  gap: 1.1rem;
  padding: clamp(1.25rem, 3vw, 2rem);
}

.summary-panel h2,
.status-panel h2 {
  font-size: clamp(1.6rem, 3vw, 2.5rem);
}

.summary-panel p {
  color: var(--text-mute);
}

.summary-panel dl {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 1rem 0;
  border-block: 1px solid var(--line-light);
}

.summary-panel dl div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.summary-panel dt {
  color: var(--text-mute);
}

.summary-panel dd {
  margin: 0;
  font-weight: 700;
  text-align: right;
}

.total-line {
  font-size: 1.15rem;
}

.total-line dd {
  color: var(--bg-dark-green);
}

.primary-action,
.status-form button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.2rem;
  border-radius: 999px;
  background: var(--bg-dark-green);
  color: white;
  padding: 0.9rem 1.4rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background 0.25s ease, transform 0.25s var(--ease-out-expo);
}

.primary-action:hover,
.status-form button:hover {
  background: var(--bg-dark-green-soft);
  transform: translateY(-1px);
}

.primary-action:disabled,
.status-form button:disabled {
  cursor: wait;
  opacity: 0.7;
}

.status-panel {
  margin-top: 1.25rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  display: grid;
  grid-template-columns: 0.8fr 1fr;
  gap: 1rem 2rem;
  align-items: end;
}

.status-form {
  display: flex;
  gap: 0.75rem;
  background: var(--bg-light);
  border-radius: 999px;
  padding: 0.4rem;
}

.status-form input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  padding: 0.7rem 1rem;
  font-weight: 600;
}

.result-box {
  display: grid;
  gap: 0.25rem;
  padding: 1rem;
  border-radius: 8px;
  background: var(--bg-light);
  border-left: 4px solid var(--bg-yellow);
}

.result-box.success {
  border-left-color: var(--bg-dark-green);
}

.result-box.pending {
  border-left-color: var(--bg-yellow);
}

.result-box span {
  color: var(--text-mute);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.result-box p {
  margin: 0;
  color: var(--text-mute);
}

.result-box.compact {
  grid-column: 2;
}

.loading-line {
  color: var(--text-mute);
}

@media (max-width: 980px) {
  .tickets-layout,
  .status-panel {
    grid-template-columns: 1fr;
  }

  .summary-panel {
    position: static;
  }

  .result-box.compact {
    grid-column: auto;
  }
}

@media (max-width: 620px) {
  .mode-tabs,
  .status-form,
  .quantity-row {
    width: 100%;
  }

  .mode-tabs {
    grid-template-columns: 1fr;
    border-radius: 8px;
  }

  .mode-tabs button {
    min-width: 0;
  }

  .status-form,
  .quantity-row {
    flex-direction: column;
    align-items: stretch;
    border-radius: 8px;
  }

  .quantity-row input {
    width: 100%;
  }
}
</style>

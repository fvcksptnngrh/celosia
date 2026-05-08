import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import TicketsView from '../views/TicketsView.vue';
import EventsView from '../views/EventsView.vue';
import CafeView from '../views/CafeView.vue';

const routes = [
  {
    path: '/',
    name: 'HomeView',
    component: HomeView,
  },
  {
    path: '/tickets',
    name: 'TicketsView',
    component: TicketsView,
  },
  {
    path: '/events',
    name: 'EventsView',
    component: EventsView,
  },
  {
    path: '/cafe',
    name: 'CafeView',
    component: CafeView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        top: 88,
        behavior: 'smooth',
      };
    }

    return { top: 0, behavior: 'smooth' };
  },
});

export default router;

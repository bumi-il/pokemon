import About from '@/views/About.vue';
import Favorites from '@/views/Favorites.vue';
import Home from '@/views/Home.vue';
import Pokemon from '@/views/Pokemon.vue';
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
    {
        path: '/',
        component: Home,
    },
    {
        path: '/pokemon/:id',
        component: Pokemon,
    },
    {
        path: '/favorites',
        component: Favorites,
    },
    {
        path: '/about',
        component: About,
    },
];

const router = createRouter({
    // history: createWebHistory(import.meta.env.BASE_URL),
    history: createWebHistory(),
    routes,
});

export default router;

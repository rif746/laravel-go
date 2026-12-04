import '../css/app.css';
import { createInertiaApp } from '@inertiajs/svelte';
import type { Component } from 'svelte';

void createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob<{ default: Component }>('./pages/**/*.svelte');
        return pages[`./pages/${name}.svelte`]();
    },
    serverHead: true,
    progress: {
        color: '#F53003',
    },
});

import { mount } from 'svelte';
import App from './App.svelte';

const isLocalhost = ['localhost', '127.0.0.1'].includes(
  window.location.hostname
);
const apiUrl = isLocalhost
  ? 'http://localhost:3000'
  : 'https://vilano-api.vercel.app';

const app = mount(App, {
  target: document.body,
  props: {
    name: 'Vilano',
    apiUrl,
    passwords: Promise.resolve([]),
    errorMessage: 'Unable to fetch Passwords.',
  },
});

export default app;

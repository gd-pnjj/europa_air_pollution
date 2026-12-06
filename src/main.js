import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';

// @ts-ignore
export default mount(App, { target: document.getElementById('app') });

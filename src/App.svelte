<script>
  import Map from './lib/Map.svelte';
  import Legend from './lib/Legend.svelte';
  import { NO2 } from './lib/config.js';

  let no2 = $state(25);
</script>

<Map {no2} />

<aside class="panel">
  <h1>Dioxyde d’azote en Europe</h1>

  <section>
    <h2>Valeur de test</h2>
    <input type="range" min="1" max="60" step="1" bind:value={no2} aria-label="Valeur de NO₂ de test" />
    <p class="value">{no2} {NO2.unit}</p>
  </section>

  <Legend />
</aside>

<style>
  .panel {
    position: absolute;
    z-index: 1;
    top: 12px;
    left: 12px;
    width: min(280px, calc(100vw - 24px));
    box-sizing: border-box;
    padding: 14px 16px;
    display: grid;
    gap: 14px;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 6px;
  }
  h1 { margin: 0; font-size: 1.05rem; line-height: 1.25; }
  h2 { margin: 0 0 6px; font-size: 0.85rem; font-weight: 600; color: var(--muted); }
  input[type='range'] { width: 100%; accent-color: var(--accent); }
  .value { margin: 4px 0 0; font-variant-numeric: tabular-nums; }
</style>
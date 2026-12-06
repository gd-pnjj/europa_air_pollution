<script>
  import { NO2 } from './config.js';

  const max = NO2.stops[NO2.stops.length - 1].value;
  const gradient = `linear-gradient(to right, ${NO2.stops
    .map((s) => `${s.color} ${(s.value / max) * 100}%`)
    .join(', ')})`;
</script>

<div class="legend">
  <div class="bar" style:background={gradient}></div>
  <div class="ticks">
    {#each NO2.stops as s}
      <span style:left="{(s.value / max) * 100}%">{s.value}</span>
    {/each}
  </div>
  <p>NO₂, moyenne annuelle ({NO2.unit})</p>
</div>

<style>
  .bar { height: 10px; border-radius: 2px; border: 1px solid var(--line); }
  .ticks { position: relative; height: 1.2em; font-size: 0.75rem; color: var(--muted); font-variant-numeric: tabular-nums; }
  .ticks span { position: absolute; transform: translateX(-50%); }
  .ticks span:first-child { transform: none; }
  .ticks span:last-child { transform: translateX(-100%); }
  p { margin: 2px 0 0; font-size: 0.8rem; color: var(--muted); }
</style>

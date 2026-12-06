<script>
  let { years, value, onchange } = $props();
</script>

<div class="years" role="radiogroup" aria-label="Année">
  {#each years as y}
    <button
      type="button"
      role="radio"
      aria-checked={y === value}
      class:active={y === value}
      onclick={() => onchange(y)}
    >
      {y}
    </button>
  {/each}
</div>

<style>
  .years { display: flex; flex-wrap: wrap; gap: 6px; }
  button {
    font: inherit;
    font-variant-numeric: tabular-nums;
    padding: 4px 10px;
    border: 1px solid var(--line);
    border-radius: 4px;
    background: transparent;
    color: var(--fg);
    cursor: pointer;
  }
  button:hover { border-color: var(--muted); }
  button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  button.active { background: var(--fg); color: var(--bg); border-color: var(--fg); }
</style>

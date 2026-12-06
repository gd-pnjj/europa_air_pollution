<script lang="ts">
  import { onMount } from 'svelte';
  import * as maplibregl from 'maplibre-gl';
  import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
  import 'maplibre-gl/dist/maplibre-gl.css';
  import { BASEMAP, EUROPE_BOUNDS, NO2_COLOR } from './config.js';
  import { uniformNo2 } from './data.js';

  maplibregl.setWorkerUrl(workerUrl);

  let { no2 = 25 } = $props();

  const SOURCE = 'no2';
  let container: HTMLDivElement;
  let map: maplibregl.Map;
  let ready = $state(false);

  onMount(() => {
    map = new maplibregl.Map({
      container,
      style: BASEMAP,
      bounds: EUROPE_BOUNDS,
      fitBoundsOptions: { padding: 20 },
      minZoom: 2,
      maxZoom: 10,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
    map.on('error', (e) => console.error('[carte]', e.error ?? e));

    map.on('load', () => {
      map.addSource(SOURCE, { type: 'geojson', data: uniformNo2(no2) });

      // Sous les labels du fond de carte, pour garder noms de pays et villes lisibles
      const firstLabel = map.getStyle().layers.find((l) => l.type === 'symbol')?.id;
      map.addLayer(
        {
          id: 'no2-fill',
          type: 'fill',
          source: SOURCE,
          paint: {
            'fill-color': NO2_COLOR as unknown as maplibregl.ExpressionSpecification,
            'fill-opacity': 0.55,
          },
        },
        firstLabel,
      );
      ready = true;
    });

    return () => map.remove();
  });

  // Quand la valeur change, on remplace les données de la source (pas de rechargement de la carte)
  $effect(() => {
    if (!ready) return;
    (map.getSource(SOURCE) as maplibregl.GeoJSONSource).setData(uniformNo2(no2));
  });
</script>

<div bind:this={container} class="map"></div>

<style>
  .map { position: absolute; inset: 0; }
</style>
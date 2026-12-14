<script lang="ts">
  import { onMount } from "svelte";

  let { src, width, height }: { src: string; width: number; height: number } = $props();

  let ready = $state(false);
  let Dither = $state<null | (typeof import("../canvasui/DitheredObject.svelte"))["default"]>(null);

  // The three.js dither is decoration over a finished grayscale photo: skip its chunk and WebGL
  // entirely on small screens, save-data connections, and reduced-motion setups.
  onMount(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData || window.innerWidth < 900) return;
    import("../canvasui/DitheredObject.svelte").then((m) => (Dither = m.default));
  });
</script>

<!-- The plain photo stays until the dither has rendered, and for good if WebGL is missing.
     The camera looks up at the plate, so it is scaled past the canvas to keep its keystoned, dithered edges out of frame. -->
<div class="frame" data-ready={ready || undefined} style:aspect-ratio="{width} / {height}">
  <img {src} {width} {height} alt="" loading="lazy" decoding="async" />
  {#if Dither}
    {@const DitheredObject = Dither}
    <DitheredObject
      class="dither"
      {src}
      method="bayer"
      gridSize={3}
      grayscale
      background=""
      scale={6.1}
      floatIntensity={0.2}
      rotationIntensity={0}
      floatSpeed={1}
      orbit={false}
      zoom={false}
      onLoad={() => (ready = true)}
    />
  {/if}
</div>

<style>
  .frame {
    position: relative;
    display: grid;
  }

  img,
  .frame :global(.dither) {
    grid-area: 1 / 1;
    width: 100%;
    height: 100%;
  }

  img {
    object-fit: cover;
    filter: grayscale(1) contrast(0.78) brightness(1.039);
    transition: opacity 0.6s var(--ease-out);
  }

  [data-ready] img {
    opacity: 0;
  }

  /* The dither pass outputs pure black and white; this maps black to ink and white to stone.
     Pointer events off: the canvas sets touch-action none, which would trap scrolling on phones. */
  .frame :global(.dither) {
    filter: contrast(0.78) brightness(1.039);
    pointer-events: none;
  }
</style>

<script lang="ts">
  import DitheredObject from "../canvasui/DitheredObject.svelte";

  let { src, width, height }: { src: string; width: number; height: number } = $props();

  let ready = $state(false);
</script>

<!-- The plain photo stays until the dither has rendered, and for good if WebGL is missing.
     The camera looks up at the plate, so it is scaled past the canvas to keep its keystoned, dithered edges out of frame. -->
<div class="frame" data-ready={ready || undefined} style:aspect-ratio="{width} / {height}">
  <img {src} {width} {height} alt="" loading="lazy" decoding="async" />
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

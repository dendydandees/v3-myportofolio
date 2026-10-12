<script lang="ts">
  import { onMount } from "svelte";
  import DecryptReveal from "../canvasui/DecryptReveal.svelte";

  let { lines }: { lines: readonly string[] } = $props();

  // The cipher only clears under a hovering pointer, so touch and reduced-motion visitors keep plain text.
  let enhance = $state(false);
  let cell = $state(32);
  let sizer: HTMLDivElement;

  onMount(() => {
    enhance = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    // One glyph row per text line keeps the cipher on the same rhythm as the type it hides.
    const measure = () => (cell = parseFloat(getComputedStyle(sizer).lineHeight));
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  });
</script>

{#snippet text()}
  {#each lines as line}<p>{line}</p>{/each}
{/snippet}

<!-- With html-in-canvas the text lives inside an absolutely placed canvas and adds no height, so a hidden copy sizes the box. -->
<div class="intro">
  <div class="sizer" aria-hidden="true" bind:this={sizer}>{@render text()}</div>
  {#if enhance}
    <DecryptReveal
      class="reveal"
      background="#ECECE8"
      color="#1D1D1B"
      colored={1}
      {cell}
      aspect={0.42}
      radius={180}
      softness={0.6}
      passthrough={0.2}
      contrast={0.7}
      brightness={0.8}
      legibility={0.8}
      scramble={0.06}
      scrambleSpeed={5}
      edgeWidth={0.25}
      edgeFlicker={0.6}
      edgeGlow={0.4}
      edgeTint={0}
      aberration={0}
      smoothing={0.25}
    >
      {@render text()}
    </DecryptReveal>
  {:else}
    <div class="reveal">{@render text()}</div>
  {/if}
</div>

<style>
  .intro {
    display: grid;
    font-size: var(--text-l);
    line-height: 1.45;
    text-wrap: pretty;
  }

  .sizer,
  .intro :global(.reveal) {
    grid-area: 1 / 1;
  }

  .sizer {
    visibility: hidden;
  }

  p + p {
    margin-top: 1lh;
  }
</style>

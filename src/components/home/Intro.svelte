<script lang="ts">
  import { onMount } from "svelte";
  import DecryptReveal, { supportsHtmlInCanvas } from "../canvasui/DecryptReveal.svelte";

  let { lines }: { lines: readonly string[] } = $props();

  // The canvas cipher only clears under a hovering pointer, so it needs a fine pointer and html-in-canvas.
  let enhance = $state(false);
  let cell = $state(32);
  let sizer: HTMLDivElement;
  // Letters, digits and symbols with no line-break opportunity, so a scrambled line wraps exactly like the real one.
  const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#*@&=<>";
  const SCRAMBLE_MS = 900;
  let cipher = $state<string[] | null>(null);

  const scrambled = (t: number) =>
    lines.map((line) =>
      [...line]
        .map((ch, i) => (ch === " " || i / line.length < t ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join(""),
    );

  function scramble() {
    const start = performance.now();
    let last = 0;
    let raf = 0;
    const frame = (now: number) => {
      const t = (now - start) / SCRAMBLE_MS;
      if (t >= 1) {
        cipher = null;
        return;
      }
      if (now - last > 45) {
        last = now;
        cipher = scrambled(t);
      }
      raf = requestAnimationFrame(frame);
    };
    cipher = scrambled(0);
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }

  onMount(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    enhance = !still && matchMedia("(hover: hover) and (pointer: fine)").matches && supportsHtmlInCanvas();
    const stop = !still && !enhance ? scramble() : undefined;
    // One glyph row per text line keeps the cipher on the same rhythm as the type it hides.
    const measure = () => (cell = parseFloat(getComputedStyle(sizer).lineHeight));
    measure();
    addEventListener("resize", measure);
    return () => {
      stop?.();
      removeEventListener("resize", measure);
    };
  });
</script>

{#snippet text()}
  {#each lines as line}<p>{line}</p>{/each}
{/snippet}

<!-- Screen readers get the real line throughout; the cipher is visual only. -->
{#snippet scrambling(cipher: string[])}
  {#each lines as line, i}<p><span class="visually-hidden">{line}</span><span aria-hidden="true">{cipher[i]}</span></p>{/each}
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
    <div class="reveal">{#if cipher}{@render scrambling(cipher)}{:else}{@render text()}{/if}</div>
  {/if}
</div>

<style>
  .intro {
    display: grid;
    font-size: var(--type-headline);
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

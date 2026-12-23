<script lang="ts">
  import { onMount, tick } from "svelte";
  import type { Photo } from "../../lib/photos";
  import RetroDither, { supportsHtmlInCanvas } from "../canvasui/RetroDither.svelte";
  import { activeHeight, centreAt, halfWidth, reach, seat, stripCentres, type Anchor } from "./geometry";

  let { photos, initial = 0 }: { photos: Photo[]; initial?: number } = $props();

  const THUMB_H = 44;
  const GAP = 2;
  const last = $derived(photos.length - 1);
  const total = $derived(String(photos.length));
  const strip = $derived(stripCentres(photos, THUMB_H, GAP));

  type Mode = "scrub" | "viewing";
  // index: target frame, fractional only while the strip is being dragged. position: eased toward index.
  // svelte-ignore state_referenced_locally
  const view = $state({ index: initial, position: initial, mode: "scrub" as Mode });

  const clamp = (n: number) => Math.max(0, Math.min(last, n));
  const bound = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
  const active = $derived(clamp(Math.round(view.position)));
  const target = $derived(clamp(Math.round(view.index)));
  const current = $derived(photos[active]);

  let vw = $state(1440);
  let stageW = $state(1344);
  let stageH = $state(900);
  let barH = $state(56);
  let titleW = $state(0);
  let titleH = $state(0);
  let reduced = false;
  let lens = $state(false);

  let dialog: HTMLDialogElement;
  let viewButton: HTMLButtonElement;
  let stripEl: HTMLDivElement;

  const narrow = $derived(vw < 900);

  const stripY = $derived(stageH - barH - 16 - THUMB_H / 2);
  // The strip scrolls under the stage centre, clamped so its ends never leave a gap.
  const stripX = $derived(
    Math.max(Math.min(0, stageW - strip.total), Math.min(0, stageW / 2 - centreAt(strip.centres, view.position))),
  );
  const cursorX = $derived(stripX + centreAt(strip.centres, view.position));

  // Eased between the two frames the playhead straddles, so the seats pinned to its edges glide too.
  function across(f: (photo: Photo) => number) {
    const i = clamp(Math.floor(view.position));
    const j = clamp(i + 1);
    const t = view.position - i;
    return f(photos[i]) * (1 - t) + f(photos[j]) * t;
  }

  /** Stable per-frame hash in [0, 1), so each photo keeps its own seat instead of twitching every render. */
  function noise(n: number, salt: number) {
    const s = Math.sin((n + 1) * 12.9898 + salt * 78.233) * 43758.5453;
    return s - Math.floor(s);
  }
  const drift = $derived.by(() => {
    const i = clamp(Math.floor(view.position));
    const j = clamp(i + 1);
    const t = view.position - i;
    const mix = (salt: number) => noise(i, salt) * (1 - t) + noise(j, salt) * t;
    return { x: mix(1) - 0.5, y: mix(2) - 0.5 };
  });

  const anchor = $derived.by((): Anchor => {
    const active = {
      width: stageW,
      hw: across((p) => halfWidth(p, narrow)),
      ah: across((p) => activeHeight(p, narrow)),
      before: view.position,
      after: last - view.position,
    };
    if (narrow) {
      // The active frame hangs directly under the title; a tall one (1.8 U) must still clear the strip.
      const top = 14 + titleH + 12;
      const floor = stripY - THUMB_H / 2 - 16;
      const u = Math.min((stageW - 56) / 1.78, (floor - top) / 1.8);
      return { ...active, x: stageW / 2, y: top + u / 2, u, floor, plate: null };
    }
    const top = stageH * 0.09;
    const bottom = stripY - THUMB_H / 2 - 22;
    const u = Math.max(120, Math.min((bottom - top) / 1.55, (stageW * 0.78) / Math.max(2 * active.hw, 0.001)));
    const half = active.hw * u + 24;
    const h = active.ah * u;
    const x = bound(stageW / 2 + drift.x * stageW * 0.24, half, stageW - half);
    const y = bound((top + bottom) / 2 + drift.y * 2 * Math.min(u * 0.1, (bottom - top - h) / 2), top + h / 2, bottom - h / 2);
    const bare = { ...active, x, y, u, floor: bottom, plate: null };
    const box = seat(0, current, bare, false);
    const left = Math.max(12, Math.min(stageW - titleW - 12, box.x + Math.min(box.w * 0.4, u * 0.35) - titleW));
    return { ...bare, plate: { x: left, y: box.y + u * 0.08, w: titleW, h: titleH } };
  });

  const visible = $derived.by(() => {
    const r = reach(narrow) + 1;
    const out: { photo: Photo; i: number; box: ReturnType<typeof seat> }[] = [];
    for (let i = Math.max(0, Math.ceil(view.position - r)); i <= Math.min(last, Math.floor(view.position + r)); i++) {
      const box = seat(i - view.position, photos[i], anchor, narrow);
      if (box.opacity > 0) out.push({ photo: photos[i], i, box });
    }
    return out;
  });

  const titleStyle = $derived(anchor.plate ? `transform: translate(${anchor.plate.x}px, ${anchor.plate.y}px)` : "");

  let raf = 0;
  let lastT = 0;

  function frame(now: number) {
    const dt = Math.min(now - lastT, 64) / 1000;
    lastT = now;
    const gap = view.index - view.position;
    if (Math.abs(gap) < 0.002) {
      view.position = view.index;
      raf = 0;
      settle();
      return;
    }
    view.position += gap * (1 - Math.exp(-dt * 9));
    raf = requestAnimationFrame(frame);
  }

  function kick() {
    if (reduced) {
      view.position = view.index;
      settle();
      return;
    }
    if (raf) return;
    lastT = performance.now();
    raf = requestAnimationFrame(frame);
  }

  // URL follows only settled frames: replaceState on every scrubbed frame trips Chrome's navigation throttle.
  function settle() {
    if (view.index !== Math.round(view.index)) return;
    const path = `/photography/${photos[target].id}`;
    if (location.pathname === path) return;
    history.replaceState(history.state, "", path);
  }

  function go(i: number) {
    view.index = clamp(i);
    kick();
  }

  async function step(n: number) {
    const hadFocus = stripEl.contains(document.activeElement);
    go(target + n);
    if (!hadFocus) return;
    await tick();
    (stripEl.children[target] as HTMLElement).focus({ preventScroll: true });
  }

  function openViewer() {
    if (dialog.open) return;
    view.mode = "viewing";
    dialog.showModal();
  }

  let copied = $state(false);
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = location.href;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copied = true;
    setTimeout(() => (copied = false), 1600);
  }

  function onClose() {
    view.mode = "scrub";
    viewButton.focus();
  }

  function onKey(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, PageDown: 5, PageUp: -5 };
    if (e.key in moves) step(moves[e.key]);
    else if (e.key === "Home") step(-target);
    else if (e.key === "End") step(last - target);
    else return;
    e.preventDefault();
  }

  let wheelAcc = 0;
  let wheelIdle = 0;
  function onWheel(e: WheelEvent) {
    if (view.mode === "viewing") return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stageH : 1;
    const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
    wheelAcc += d;
    clearTimeout(wheelIdle);
    wheelIdle = window.setTimeout(() => (wheelAcc = 0), 220);
    const steps = Math.trunc(wheelAcc / 70);
    if (!steps) return;
    wheelAcc -= steps * 70;
    go(target + steps);
  }

  // Once a strip drag captures the pointer, the trailing click lands on the stage, not on a thumb.
  let gesture: { id: number; x: number; y: number; from: number; onStrip: boolean; dragging: boolean } | null = null;

  function onPointerDown(e: PointerEvent) {
    if (e.button !== 0) return;
    const onStrip = Boolean((e.target as Element).closest(".strip"));
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, from: view.index, onStrip, dragging: false };
  }

  function onPointerMove(e: PointerEvent) {
    if (!gesture || e.pointerId !== gesture.id || !gesture.onStrip) return;
    const dx = e.clientX - gesture.x;
    if (!gesture.dragging && Math.abs(dx) < 6) return;
    if (!gesture.dragging) {
      gesture.dragging = true;
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    }
    // Grab the film: the strip tracks the pointer 1:1, so divide by how far it shifts per frame.
    const perFrame = narrow ? strip.total / photos.length : Math.max(8, (strip.total - stageW) / last);
    view.index = clamp(gesture.from - dx / perFrame);
    kick();
  }

  function onPointerUp(e: PointerEvent) {
    if (!gesture || e.pointerId !== gesture.id) return;
    const dx = e.clientX - gesture.x;
    const dy = e.clientY - gesture.y;
    if (gesture.dragging) {
      go(Math.round(view.index));
    } else if (!gesture.onStrip && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      go(target + (dx < 0 ? 1 : -1));
    } else if (
      !narrow &&
      !gesture.onStrip &&
      Math.abs(dx) <= 40 &&
      Math.abs(dy) <= 40 &&
      !(e.target as Element).closest("button, a")
    ) {
      openViewer();
    }
    gesture = null;
  }

  onMount(() => {
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    lens = !reduced && matchMedia("(pointer: fine)").matches && supportsHtmlInCanvas();
    addEventListener("wheel", onWheel, { passive: false });
    return () => {
      removeEventListener("wheel", onWheel);
      cancelAnimationFrame(raf);
    };
  });
</script>

<svelte:window bind:innerWidth={vw} onkeydown={onKey} />

{#snippet collage()}
  <div class="collage" aria-hidden="true">
    {#each visible as { photo, i, box } (photo.id)}
      <div
        class="frame"
        style:transform="translate({box.x}px, {box.y}px)"
        style:width="{box.w}px"
        style:height="{box.h}px"
        style:z-index={box.z}
        style:opacity={box.opacity}
        style:background-image="url({photo.thumb})"
        id={i === active ? `frame-${photo.id}` : undefined}
        style:view-transition-name={i === active ? `frame-${photo.id}` : null}
      >
        {#if Math.abs(i - target) <= 1}
          <picture>
            <source media="(min-width: 900px)" srcset={photo.large} />
            <img src={photo.medium} alt="" fetchpriority={i === target ? "high" : "auto"} decoding="async" />
          </picture>
        {/if}
      </div>
    {/each}
  </div>
{/snippet}

<main class="room">
  <header class="rail rail-l">
    <span>Dendy Dharmawan</span>
    <h1>Photographs</h1>
  </header>

  <nav class="rail rail-r" aria-label="Site">
    <a href="/">Index</a>
    <span class="count">{total} frames</span>
  </nav>

  <div
    class="stage"
    bind:clientWidth={stageW}
    bind:clientHeight={stageH}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={() => (gesture = null)}
    role="group"
    aria-label="Photograph viewer. Swipe left for the next photo and right for the previous one, or use the arrow keys."
  >
    <div class="playhead" style:transform="translateX({cursorX}px)" aria-hidden="true"></div>
    <div class="mobile-frame">
      <picture>
        <source media="(min-width: 900px)" srcset={current.large} />
        <img
          src={current.medium}
          alt={current.title}
          width={current.width}
          height={current.height}
          fetchpriority="high"
          decoding="async"
          draggable="false"
        />
      </picture>
    </div>

    {#if lens}
      <RetroDither
        class="lens"
        radius={0.16}
        softness={0.7}
        pixelSize={2}
        levels={3}
        darkColor={[0.114, 0.114, 0.106]}
        lightColor={[0.925, 0.925, 0.91]}
        colorize={0.9}
        contrast={0.7}
        strength={0.9}
        trail={0.2}
        degauss={0}
        followSpeed={6}
      >
        {@render collage()}
      </RetroDither>
    {:else}
      {@render collage()}
    {/if}

    <p class="title" style={titleStyle} bind:clientWidth={titleW} bind:clientHeight={titleH} aria-hidden="true">
      <span class="name">{current.title}</span><sup>{current.id}</sup>
      {#if current.place}<span class="place">{current.place}</span>{/if}
    </p>

    <div class="strip" role="group" aria-label="Frames" style:top="{stripY - THUMB_H / 2}px">
      <div class="track" bind:this={stripEl} style:transform="translateX({stripX}px)">
        {#each photos as photo, i (photo.id)}
          <button
            type="button"
            class="thumb"
            style:width="{strip.widths[i]}px"
            aria-current={i === target ? "true" : undefined}
            tabindex={i === target ? 0 : -1}
            onclick={() => go(i)}
          >
            <img src={photo.thumb} alt={photo.title} width={strip.widths[i]} height={THUMB_H} loading="lazy" decoding="async" draggable="false" />
          </button>
        {/each}
      </div>
    </div>

    <div class="cursor" style:transform="translateX({cursorX}px)" style:top="{stripY - THUMB_H / 2 - 12}px" aria-hidden="true"></div>

    <footer class="bar" bind:clientHeight={barH}>
      <p class="readout" aria-live="polite">
        <span class="index">{current.id} / {total}<span class="frames">{" frames"}</span></span>
        <span class="bar-name">
          <span data-testid="active-title">{current.title}</span>
          {#if current.place}<span class="bar-place">{current.place}</span>{/if}
        </span>
      </p>
      <div class="actions">
        <button type="button" class="view copy" onclick={copyLink} aria-label={copied ? "Link copied" : "Copy link to this frame"}>{copied ? "Copied" : "Copy link"}</button>
        <button type="button" class="view" bind:this={viewButton} onclick={openViewer}>View frame</button>
      </div>
    </footer>
  </div>

  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
  <dialog class="viewer" bind:this={dialog} onclose={onClose} onclick={() => dialog.close()} aria-label={current.title}>
    <figure>
      <!-- Lazy, so the full-size file is not downloaded while the dialog is closed. -->
      <img src={current.large} alt={current.title} width={current.width} height={current.height} loading="lazy" />
      <figcaption>
        <span>{current.id}</span>
        <span class="viewer-title">{current.title}</span>
        {#if current.place}<span>{current.place}</span>{/if}
      </figcaption>
    </figure>
    <button type="button" class="close" autofocus onclick={() => dialog.close()}>Close</button>
  </dialog>
</main>

<style>
  .room {
    position: fixed;
    inset: 0;
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) 48px;
    grid-template-areas: "l s r";
    overflow: clip;
    user-select: none;
    -webkit-user-select: none;
  }

  /* Load sequence for every room section; opacity only, so it stays on the compositor. */
  @media (prefers-reduced-motion: no-preference) {
    .rail-l,
    .rail-r,
    .stage,
    .bar {
      animation: room-in 0.7s var(--ease-out) backwards;
    }

    .rail-r {
      animation-delay: 70ms;
    }

    .stage {
      animation-delay: 140ms;
    }

    .bar {
      animation-delay: 210ms;
    }
  }

  @keyframes room-in {
    from {
      opacity: 0.2;
    }
  }

  .rail {
    margin: 12px 0;
    width: 28px;
    background: var(--ink);
    color: var(--stone);
    font-size: var(--type-meta);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    writing-mode: vertical-rl;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
    line-height: 1;
  }

  .rail-l {
    grid-area: l;
    justify-self: end;
    transform: rotate(180deg);
    flex-direction: row-reverse;
  }

  .rail-l > span {
    opacity: 0.68;
  }

  .rail-l h1 {
    font-size: var(--type-meta);
    font-weight: 600;
    letter-spacing: 0.08em;
  }

  .rail-r {
    grid-area: r;
    justify-self: start;
  }

  .rail a {
    text-decoration-color: var(--sulfur);
  }

  .rail a:focus-visible {
    color: var(--ink);
  }

  .stage {
    grid-area: s;
    position: relative;
    overflow: clip;
    touch-action: none;
    cursor: pointer;
    background-image: linear-gradient(to bottom, transparent calc(100% - 1px), var(--rule) 0);
    background-size: 100% 12.5%;
  }

  .stage :global(.lens),
  .collage {
    position: absolute !important;
    inset: 0;
    z-index: 2;
  }

  .collage {
    overflow: clip;
    pointer-events: none;
  }

  .mobile-frame {
    display: none;
  }

  .frame {
    position: absolute;
    left: 0;
    top: 0;
    background-color: var(--rule);
    background-size: cover;
    background-position: center;
    will-change: transform;
  }

  .frame picture {
    display: block;
    width: 100%;
    height: 100%;
  }

  .frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .title {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 5;
    width: max-content;
    max-width: calc(100% - 24px);
    padding: 0.08em 0.18em 0.02em;
    background: var(--stone);
    font-family: var(--display);
    font-size: var(--type-photo-title);
    line-height: 1;
    letter-spacing: -0.01em;
    pointer-events: none;
  }

  .title sup {
    font-family: var(--mono);
    font-size: var(--type-meta);
    letter-spacing: 0.04em;
    vertical-align: top;
    margin-left: 0.3em;
    line-height: 1.6;
  }

  .place {
    font-family: var(--mono);
    font-size: var(--type-body);
    letter-spacing: 0.02em;
    color: var(--ink-quiet);
    margin-left: 1.2em;
    vertical-align: 0.4em;
  }

  .strip {
    position: absolute;
    left: 0;
    right: 0;
    height: 44px;
    z-index: 3;
    overflow: clip;
    cursor: grab;
  }

  .strip:active {
    cursor: grabbing;
  }

  .track {
    display: flex;
    gap: 2px;
    width: max-content;
    will-change: transform;
  }

  .thumb {
    flex: none;
    height: 44px;
    padding: 0;
    border: 0;
    background: var(--rule);
    cursor: inherit;
    position: relative;
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(0.85) contrast(0.95);
    opacity: 0.8;
    transition:
      filter 0.4s var(--ease-out),
      opacity 0.4s var(--ease-out);
  }

  .thumb:hover img,
  .thumb[aria-current] img {
    filter: none;
    opacity: 1;
  }

  .thumb:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
    z-index: 1;
  }

  .playhead,
  .cursor {
    position: absolute;
    left: -0.5px;
    width: 1px;
    background: var(--sulfur);
    pointer-events: none;
  }

  /* The line runs behind the prints; the cursor redraws it over the strip, at the same x so they read as one line. */
  .playhead {
    top: 0;
    bottom: 0;
    z-index: 1;
  }

  .cursor {
    height: 68px;
    z-index: 4;
  }

  .playhead::before,
  .playhead::after {
    content: "";
    position: absolute;
    left: -5px;
    width: 11px;
    height: 8px;
    background: var(--sulfur);
  }

  .playhead::before {
    top: 0;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
  }

  .playhead::after {
    bottom: 0;
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }

  .bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 12.5%;
    z-index: 6;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 24px;
    padding: 0 clamp(24px, 6vw, 112px);
  }

  .readout {
    display: grid;
    grid-template-columns: minmax(12ch, 1fr) minmax(0, 2fr);
    column-gap: 24px;
    align-items: baseline;
    white-space: nowrap;
  }

  .index {
    opacity: 0.68;
  }

  .bar-name {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .bar-place {
    color: var(--ink-quiet);
    margin-left: 3ch;
  }

  .frames {
    display: none;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 1.4rem;
  }

  .view {
    font: inherit;
    color: var(--ink);
    background: none;
    border: 0;
    padding: 8px 0;
    cursor: pointer;
    text-decoration: underline 1px var(--ink);
    text-underline-offset: 0.35em;
    transition: text-decoration-color 0.3s var(--ease-out);
  }

  .view:hover {
    text-decoration-color: var(--sulfur);
    text-decoration-thickness: 2px;
  }

  .viewer {
    width: 100vw;
    height: 100dvh;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: var(--stone);
    color: var(--ink);
    cursor: zoom-out;
  }

  .viewer::backdrop {
    background: var(--stone);
  }

  .viewer figure {
    height: 100%;
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    justify-items: center;
    gap: 16px;
    padding: 56px var(--gutter) 28px;
  }

  .viewer img {
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    align-self: center;
    object-fit: contain;
  }

  .viewer figcaption {
    display: flex;
    gap: 2.5em;
    font-size: var(--type-meta);
    letter-spacing: 0.04em;
    color: var(--ink-quiet);
  }

  .viewer-title {
    color: var(--ink);
  }

  .close {
    position: absolute;
    top: 16px;
    right: var(--gutter);
    font: inherit;
    font-size: var(--type-meta);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink);
    background: none;
    border: 0;
    padding: 8px 0;
    cursor: pointer;
  }

  @media (max-width: 899px) {
    .room {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      grid-template-areas: "s";
    }

    .rail {
      position: absolute;
      top: env(safe-area-inset-top);
      z-index: 7;
      writing-mode: horizontal-tb;
      transform: none;
      flex-direction: row;
      width: auto;
      height: 44px;
      margin: 0;
      padding: 0 16px;
      gap: 12px;
      justify-self: stretch;
      font-size: var(--type-meta);
      letter-spacing: 0.1em;
    }

    .rail-l {
      left: 0;
      right: 0;
      justify-content: flex-start;
      padding-left: max(16px, env(safe-area-inset-left));
      padding-right: max(80px, calc(56px + env(safe-area-inset-right)));
    }

    .rail-l h1::before {
      content: "/ ";
    }

    .rail-r {
      right: 0;
      left: auto;
      justify-self: auto;
      padding-right: max(16px, env(safe-area-inset-right));
    }

    .rail-r .count {
      display: none;
    }

    .stage {
      position: absolute;
      inset: 0;
      background-image: none;
      cursor: default;
    }

    .mobile-frame {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: block;
      pointer-events: none;
    }

    .mobile-frame picture {
      display: block;
      height: 100%;
    }

    .mobile-frame img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .playhead,
    .stage :global(.lens),
    .collage {
      display: none;
    }

    .title {
      transform: none;
      left: 16px;
      top: calc(44px + env(safe-area-inset-top) + 14px);
      max-width: calc(100% - 32px);
      padding: 0 0.1em 0 0;
    }

    .title .place {
      display: block;
      margin: 6px 0 0;
    }

    .bar {
      height: auto;
      min-height: 56px;
      padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
      background: var(--ink);
      color: var(--stone);
    }

    .frames {
      display: inline;
    }

    .view {
      display: none;
    }

    .view.copy {
      display: inline-block;
      color: var(--stone);
      text-decoration-color: var(--stone);
    }

    .readout {
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 12px;
    }

    .bar-place {
      display: none;
    }
  }

  @media (max-width: 360px) {
    .rail-l span {
      display: none;
    }
  }
</style>

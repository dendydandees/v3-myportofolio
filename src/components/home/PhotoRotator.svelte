<script lang="ts">
  import { onMount } from "svelte";
  import Doorway from "./Doorway.svelte";

  type Photo = {
    id: string;
    title: string;
    place?: string;
    medium: string;
    width: number;
    height: number;
  };

  let { photos }: { photos: Photo[] } = $props();

  const INTERVAL_MS = 6000;
  const DIM_MS = 300;

  let idx = $state(0);
  let dim = $state(false);
  let rootEl: HTMLDivElement;
  const current = $derived(photos[idx]);

  let disposed = false;
  let visible = false;
  let wakeup: ReturnType<typeof setTimeout> | undefined;
  let dimTimer: ReturnType<typeof setTimeout> | undefined;
  let planned: number | null = null;
  let plannedReady: Promise<void> | null = null;

  const chooseNext = (exclude: number) => {
    let next = Math.floor(Math.random() * (photos.length - 1));
    if (next >= exclude) next++;
    return next;
  };

  const preload = async (i: number) => {
    const img = new Image();
    img.decoding = "async";
    img.src = photos[i].medium;
    try {
      await img.decode();
    } catch {
      // A failed decode just means the swap happens without the head start.
    }
  };

  const clearTimers = () => {
    clearTimeout(wakeup);
    clearTimeout(dimTimer);
    wakeup = undefined;
    dimTimer = undefined;
  };

  const planNext = () => {
    planned = chooseNext(idx);
    plannedReady = preload(planned);
  };

  const schedule = () => {
    clearTimeout(wakeup);
    wakeup = undefined;
    if (disposed || !visible) return;
    wakeup = setTimeout(() => void cycle(), INTERVAL_MS);
  };

  const cycle = async () => {
    if (disposed || !visible) return;
    if (planned === null) planNext();
    const next = planned!;
    await plannedReady;
    if (disposed || !visible) return;
    dim = true;
    dimTimer = setTimeout(() => {
      if (disposed) return;
      idx = next;
      dim = false;
      planNext();
      schedule();
    }, DIM_MS);
  };

  const setVisible = (v: boolean) => {
    if (v === visible) return;
    visible = v;
    if (!visible) {
      clearTimers();
      dim = false;
      return;
    }
    if (planned === null) planNext();
    schedule();
  };

  onMount(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;

    let ioVisible = false;
    let paused = false;
    const syncVisible = () => setVisible(ioVisible && !document.hidden && !paused);
    const onVisibility = syncVisible;
    const io = new IntersectionObserver(
      (entries) => {
        ioVisible = entries[0].isIntersecting;
        syncVisible();
      },
      { threshold: 0.15, rootMargin: "80px" },
    );
    io.observe(rootEl);
    document.addEventListener("visibilitychange", onVisibility);
    // Never swap the frame (or its link target) while the visitor is aiming at it.
    const pause = () => {
      paused = true;
      syncVisible();
    };
    const resume = () => {
      paused = false;
      syncVisible();
    };
    rootEl.addEventListener("pointerenter", pause);
    rootEl.addEventListener("pointerleave", resume);
    rootEl.addEventListener("focusin", pause);
    rootEl.addEventListener("focusout", resume);

    return () => {
      disposed = true;
      clearTimers();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      rootEl.removeEventListener("pointerenter", pause);
      rootEl.removeEventListener("pointerleave", resume);
      rootEl.removeEventListener("focusin", pause);
      rootEl.removeEventListener("focusout", resume);
    };
  });
</script>

<div class="rotator" bind:this={rootEl}>
  <a
    href={`/photography/${current.id}`}
    class="doorway"
    tabindex="-1"
    aria-hidden="true"
    style={`view-transition-name: frame-${current.id}`}
  >
    <div class="fade" style:opacity={dim ? 0.2 : 1}>
      <Doorway src={current.medium} width={current.width} height={current.height} />
    </div>
  </a>
  <p class="caption">
    <span class="quiet">{current.id}</span>{" "}
    {#key current.id}<span class="swap">{current.title}</span>{/key}
  </p>
  {#if current.place}
    <p class="place">
      {#key current.id}<span class="swap">{current.place}.</span>{/key}
    </p>
  {/if}
  <p><a href={`/photography/${current.id}`}>Enter the photographs</a></p>
</div>

<style>
  .doorway {
    display: block;
    width: min(100%, 30rem);
  }

  .fade {
    transition: opacity 0.3s var(--ease-out);
  }

  .swap {
    display: inline-block;
    animation: swap-in 0.45s var(--ease-out) backwards;
  }

  @keyframes swap-in {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }

  .rotator p {
    margin-top: 0.4rem;
  }

  .rotator .caption {
    margin-top: 1rem;
  }

  .rotator .place {
    color: var(--ink-quiet);
  }

  .quiet {
    color: var(--ink-quiet);
  }
</style>

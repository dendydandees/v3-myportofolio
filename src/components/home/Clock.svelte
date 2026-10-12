<script lang="ts">
  import { onMount } from "svelte";

  let { place, timeZone, zone }: { place: string; timeZone: string; zone: string } = $props();

  // Null until mount, so the server and the first client render agree on the placeholder.
  let now = $state<Date | null>(null);

  const there = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const here = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

  function offset(date: Date) {
    const minutes = -date.getTimezoneOffset();
    const abs = Math.abs(minutes);
    const rest = abs % 60 ? `:${String(abs % 60).padStart(2, "0")}` : "";
    return `GMT${minutes < 0 ? "-" : "+"}${Math.floor(abs / 60)}${rest}`;
  }

  onMount(() => {
    let timer = 0;
    const tick = () => {
      now = new Date();
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
    return () => clearTimeout(timer);
  });
</script>

<dl class="clock">
  <div>
    <dt>{place}</dt>
    <dd>
      <span data-clock-there>{now ? there.format(now) : "--:--:--"}</span>
      {zone}
      {#key now}<span class="tick" aria-hidden="true"></span>{/key}
    </dd>
  </div>
  <div>
    <dt>You</dt>
    <dd>{now ? here.format(now) : "--:--"} {now ? offset(now) : ""}</dd>
  </div>
</dl>

<style>
  .clock > div {
    display: grid;
    grid-template-columns: 8ch auto;
    align-items: baseline;
  }

  dt {
    color: var(--ink-quiet);
  }

  dd {
    white-space: nowrap;
  }

  .tick {
    display: inline-block;
    width: 0.5em;
    height: 0.5em;
    margin-left: 0.5em;
    background: var(--sulfur);
    opacity: 0.35;
    animation: tick 0.9s var(--ease-out);
  }

  @keyframes tick {
    from {
      opacity: 1;
      transform: scale(1.4);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tick {
      animation: none;
    }
  }
</style>

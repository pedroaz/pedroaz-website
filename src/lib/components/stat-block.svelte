<script lang="ts">
	import type { Stat } from '$lib/content/profile.js';

	let { stat }: { stat: Stat } = $props();
</script>

<div
	class="border-l border-border pl-5 first:border-l-0 first:pl-0 md:first:border-l md:first:pl-5"
>
	<div class="font-display text-4xl leading-none md:text-5xl">{stat.value}</div>
	<div class="mt-4 small-caps text-accent">{stat.label}</div>
	<p class="mt-3 text-sm text-muted-foreground">{stat.detail}</p>
</div>

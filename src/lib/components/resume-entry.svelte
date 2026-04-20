<script lang="ts">
	import type { ResumeEntry } from '$lib/content/profile.js';

	let { entry }: { entry: ResumeEntry } = $props();
</script>

<article class="rounded-xl border border-border bg-card p-8 shadow-sm">
	<div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
		<div class="max-w-2xl">
			<div class="small-caps text-accent">{entry.period}</div>
			<h3 class="mt-4 text-2xl leading-tight">{entry.role}</h3>
			<p class="mt-2 text-base text-muted-foreground">{entry.company}</p>
			<p class="mt-5 text-lg text-muted-foreground">{entry.summary}</p>
		</div>
	</div>

	<ul class="mt-8 space-y-3 border-t border-border pt-6 text-base text-muted-foreground">
		{#each entry.highlights as highlight (highlight)}
			<li class="flex gap-3">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
				<span>{highlight}</span>
			</li>
		{/each}
	</ul>
</article>

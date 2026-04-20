<script lang="ts">
	import SectionLabel from '$lib/components/section-label.svelte';

	let {
		id,
		label,
		title,
		lede,
		class: className = '',
		contentClass = '',
		children
	}: {
		id?: string;
		label: string;
		title: string;
		lede?: string;
		class?: string;
		contentClass?: string;
		children: import('svelte').Snippet;
	} = $props();
</script>

<section {id} class={`section-shell ${className}`}>
	<div class="container-reading">
		<SectionLabel {label} />
		<div class="mb-12 max-w-3xl">
			<h2 class="text-4xl leading-[1.15] tracking-[-0.01em] md:text-5xl">{title}</h2>
			{#if lede}
				<p class="mt-5 text-lg text-muted-foreground md:text-xl">{lede}</p>
			{/if}
		</div>
		<div class={contentClass}>
			{@render children()}
		</div>
	</div>
</section>

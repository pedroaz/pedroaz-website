<script lang="ts">
	import type { ProfileLink } from '$lib/content/profile.js';

	let { link }: { link: ProfileLink } = $props();
</script>

<a
	href={link.href}
	target={link.external ? '_blank' : undefined}
	rel={link.external ? 'noreferrer' : undefined}
	class="group block rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-200 ease-out hover:border-accent/40 hover:bg-muted/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
>
	<div class="small-caps text-accent">{link.external ? 'External Link' : 'Jump Link'}</div>
	<div class="mt-4 flex items-baseline justify-between gap-4">
		<h3 class="text-2xl leading-tight">{link.label}</h3>
		<span
			class="text-sm tracking-[0.08em] text-muted-foreground transition-colors duration-200 group-hover:text-accent"
		>
			{link.external ? 'Open' : 'View'}
		</span>
	</div>
	<p class="mt-4 text-base text-muted-foreground">{link.description}</p>
</a>

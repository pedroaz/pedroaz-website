<script lang="ts">
	import EditorialSection from '$lib/components/editorial-section.svelte';
	import LinkCard from '$lib/components/link-card.svelte';
	import ResumeEntry from '$lib/components/resume-entry.svelte';
	import SectionLabel from '$lib/components/section-label.svelte';
	import StatBlock from '$lib/components/stat-block.svelte';
	import { profile } from '$lib/content/profile.js';
	import { Button } from '$lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>{profile.name} | {profile.title}</title>
	<meta name="description" content={profile.intro} />
</svelte:head>

<div class="paper-surface min-h-screen">
	<header class="container-editorial py-6 md:py-8">
		<div
			class="flex flex-col gap-6 border-b border-border pb-6 md:flex-row md:items-center md:justify-between"
		>
			<div>
				<div class="small-caps text-accent">{profile.location}</div>
				<div class="mt-2 font-display text-2xl tracking-[-0.02em] md:text-3xl">{profile.name}</div>
			</div>

			<nav
				aria-label="Primary"
				class="flex flex-wrap items-center gap-3 text-sm tracking-[0.05em] text-muted-foreground"
			>
				<a href="#about" class="rounded-full px-2 py-1 hover:text-foreground">About</a>
				<a href="#cv" class="rounded-full px-2 py-1 hover:text-foreground">CV</a>
				<a href="#links" class="rounded-full px-2 py-1 hover:text-foreground">Links</a>
				<a href="#contact" class="rounded-full px-2 py-1 hover:text-foreground">Contact</a>
			</nav>
		</div>
	</header>

	<main>
		<section class="section-shell overflow-hidden pt-12 md:pt-20">
			<div class="relative container-editorial">
				<div
					class="absolute inset-x-auto top-0 right-0 hidden h-72 w-72 rounded-full bg-[color:var(--surface-glow)] blur-3xl md:block"
				></div>

				<div class="mx-auto max-w-5xl text-center">
					<SectionLabel label="Engineering Leadership" />
					<h1
						class="mx-auto max-w-4xl text-[3rem] leading-[1.02] tracking-[-0.03em] md:text-[4.5rem]"
					>
						{profile.name}.
						<span class="text-accent"> {profile.title}.</span>
					</h1>
					<p class="mx-auto mt-8 max-w-3xl text-lg text-muted-foreground md:text-2xl">
						{profile.intro}
					</p>
					<p class="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
						{profile.subIntro}
					</p>

					<div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Button href="#cv" size="lg">Read the CV</Button>
						<Button href="#links" variant="outline" size="lg">Browse links</Button>
					</div>
				</div>

				<div class="mt-18 grid gap-6 border-y border-border py-8 md:grid-cols-3 md:gap-10">
					{#each profile.stats as stat (stat.label)}
						<StatBlock {stat} />
					{/each}
				</div>
			</div>
		</section>

		<EditorialSection
			id="about"
			label="About"
			title="An editorial view of how I lead and what I value."
			lede="I care about disciplined execution without losing warmth. The systems I build are meant to help teams think clearly, communicate early, and ship deliberately."
			contentClass="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start"
		>
			<div class="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
				<p class="text-lg text-muted-foreground md:text-xl">
					My approach to engineering management is shaped by product delivery, technical pragmatism,
					and a strong preference for written clarity. I like teams that understand why they are
					doing work, not only what they have been asked to deliver.
				</p>

				<div class="mt-10 grid gap-6 md:grid-cols-3">
					{#each profile.highlights as highlight (highlight.title)}
						<article class="border-t border-accent pt-5">
							<div class="small-caps text-accent">{highlight.meta}</div>
							<h3 class="mt-4 text-xl leading-tight">{highlight.title}</h3>
							<p class="mt-3 text-base text-muted-foreground">{highlight.description}</p>
						</article>
					{/each}
				</div>
			</div>

			<aside class="rounded-xl border border-border bg-muted/50 p-8 shadow-sm">
				<div class="small-caps text-accent">Working principles</div>
				<ul class="mt-6 space-y-5 text-base text-muted-foreground">
					{#each profile.principles as principle (principle)}
						<li class="flex gap-3">
							<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
							<span>{principle}</span>
						</li>
					{/each}
				</ul>
			</aside>
		</EditorialSection>

		<EditorialSection
			id="cv"
			label="CV Snapshot"
			title="A concise record of engineering and management work."
			lede="The homepage stays intentionally light, but the essentials are here: delivery, team leadership, and the progression from hands-on engineering to management."
			contentClass="space-y-6"
		>
			{#each profile.resume as entry (entry.role)}
				<ResumeEntry {entry} />
			{/each}
		</EditorialSection>

		<EditorialSection
			id="links"
			label="Links"
			title="The practical paths: CV, GitHub, LinkedIn, and contact."
			lede="A small set of useful destinations, presented without clutter."
			contentClass="grid gap-6 md:grid-cols-2"
		>
			{#each profile.links as link (link.label)}
				<LinkCard {link} />
			{/each}
		</EditorialSection>

		<section id="contact" class="section-shell pt-12">
			<div class="container-reading">
				<div
					class="rounded-[1.75rem] border border-border bg-card px-8 py-12 shadow-md md:px-12 md:py-16"
				>
					<SectionLabel label="Contact" />
					<div class="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
						<div>
							<h2 class="text-4xl leading-[1.1] md:text-5xl">
								A quiet place for the important links.
							</h2>
							<p class="mt-6 text-lg text-muted-foreground md:text-xl">{profile.availability}</p>
						</div>

						<div class="flex flex-col gap-4 lg:items-start lg:justify-end">
							<Button href="mailto:hello@example.com" size="lg">Start a conversation</Button>
							<Button href="#about" variant="ghost" size="lg">Back to the beginning</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	</main>

	<footer class="container-editorial py-10">
		<div
			class="flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between"
		>
			<p>Built with SvelteKit, shadcn-svelte, and a serif editorial system.</p>
			<p class="small-caps text-accent">Berlin • Engineering Management • Product Delivery</p>
		</div>
	</footer>
</div>

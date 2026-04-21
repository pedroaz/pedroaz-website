<script lang="ts">
	import EditorialSection from '$lib/components/editorial-section.svelte';
	import LinkCard from '$lib/components/link-card.svelte';
	import ResumeEntry from '$lib/components/resume-entry.svelte';
	import SectionLabel from '$lib/components/section-label.svelte';
	import StatBlock from '$lib/components/stat-block.svelte';
	import { profile } from '$lib/content/profile.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Copy, Check } from 'lucide-svelte';

	let copied = $state(false);

	async function copyToClipboard() {
		await navigator.clipboard.writeText(profile.email);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<svelte:head>
	<title>{profile.name} | {profile.title}</title>
	<meta name="description" content={profile.intro} />
</svelte:head>

<div class="paper-surface min-h-screen">
	<header class="sticky top-0 z-20 border-b border-border/80 bg-background/88 backdrop-blur-md">
		<div class="container-editorial py-4 md:py-5">
			<div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<div>
					<div class="mt-1 font-display text-2xl tracking-[-0.02em] md:text-3xl">
						{profile.name}
					</div>
				</div>

				<nav
					aria-label="Primary"
					class="flex flex-wrap items-center gap-3 text-sm tracking-[0.05em] text-muted-foreground md:justify-end"
				>
					<a href="#links" class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>Links</a
					>
					<a
						href="#experience"
						class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground">Experience</a
					>
					<a href="#opinions" class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>Opinions</a
					>
					<a href="#contact" class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>Contact</a
					>
					<Button href="/pedro-azevedo-cv.pdf" target="_blank" rel="noopener" size="sm">CV</Button>
				</nav>
			</div>
		</div>
	</header>

	<main>
		<section class="section-shell overflow-hidden pt-12 md:pt-16">
			<div class="relative container-editorial">
				<div
					class="absolute inset-x-auto top-0 right-0 hidden h-80 w-80 rounded-full bg-[color:var(--surface-glow)] blur-3xl md:block"
				></div>

				<div class="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
					<div>
						<div class="small-caps text-accent">{profile.title} · {profile.location}</div>
						<h1 class="mt-5 max-w-4xl text-[3rem] leading-[1.02] tracking-[-0.03em] md:text-[5rem]">
							{profile.name}.
						</h1>
						<p
							class="mt-7 max-w-3xl text-xl text-foreground/88 md:text-[1.65rem] md:leading-[1.45]"
						>
							{profile.intro}
						</p>
						<p class="mt-5 max-w-3xl text-base text-muted-foreground md:text-lg">
							{profile.subIntro}
						</p>

						<div class="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap">
							<Button href="/pedro-azevedo-cv.pdf" size="lg" target="_blank" rel="noopener"
								>CV</Button
							>
							<Button
								href="https://www.linkedin.com/in/pedro-azevedo-627ab8b2/"
								variant="outline"
								size="lg"
							>
								LinkedIn
							</Button>
							<Button href="https://github.com/pedroaz" variant="outline" size="lg">GitHub</Button>
						</div>

						<div class="mt-10 grid gap-4 text-sm text-muted-foreground sm:grid-cols-2">
							<div>
								<div class="small-caps text-accent">Email</div>
								<div class="mt-2 flex items-center gap-2">
									<span class="text-base text-foreground">{profile.email}</span>
									<Button
										variant="ghost"
										size="icon"
										aria-label="Copy email"
										onclick={copyToClipboard}
									>
										{#if copied}
											<Check class="text-green-500" />
										{:else}
											<Copy />
										{/if}
									</Button>
								</div>
							</div>
						</div>
					</div>

					<aside class="rounded-[1.5rem] border border-border bg-card/90 p-6 shadow-sm md:p-8">
						<div class="small-caps text-accent">This site</div>
						<h2 class="mt-4 text-3xl leading-tight md:text-[2.4rem]">
							Main links first. Opinions anchored for later.
						</h2>
						<p class="mt-5 text-base text-muted-foreground">
							The homepage is intentionally compact: your core links, a concise experience snapshot,
							and a stable place for future writing about software development and AI usage.
						</p>

						<div class="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
							<div class="flex items-start justify-between gap-4">
								<span>Focus</span>
								<span class="text-right text-foreground"
									>Engineering leadership with technical depth</span
								>
							</div>
							<div class="flex items-start justify-between gap-4">
								<span>Based in</span>
								<span class="text-right text-foreground">Berlin, Germany</span>
							</div>
							<div class="flex items-start justify-between gap-4">
								<span>Writing themes</span>
								<span class="text-right text-foreground">Software development and AI usage</span>
							</div>
						</div>
					</aside>
				</div>

				<div class="mt-16 grid gap-6 border-y border-border py-8 md:grid-cols-3 md:gap-10">
					{#each profile.stats as stat (stat.label)}
						<StatBlock {stat} />
					{/each}
				</div>
			</div>
		</section>

		<EditorialSection
			id="links"
			label="Main Links"
			title="The first thing here should be useful."
			lede="These are the primary destinations: CV, LinkedIn, GitHub, and a direct way to reach me."
			contentClass="grid gap-6 md:grid-cols-2"
		>
			{#each profile.links as link (link.label)}
				<LinkCard {link} />
			{/each}
		</EditorialSection>

		<EditorialSection
			id="about"
			label="Profile"
			title="Engineering management backed by hands-on technical work."
			lede="The CV points to a path from implementation and architecture into engineering leadership, with a strong preference for pragmatic systems and clear communication."
			contentClass="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start"
		>
			<div class="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
				<p class="text-lg text-muted-foreground md:text-xl">
					I work best where engineering leadership needs to bridge business requirements, delivery
					reality, and technical depth. The throughline in my experience is not a specific stack,
					but the ability to make complex work clearer for teams and stakeholders.
				</p>

				<div class="mt-10 grid gap-6 md:grid-cols-3">
					{#each profile.focusAreas as highlight (highlight.title)}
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
			id="experience"
			label="Experience"
			title="A concise snapshot of the recent path."
			lede="This is not the full CV. It is the shortest version of the work history that explains the current profile."
			contentClass="space-y-6"
		>
			{#each profile.resume as entry (entry.period + entry.role)}
				<ResumeEntry {entry} />
			{/each}
		</EditorialSection>

		<EditorialSection
			id="skills"
			label="Skills"
			title="Broad range, but organized around delivery."
			lede="The stack changes. The value is usually in connecting systems, people, and decisions well enough to ship reliably."
			contentClass="grid gap-6 md:grid-cols-2"
		>
			{#each profile.skillGroups as group (group.title)}
				<article class="rounded-xl border border-border bg-card p-7 shadow-sm">
					<div class="small-caps text-accent">{group.title}</div>
					<ul class="mt-5 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li
								class="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-sm text-foreground/85"
							>
								{item}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</EditorialSection>

		<EditorialSection
			id="opinions"
			label="Opinions"
			title="Anchors for the writing that will matter later."
			lede="You said the site should eventually hold your opinions on software development and AI usage. This section gives those ideas a clear home now, without pretending the essays already exist."
			contentClass="grid gap-6 md:grid-cols-2"
		>
			{#each profile.writingTopics as topic (topic.anchor)}
				<article id={topic.anchor} class="rounded-xl border border-border bg-card p-8 shadow-sm">
					<div class="small-caps text-accent">Future writing</div>
					<h3 class="mt-4 text-2xl leading-tight">{topic.title}</h3>
					<p class="mt-4 text-base text-muted-foreground">{topic.description}</p>
					<a href="#contact" class="mt-6 inline-flex text-sm tracking-[0.06em] text-accent">
						Discuss this direction
					</a>
				</article>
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
								A simple ending point for the important conversations.
							</h2>
							<p class="mt-6 text-lg text-muted-foreground md:text-xl">
								{profile.availability}
							</p>
						</div>

						<div class="flex flex-col gap-4 lg:items-start lg:justify-end">
							<Button href={`mailto:${profile.email}`} size="lg">Email me</Button>
							<Button href="#links" variant="ghost" size="lg">Back to links</Button>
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
			<p>Built with SvelteKit as a compact home for links, experience, and future writing.</p>
			<p class="small-caps text-accent">Berlin • Engineering Management • Distributed Systems</p>
		</div>
	</footer>
</div>

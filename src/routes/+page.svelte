<script lang="ts">
	import EditorialSection from '$lib/components/editorial-section.svelte';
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
	<header
		id="top"
		class="sticky top-0 z-20 border-b border-border/80 bg-background/88 backdrop-blur-md"
	>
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
					<a href="#stack" class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>My Tech Stack</a
					>
					<a
						href="#software-development"
						class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>Software Development</a
					>
					<a href="#ai-usage" class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>AI Usage</a
					>
					<a href="#tools" class="rounded-full px-3 py-1.5 hover:bg-muted hover:text-foreground"
						>Tools</a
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
						<div class="small-caps text-accent">This website</div>
						<h2 class="mt-4 text-3xl leading-tight md:text-[2.4rem]">Is about me</h2>
						<p class="mt-5 text-base text-muted-foreground">
							Just an overview of who I am, how I like to work and what I value when it comes to
							software development.
						</p>

						<div class="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
							<div class="flex items-start justify-between gap-4">
								<span>Role</span>
								<span class="text-right text-foreground">Engineering Manager</span>
							</div>
							<div class="flex items-start justify-between gap-4">
								<span>Strong in</span>
								<span class="text-right text-foreground"
									>Leading teams and technical excellence</span
								>
							</div>
							<div class="flex items-start justify-between gap-4">
								<span>Enjoys</span>
								<span class="text-right text-foreground"
									>Consulting roles and creating strong development culture</span
								>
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
			id="stack"
			label="My Tech Stack"
			title="Technologies I work with daily."
			lede="A practical overview of the tools and platforms I use to design, build, and deliver software systems."
			contentClass="space-y-10"
		>
			{#each profile.skillGroups as group (group.title)}
				<article>
					<div class="small-caps text-accent">{group.title}</div>
					<p class="mt-3 text-base text-muted-foreground">{group.description}</p>
					<ul class="mt-5 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li
								class="rounded-full border border-border bg-muted/60 px-4 py-2 text-sm text-foreground/85"
							>
								{item}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</EditorialSection>

		<EditorialSection
			id="software-development"
			label="Software Development"
			title="Engineering management backed by hands-on technical work."
			lede="Software gets built by people, for people. The tools that we use and the processes keep changing, but the fundamentals are always there. My leadership style focuses on creating ownership within the delivery teams and providing them with the right setup to do their best work. Whether by providing technical foundations, removing blockers, or navigating complex business logic."
			contentClass="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start"
		>
			<div class="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
				<p class="text-lg text-muted-foreground md:text-xl">
					I work best in environments where the team has autonomy to make decisions and my voice can
					be one of many in the room. Providing strong business insights and bridging the gap between
					tech, business and customers is something I excel at.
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
			id="ai-usage"
			label="AI Usage"
			title="AI in software development, my opinions:"
			lede="Being one of the main topics, I could not skip sharing my thoughts."
			contentClass=""
		>
			<div class="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
				<p class="text-lg text-muted-foreground md:text-xl">
					{profile.aiIntro}
				</p>

				<div class="mt-10 grid gap-6 md:grid-cols-3">
					{#each profile.aiTopics as topic (topic.title)}
						<article class="border-t border-accent pt-5">
							<div class="small-caps text-accent">{topic.meta}</div>
							<h3 class="mt-4 text-xl leading-tight">{topic.title}</h3>
							<p class="mt-3 text-base text-muted-foreground">{topic.description}</p>
						</article>
					{/each}
				</div>
			</div>
		</EditorialSection>

		<EditorialSection
			id="tools"
			label="Tools"
			title="The stack behind the stack."
			lede="The tools and environment I use daily to design, develop, and deliver software."
			contentClass="space-y-10"
		>
			{#each profile.toolGroups as group (group.category)}
				<article>
					<div class="small-caps text-accent">{group.category}</div>
					<ul class="mt-5 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li
								class="rounded-full border border-border bg-muted/60 px-4 py-2 text-sm text-foreground/85"
							>
								{item}
							</li>
						{/each}
					</ul>
					{#if group.insight}
						<p class="mt-4 text-base text-muted-foreground">{group.insight}</p>
					{/if}
				</article>
			{/each}
		</EditorialSection>

		<div class="container-editorial py-12">
			<div class="flex justify-center">
				<Button onclick={() => window.scrollTo(0, 0)} variant="ghost" size="sm">Back to top</Button>
			</div>
		</div>
	</main>
</div>

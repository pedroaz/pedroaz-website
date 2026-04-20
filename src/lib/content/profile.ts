export type ProfileLink = {
	label: string;
	href: string;
	description: string;
	external?: boolean;
};

export type Stat = {
	value: string;
	label: string;
	detail: string;
};

export type Highlight = {
	title: string;
	description: string;
	meta: string;
};

export type ResumeEntry = {
	period: string;
	role: string;
	company: string;
	summary: string;
	highlights: string[];
};

export const profile = {
	name: 'Pedro Azevedo',
	title: 'Engineering manager in Berlin',
	intro:
		'I build calm, high-trust engineering organizations that ship with clarity. My work sits at the intersection of delivery, team design, and product thinking.',
	subIntro:
		'This site is a compact record of how I lead, what I have built with teams, and where to find the work that lives beyond a resume.',
	location: 'Berlin, Germany',
	availability:
		'Open to thoughtful conversations about engineering leadership, product-minded teams, and scaling healthy execution.',
	links: [
		{
			label: 'CV',
			href: '#cv',
			description: 'A structured view of experience, scope, and delivery highlights.'
		},
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/',
			description: 'Professional profile, network, and current context.',
			external: true
		},
		{
			label: 'GitHub',
			href: 'https://github.com/',
			description: 'Code, experiments, and the technical side of the story.',
			external: true
		},
		{
			label: 'Email',
			href: 'mailto:hello@example.com',
			description: 'The most direct way to reach me for a conversation.',
			external: true
		}
	] satisfies ProfileLink[],
	stats: [
		{
			value: '10+',
			label: 'Years in software',
			detail: 'From engineering execution to people and delivery leadership.'
		},
		{
			value: 'Berlin',
			label: 'Home base',
			detail: 'Working across distributed teams with strong written communication.'
		},
		{
			value: '3',
			label: 'Leadership themes',
			detail: 'Clarity, trust, and sustainable execution.'
		}
	] satisfies Stat[],
	highlights: [
		{
			title: 'Delivery with calm systems',
			description:
				'I prefer repeatable operating models over heroics: clear priorities, explicit ownership, and sensible technical tradeoffs.',
			meta: 'Execution'
		},
		{
			title: 'Engineering management with product empathy',
			description:
				'I work closely with product and design to turn ambiguity into sequences teams can actually deliver without burning out.',
			meta: 'Cross-functional leadership'
		},
		{
			title: 'Teams that write, learn, and improve',
			description:
				'I care about decision quality, documentation, and feedback loops that make good engineering culture durable.',
			meta: 'Org design'
		}
	] satisfies Highlight[],
	principles: [
		'Give teams context before pressure.',
		'Prefer operational clarity over process theater.',
		'Keep quality visible in planning, not only in retrospectives.'
	],
	resume: [
		{
			period: 'Recent years',
			role: 'Engineering Manager',
			company: 'Product and platform organizations',
			summary:
				'Led engineers through roadmap delivery, team growth, and better operating discipline across product-facing work.',
			highlights: [
				'Supported planning and execution across multiple streams of work.',
				'Improved team communication, prioritization, and engineering health.',
				'Balanced immediate delivery needs with longer-term technical quality.'
			]
		},
		{
			period: 'Before management',
			role: 'Software Engineer',
			company: 'Web and product teams',
			summary:
				'Built product features directly, worked across the stack, and developed a strong instinct for pragmatic delivery.',
			highlights: [
				'Shipped product work in close collaboration with design and product partners.',
				'Contributed to frontend architecture and maintainable developer workflows.',
				'Carried technical context upward into planning and prioritization.'
			]
		}
	] satisfies ResumeEntry[]
};

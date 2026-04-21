export type Stat = {
	value: string;
	label: string;
	detail: string;
};

export type FocusArea = {
	title: string;
	description: string;
	meta: string;
};

export type SkillGroup = {
	title: string;
	description: string;
	items: string[];
};

export type ResumeEntry = {
	period: string;
	role: string;
	company: string;
	summary: string;
	highlights: string[];
};

export type WritingTopic = {
	title: string;
	description: string;
	anchor: string;
};

export type ToolGroup = {
	category: string;
	items: string[];
	insight?: string;
};

export const profile = {
	name: 'Pedro Azevedo',
	title: 'Engineering Manager',
	intro:
		'Engineering manager with a strong technical foundation in distributed systems and cloud-native architecture.',
	subIntro:
		'I scale teams, connect business context to technical execution, and prefer clear systems over noisy process. This site is intentionally simple: key links first, a concise record of experience, and the opinions I am shaping around software development and AI usage.',
	location: 'Berlin, Germany',
	email: 'pedro.azvm@gmail.com',
	availability:
		'Open to thoughtful conversations about engineering leadership, distributed systems, product delivery, and how teams can use AI without losing judgment.',
	stats: [
		{
			value: '10+',
			label: 'Years in software',
			detail: 'From implementation and architecture to engineering management.'
		},
		{
			value: '70/30',
			label: 'Is my ideal role split',
			detail:
				'Being able to focus on project delivery with a hands-on approach, while still being able to grow the team.'
		},
		{
			value: 'Lead Projects',
			label: 'Enterprise-level applications',
			detail: 'From greenfield projects to legacy modernization at global scale.'
		}
	] satisfies Stat[],
	focusAreas: [
		{
			title: 'Technical depth that supports management',
			description:
				'I come from hands-on work in distributed systems, cloud-native architecture, ERP modernization, and high-traffic applications. That helps me stay credible in technical decisions without managing through heroics.',
			meta: 'Architecture'
		},
		{
			title: 'Leadership centered on predictable delivery',
			description:
				'I like operating models that make priorities explicit, reduce cross-functional ambiguity, and let teams ship high-impact work with less friction.',
			meta: 'Execution'
		},
		{
			title: 'People development as a force multiplier',
			description:
				'I care about onboarding, mentorship, internal development programs, and communication habits that help good engineers grow into durable teams.',
			meta: 'Team design'
		}
	] satisfies FocusArea[],
	principles: [
		'Give engineers context before asking for speed.',
		'Prefer explicit tradeoffs over vague ambition.',
		'Use process to reduce friction, not to perform control.',
		'Adopt AI where it improves leverage, but keep ownership with humans.'
	],
	skillGroups: [
		{
			title: 'Back-end',
			description:
				'Building reliable services and distributed systems that handle high throughput and complex business logic.',
			items: ['C#', 'NodeJS', 'Python', 'C++', 'Java', 'Microservices', 'DDD']
		},
		{
			title: 'Front-end',
			description:
				'Creating responsive, accessible interfaces that bridge user needs with back-end capabilities.',
			items: ['NextJS', 'Angular', 'SvelteKit', 'React', 'TypeScript']
		},
		{
			title: 'Infrastructure',
			description:
				'Designing and automating cloud-native environments that scale with product demands.',
			items: ['Azure', 'AWS', 'Docker', 'Terraform', 'Ansible', 'GitHub Actions', 'CI/CD']
		}
	] satisfies SkillGroup[],
	resume: [
		{
			period: 'Jan 2025 - Present',
			role: 'Engineering Manager',
			company: 'Berlin Bytes',
			summary:
				'Scaling multidisciplinary teams while leading greenfield integrations and coordinating business and technical stakeholders around predictable delivery.',
			highlights: [
				'Structured hiring and onboarding processes to support team growth.',
				'Led end-to-end delivery of greenfield integration projects for a global web platform.',
				'Championed internal development programs to improve retention and capability.'
			]
		},
		{
			period: 'Jun 2023 - Jan 2025',
			role: 'Senior Software Engineer',
			company: 'Berlin Bytes',
			summary:
				'Built high-throughput distributed systems with C# and Azure while modernizing legacy ERP applications and supporting engineering quality through mentorship and reviews.',
			highlights: [
				'Developed distributed systems for demanding product environments.',
				'Improved performance and maintainability in legacy systems.',
				'Provided technical mentorship and code reviews across the codebase.'
			]
		},
		{
			period: 'Apr 2019 - Jun 2023',
			role: 'Delivery Architect / Software Developer',
			company: 'Capgemini (RDI Software)',
			summary:
				'Worked across backend, frontend, and infrastructure concerns in a microservices and DDD environment, later guiding architecture discussions and introducing a subject matter expert model.',
			highlights: [
				'Guided architectural discussions across backend, frontend, and infrastructure teams.',
				'Created an SME framework to decentralize knowledge and empower developers.',
				'Built tooling that automated repetitive internal tasks and saved engineering hours.'
			]
		}
	] satisfies ResumeEntry[],
	writingTopics: [
		{
			title: 'How I think software teams should work',
			description:
				'Notes on engineering management, technical decision-making, delivery systems, and building trust without adding unnecessary process.',
			anchor: 'software-development'
		},
		{
			title: 'How I think teams should use AI',
			description:
				'An opinionated space for how AI can improve leverage in software organizations while preserving technical judgment, accountability, and product quality.',
			anchor: 'ai-usage'
		}
	],
	aiTopics: [
		{
			title: 'How I think teams should use AI',
			description:
				'An opinionated space for how AI can improve leverage in software organizations while preserving technical judgment, accountability, and product quality.',
			anchor: 'ai-usage'
		}
	] satisfies WritingTopic[],
	toolGroups: [
		{
			category: 'Editors',
			items: ['VS Code', 'Neovim', 'Zed'],
			insight: 'Edit this to explain why you prefer these editors.'
		},
		{
			category: 'AI Tools',
			items: ['OpenCode', 'Cursor', 'Copilot'],
			insight: 'Edit this to explain your AI tool choices and workflow.'
		},
		{
			category: 'Workflow',
			items: ['Git', 'Terminal', 'tmux'],
			insight: 'Edit this to explain your development workflow and tools.'
		}
	] satisfies ToolGroup[]
};

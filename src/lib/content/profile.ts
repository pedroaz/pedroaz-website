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
				'Being able to focus on project delivery and use project context to grow the team.'
		},
		{
			value: 'Lead Projects',
			label: 'Enterprise-level applications',
			detail: 'From greenfield projects to legacy modernization at global scale.'
		}
	] satisfies Stat[],
	focusAreas: [
		{
			title: 'If the team understands the product, they can make good technical decisions',
			description:
				'It does not matter the domain, creating a strong connection between the delivery team and the product is what allows them to make good technical decisions and have ownership of the work.',
			meta: 'Ownership and Product Mindset'
		},
		{
			title: 'Spending time creating strong foundations is cheaper than firefighting',
			description:
				'Having processes in place for testing, security, observability, automations and clear architecture is what allows teams to move fast without losing quality or sleep.',
			meta: 'Technical Excellence'
		},
		{
			title: 'A good development team should always be striving to get better at how they work',
			description:
				'Creating an environment where the tech team in a company is pushed to improve themselves is essencial for a Tech company.',
			meta: 'Growth'
		}
	] satisfies FocusArea[],
	principles: [
		'Ownership of developed product.',
		'Automations and Guardrails save time in the long run.',
		'Design systems that are adaptable to business needs.',
		'Constant growth.'
	],
	skillGroups: [
		{
			title: 'Back-end',
			description:
				'Building backend is one of the areas I enjoy the most. Defining clear ubiquitous language and bounded contexts and developing sense of ownership from the delivery team are essencial to me. Developing a strong structure for the system to be easily adaptable to change and growth is something I prioritize from the start.',
			items: ['C#', 'NodeJS', 'Python', 'C++', 'Java', 'Microservices', 'DDD']
		},
		{
			title: 'Front-end',
			description:
				"When it comes to frontend, my priorities go beyond 'creating a responsive layout'. Creating strong project structure and processes and tests using tools like Playwright and Maestro are often essential to ensure maintainability and scalability.",
			items: ['NextJS', 'Angular', 'SvelteKit', 'React Native', 'Playwright', 'Maestro']
		},
		{
			title: 'Infrastructure',
			description:
				'In an age of rapid development due to AI, creating a structure where code can be easily and safely deployed to production is more important than ever. Providing the application security guardrails and having strong observability are essencial skills.',
			items: ['Azure', 'AWS', 'Docker', 'Terraform', 'Ansible', 'GitHub Actions', 'CI/CD']
		}
	] satisfies SkillGroup[],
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

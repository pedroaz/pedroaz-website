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

export type DiscussionPoint = {
	title: string;
	description: string;
	meta: string;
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
				'Creating an environment where the tech team in a company is pushed to improve themselves is essential for a Tech company.',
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
				'Building the back-end is one of the areas I enjoy the most. Defining a clear ubiquitous language and bounded contexts and developing a sense of ownership from the delivery team are essential to me. Developing a strong structure for the system to be easily adaptable to change and growth is something I prioritize from the start.',
			items: ['C#', 'NodeJS', 'Python', 'C++', 'Java', 'Microservices', 'DDD']
		},
		{
			title: 'Front-end',
			description:
				"When it comes to frontend, my priorities go beyond 'creating a responsive layout'. Creating a strong project structure, processes and tests using tools like Playwright and Maestro are often essential to ensure maintainability and scalability.",
			items: ['NextJS', 'Angular', 'SvelteKit', 'React Native', 'Playwright', 'Maestro']
		},
		{
			title: 'Infrastructure',
			description:
				'In an age of rapid development due to AI, creating a structure where code can be easily and safely deployed to production is more important than ever. Providing application security guardrails and having strong observability are essential skills.',
			items: ['Azure', 'AWS', 'Docker', 'Terraform', 'Ansible', 'GitHub Actions', 'CI/CD']
		}
	] satisfies SkillGroup[],
	aiIntro:
		'Agent workflows can outpace non-assisted workflows. It is our responsibility to find ways to direct this high velocity towards actually good software being delivered, matching the product goals.',
	aiTopics: [
		{
			title: 'Security, code quality, testing, automations, observability and documentation',
			description:
				'Having these items in place is essential if the code output is higher.',
			meta: 'Strong Software Development Foundations'
		},
		{
			title: 'Providing the correct context for the AI to make good decisions',
			description:
				'The AI can be a great assistant, but it needs the correct context to make good decisions. Providing the right information about the product, the users, and the business goals is essential to get good output.',
			meta: 'Business Context is Key'
		},
		{
			title: 'Understanding of Agentic Workflows and Guardrails',
			description:
				'Utilizing the correct models, tools, agent and sub-agent architectures, and hosting. These are fundamental items to use AI in a responsible manner.',
			meta: 'AI governance'
		}
	] satisfies DiscussionPoint[],
	toolGroups: [
		{
			category: 'Code Output',
			items: ['OpenCode', 'VS Code', 'AI Transcription Tool'],
			insight: 'These tools provide me a rapid development loop, allowing me to switch between projects and context with ease.'
		},
		{
			category: 'Agentic Development',
			items: ['Agents / Sub-Agents', 'Skills / Commands', 'Auto Evolving Skills', 'Sandbox Environments'],
			insight: 'Creating a structured harness for the agents to operate saves time and allows for more async development.'
		},
		{
			category: 'Models',
			items: ['GPT-4', 'MiniMax 2.7', 'Claude Ops'],
			insight: 'Being able to use a different range of models for specialized situations is essential to get good output and optimize costs.'
		},
		{
			category: 'MCPs',
			items: ['Playwright', 'Atlassian', 'Figma', 'Azure'],
			insight: 'Having a strong MCP setup can sometimes be beneficial to explore scenarios faster.'
		},
	] satisfies ToolGroup[]
};

import {
	SiPython,
	SiFastapi,
	SiNextdotjs,
	SiReact,
	SiDocker,
	SiGooglecloud,
	SiPowerbi,
	SiPostgresql,
} from 'react-icons/si';

const techStack = [
	{
		id: 1,
		name: 'Python',
		icon: <SiPython className="text-4xl text-blue-500" />,
	},
	{
		id: 2,
		name: 'FastAPI',
		icon: <SiFastapi className="text-4xl text-teal-500" />,
	},
	{
		id: 3,
		name: 'Next.js',
		icon: (
			<SiNextdotjs className="text-4xl text-primary-dark dark:text-primary-light" />
		),
	},
	{
		id: 4,
		name: 'React',
		icon: <SiReact className="text-4xl text-cyan-400" />,
	},
	{
		id: 5,
		name: 'Docker',
		icon: <SiDocker className="text-4xl text-blue-600" />,
	},
	{
		id: 6,
		name: 'Google Cloud & Gemini',
		icon: <SiGooglecloud className="text-4xl text-indigo-500" />,
	},
	{
		id: 7,
		name: 'Power BI',
		icon: <SiPowerbi className="text-4xl text-yellow-500" />,
	},
	{
		id: 8,
		name: 'PostgreSQL',
		icon: <SiPostgresql className="text-4xl text-sky-600" />,
	},
];

function AboutClients() {
	return (
		<div className="mt-10 sm:mt-20">
			<p className="font-general-medium text-2xl sm:text-3xl text-center text-primary-dark dark:text-primary-light">
				Core Tech Stack & Cloud Ecosystem
			</p>
			<div className="grid grid-cols-2 sm:grid-cols-4 mt-10 sm:mt-14 gap-4">
				{techStack.map((tech) => (
					<div
						key={tech.id}
						className="flex flex-col items-center justify-center py-6 px-4 border bg-secondary-light border-ternary-light dark:border-ternary-dark dark:bg-ternary-dark shadow-sm rounded-lg hover:shadow-md transition duration-300"
					>
						{tech.icon}
						<span className="font-general-medium text-md text-ternary-dark dark:text-ternary-light mt-3">
							{tech.name}
						</span>
					</div>
				))}
			</div>
		</div>
	);
}

export default AboutClients;
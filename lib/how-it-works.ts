export type HowItWorksStep = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  code: string;
  details: string[];
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    slug: "define",
    number: "01",
    title: "Define",
    subtitle: "your agent",
    description:
      "Describe what your agent should do. Set its capabilities, constraints, and goals in natural language or code.",
    code: `const researcher = new Agent({
  role: 'Research Analyst',
  capabilities: ['web', 'docs', 'api'],
  memory: true,
  autonomy: 'full'
})`,
    details: [
      "Aniq maqsad va vazifalarni belgilang.",
      "Qanday ko'nikmalar kerakligini tanlang.",
      "Cheklovlar va xavfsizlik qoidalarini qo'shing.",
    ],
  },
  {
    slug: "assign",
    number: "02",
    title: "Assign",
    subtitle: "the task",
    description:
      "Give your agent a mission. It breaks down complex tasks into steps and executes them autonomously.",
    code: `await researcher.execute({
  task: 'Analyze competitor pricing',
  sources: ['public-data', 'news'],
  output: 'structured-report',
  deadline: '2h'
})`,
    details: [
      "Agentga aniq topshiriq bering.",
      "Murakkab ishlar avtomatik bosqichlarga bo'linadi.",
      "Natija va muddatni oldindan belgilang.",
    ],
  },
  {
    slug: "monitor",
    number: "03",
    title: "Monitor",
    subtitle: "& scale",
    description:
      "Track progress in real-time. Spin up more agents as needed. Pay only for compute used.",
    code: `optimus.dashboard({
  agents: [researcher],
  metrics: ['tasks', 'latency', 'cost'],
  alerts: true
})
// 847 tasks completed today`,
    details: [
      "Jarayonni real vaqt rejimida kuzating.",
      "Kerak bo'lsa qo'shimcha agentlar qo'shing.",
      "Faqat ishlatilgan resurslar uchun to'lang.",
    ],
  },
];

export function getHowItWorksStep(slug: string) {
  return howItWorksSteps.find((step) => step.slug === slug);
}

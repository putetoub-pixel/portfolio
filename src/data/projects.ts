export interface Project {
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  role: string;
  date: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    title: '金融科技 App 重设计',
    slug: 'fintech-redesign',
    description: '为一款金融科技应用进行全面的 UI/UX 重设计，提升用户体验和转化率。',
    longDescription: `这个项目是为一家领先的金融科技公司进行的应用重设计。原有的应用界面复杂且难以导航，导致用户留存率较低。

我的工作涵盖了从用户研究到最终设计的完整流程。首先，我进行了深入的用户访谈和竞品分析，识别出关键的痛点。然后，我重新设计了信息架构，简化了核心流程。

在设计阶段，我采用了极简主义的设计语言，使用清晰的视觉层级和直观的交互模式。新的设计不仅提升了美观度，更重要的是显著改善了用户的使用体验。

最终，新设计帮助客户将用户留存率提升了 35%，任务完成率提升了 28%。`,
    image: '/images/projects/fintech-cover.jpg',
    tags: ['UI 设计', 'UX 设计', '移动端', '金融科技'],
    role: '主设计师',
    date: '2025 年 3 月',
    tools: ['Figma', 'Principle', 'Maze'],
  },
  {
    title: '设计系统构建',
    slug: 'design-system',
    description: '从零开始构建一套企业级设计系统，统一多个产品线的视觉语言。',
    longDescription: `受一家大型科技公司的委托，我负责从零开始构建一套完整的设计系统。该公司拥有多条产品线，但各产品之间的设计语言极不统一，导致开发效率低下且用户体验不一致。

我首先对现有产品进行了全面的审计，梳理出所有使用的设计模式和组件。然后，我建立了一套统一的设计原则和视觉语言，包括颜色系统、排版规范、间距系统等。

核心组件库包含了超过 80 个基础组件和 30 个复合组件，每个组件都配有详细的使用文档和交互规范。同时，我还创建了完整的 Figma 组件库，确保设计师和开发者之间的高效协作。

这套设计系统上线后，设计到开发的交付时间缩短了 40%，产品间的一致性评分从 3.2 提升到了 4.6（满分 5 分）。`,
    image: '/images/projects/design-system-cover.jpg',
    tags: ['设计系统', '组件库', 'Figma', '文档'],
    role: '设计系统负责人',
    date: '2025 年 1 月',
    tools: ['Figma', 'Storybook', 'Notion'],
  },
  {
    title: '电商平台用户体验优化',
    slug: 'ecommerce-ux',
    description: '优化电商平台的购物流程，通过数据驱动的设计决策提升转化率。',
    longDescription: `这是一个专注于数据驱动设计的项目。客户是一家知名的电商平台，虽然流量充足，但购物车放弃率高达 72%。

我通过分析用户行为数据，结合 A/B 测试和热力图分析，精准定位了用户在购物流程中的关键流失点。主要问题集中在结账流程过于复杂、支付选项不够清晰以及信任感不足。

针对这些问题，我重新设计了结账流程，将其从 5 步简化为 3 步；优化了支付页面的信息展示；并增加了社交证明元素来增强用户信任。

经过三轮迭代优化，购物车放弃率从 72% 降低到了 48%，整体转化率提升了 23%。这个项目充分展示了数据驱动设计方法的价值。`,
    image: '/images/projects/ecommerce-cover.jpg',
    tags: ['UX 设计', '电商', '数据驱动', 'A/B 测试'],
    role: 'UX 设计师',
    date: '2024 年 11 月',
    tools: ['Figma', 'Hotjar', 'Google Analytics'],
  },
  {
    title: '健康管理 App',
    slug: 'health-app',
    description: '设计一款面向年轻用户的健康管理应用，融合社交元素与游戏化机制。',
    longDescription: `这是一款面向 18-35 岁年轻用户的健康管理应用。客户希望打造一款不同于传统健康应用的产品，通过社交互动和游戏化机制来激励用户养成健康习惯。

在项目初期，我进行了大量的用户调研，包括问卷调查、深度访谈和日记研究。研究发现，年轻用户对健康管理的最大障碍是缺乏动力和持续性。

基于这些洞察，我设计了一套完整的游戏化系统，包括成就徽章、连续打卡奖励和好友挑战等功能。视觉上采用了温暖活泼的配色方案和友好的插画风格，让健康管理变得轻松有趣。

应用上线后获得了用户的广泛好评，首月下载量突破 10 万，日活跃用户留存率达到 45%，远超行业平均水平。`,
    image: '/images/projects/health-app-cover.jpg',
    tags: ['移动端', '游戏化', '社交', '健康'],
    role: '产品设计师',
    date: '2024 年 8 月',
    tools: ['Figma', 'Protopie', 'Illustrator'],
  },
];

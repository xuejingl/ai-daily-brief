window.BRIEF = {
  date: "2026-12-31",
  vibe: "今天的 AI 新闻从新模型发布延伸到可审计代理、上下文压缩与机器人控制；共同主题是让能力更可用，也让评估更贴近真实任务。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时的原始来源" },
    { label: "官方发布", value: "4", detail: "模型、机器人与企业工具" },
    { label: "最新论文", value: "6", detail: "arXiv 12 月 30–31 日提交" },
    { label: "最长上下文", value: "32K", detail: "WriteAlign 的测试输入长度" }
  ],
  categories: [
    { label: "研究", value: 6 },
    { label: "产业", value: 2 },
    { label: "工具", value: 1 },
    { label: "机器人", value: 1 }
  ],
  stories: [
    { rank: 1, category: "产业", title: "Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6", summary: "Anthropic 宣布 Claude Opus 5.6 面向复杂编码、知识工作和交互式制品，Sonnet 5.6 面向日常报告、审查与修复。", impact: "两条产品线继续把模型能力按工作强度分层，开发者需要重新比较质量、速度与成本的组合。", source: "Anthropic", url: "https://www.anthropic.com/news", hot: true },
    { rank: 2, category: "机器人", title: "小米展示通用机器人基础模型", summary: "小米 Robotics 2 项目页称其通用机器人模型无需额外微调即可完成 200 多项任务，并计划开放源码和 API。", impact: "若开放计划兑现，机器人基础模型的评测将从单一技能转向跨任务迁移与真实部署。", source: "Xiaomi Robotics", url: "https://robotics.xiaomi.com/xiaomi-robotics-2.html", hot: true },
    { rank: 3, category: "工具", title: "Coforge 为 CXNova 加入 20 多个专用代理", summary: "Coforge 宣布扩展 CXNova，以专用 AI 代理支持体验设计研究、原型制作和验证，并纳入企业研究与品牌规范。", impact: "企业代理开始围绕具体流程和约束打包，而不是只提供通用聊天能力；治理与品牌一致性会成为采购指标。", source: "Coforge", url: "https://news.coforge.com/newsroom/press-release/coforge-expands-cxnova-with-hyperspecialized-ai-agents-to-accelerate-digital-experience-design" },
    { rank: 4, category: "产业", title: "Qwen-Image-3.5 支持多轮图像编辑", summary: "Qwen 发布 Qwen-Image-3.5，支持最多 10 张参考图、透明背景以及多语言文字生成和编辑。", impact: "更长的编辑链若能保持未修改区域的一致性，图像生成会更接近可交付的生产工具。", source: "Qwen", url: "https://qwen.ai/blog?id=qwen-image-3.5", hot: true },
    { rank: 5, category: "研究", title: "多代理共享答案会对齐隐藏状态", summary: "研究比较三个同模型代理的隐藏状态，发现阅读共享答案会显著降低状态差异，但“私有特征”标签并不稳定。", impact: "多代理通信的安全与可解释性不能只看显式消息，还要验证隐藏表示是否真的携带代理特异信息。", source: "arXiv", url: "https://arxiv.org/abs/2612.49102", hot: true },
    { rank: 6, category: "研究", title: "LLM 可进化出可审计的电竞策略", summary: "AI-Esport Bench 让黑盒 LLM 编写、测试并冻结白盒规则策略；论文报告 GPT-6.3 Astra 在参赛的七款游戏中均排名第一。", impact: "把模型调用移出实时执行并保留可读代码，为复杂决策提供了比端到端策略更容易审计的路径。", source: "arXiv", url: "https://arxiv.org/abs/2612.49047", hot: true },
    { rank: 7, category: "研究", title: "ReCal-Route 让 LLM 评审路由对齐 F1", summary: "ReCal-Route 用预算约束的混合整数规划直接优化用户指定的分类指标，并用后调用校准改善安全违规检测。", impact: "模型路由不必再以平均代理质量为目标，企业可以按误报、漏报和预算选择更贴近业务的策略。", source: "arXiv", url: "https://arxiv.org/abs/2612.49041" },
    { rank: 8, category: "研究", title: "WriteAlign 用模型预测压缩上下文", summary: "WriteAlign 根据注意力写入与下一词预测梯度的投影筛选上下文；在 1,500 token 预算下取得 LongBench 领先结果之一。", impact: "在 4K–32K 输入上平均将首 token 延迟降低 15%，说明上下文压缩可以同时服务质量与交互速度。", source: "arXiv", url: "https://arxiv.org/abs/2612.48986", hot: true },
    { rank: 9, category: "研究", title: "语言模型可学习确定性世界的控制", summary: "一项研究从零预训练 2.9 亿参数解码器，让它在可复演的合成世界中根据目标序列控制代理，并用强化学习提升成功率。", impact: "结果表明语言模型训练流程能迁移到无观测的开放环控制，但未见过的目标组合仍带来明显泛化缺口。", source: "arXiv", url: "https://arxiv.org/abs/2612.48956", hot: true },
    { rank: 10, category: "研究", title: "3D Gaussian Splatting 的 5G 传输取决于压缩格式", summary: "论文在 5G/B5G 用户面测试沉浸式场景传输，比较紧凑模型交付与展开序列，发现表示格式显著影响时延和中断。", impact: "沉浸式内容的规模化部署需要把模型压缩、组织方式和网络转发联合优化，而非只追求更高带宽。", source: "arXiv", url: "https://arxiv.org/abs/2612.49141" }
  ]
};

window.BRIEF = {
  date: "2026-12-09",
  vibe: "今日主线是智能体走向可验证的专业工作：记忆、办公、科研与网络优化都开始用真实任务和确定性检查把演示能力变成可靠产出。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时核验" },
    { label: "记忆评测", value: "676", detail: "recall-eval 多语种问题" },
    { label: "科研通过率", value: "24.3%", detail: "AI4Sci-Bench 最佳单次成绩" },
    { label: "交互节省", value: "40.6%", detail: "OSCP 达标所需 rollout 降幅" }
  ],
  categories: [
    { label: "研究", value: 5 },
    { label: "工具", value: 3 },
    { label: "产业", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "研究", title: "真实科研任务让智能体只拿到 24.3%", summary: "AI4Sci-Bench 汇集 100 个来自十余所高校和实验室的端到端科研分析任务，七个前沿模型最佳单次通过率仅 24.3%。", impact: "模型已能处理原始数据和运行专业软件，但从数据到正确结论的科学推理仍是主要瓶颈。", source: "arXiv", url: "https://arxiv.org/abs/2612.13502", hot: true },
    { rank: 2, category: "工具", title: "Hugging Face 发布智能体记忆评测集", summary: "recall-eval 提供 676 个英中葡问题、真实编码智能体轨迹、零依赖评分器与可复现基线。", impact: "记忆工具终于能同时比较召回率、排名和上下文开销，而不是靠主观对话体验判断。", source: "Hugging Face", url: "https://huggingface.co/blog/recall-eval", hot: true },
    { rank: 3, category: "研究", title: "预测多步状态变化提升智能体强化学习", summary: "OSCP 复用成功轨迹训练智能体预测有序状态变化，在 ALFWorld 和 WebShop 上分别达到 84.6% 与 73.9% 成功率。", impact: "它不增加环境交互、独立世界模型或推理成本，却能把有限 rollout 转化为更密集的长期监督。", source: "arXiv", url: "https://arxiv.org/abs/2612.13675", hot: true },
    { rank: 4, category: "研究", title: "化学智能体从原始谱图追到可审计发现", summary: "SpecDeck 在 593 份未公开实验测量上生成逐条关联证据的分析报告，并发现新的化学结构与反应线索。", impact: "将每个结论绑定原始信号，使开放式科研智能体的发现可复查，也更接近真实实验室流程。", source: "arXiv", url: "https://arxiv.org/abs/2612.13505", hot: true },
    { rank: 5, category: "工具", title: "OfficeRL 用 675 条规则训练办公智能体", summary: "OfficeRL 以 OOXML 可执行规则合成 Word、Excel 和 PowerPoint 任务，9B 模型在四项外部基准上超过更大的 35B 模型。", impact: "确定性文件检查把办公操作变成可规模化强化学习环境，有望提升文档智能体的精确性和可复现性。", source: "arXiv", url: "https://arxiv.org/abs/2612.13448", hot: true },
    { rank: 6, category: "研究", title: "SPECTER3 面向论文与专利检索升级", summary: "Ai2 发布四款 2.7 亿至 40 亿参数嵌入模型和 SPECTER-Bench，支持最长 3.2 万 token 的整篇论文。", impact: "更强的科学证据检索能直接改善研究智能体的文献发现、专利查新和引用依据质量。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/specter3" },
    { rank: 7, category: "研究", title: "数字孪生让网络智能体学会自我进化", summary: "研究者用可验证的无线网络数字孪生积累修复经验，微调后智能体在未见任务上的成功率从 11% 升至 69%。", impact: "把安全沙箱、独立验证和经验回灌串起来，为高风险工程智能体持续学习提供了可复制路径。", source: "arXiv", url: "https://arxiv.org/abs/2612.13520" },
    { rank: 8, category: "产业", title: "Millennium 扩大部署 ChatGPT 与 Codex", summary: "OpenAI 与投资机构 Millennium 签署多年协议，扩大 ChatGPT 和 Codex 使用并延续双方工程团队协作。", impact: "金融业采购正从零散工具试点转向模型、编码智能体与专家服务一体化的长期平台合作。", source: "OpenAI", url: "https://openai.com/index/millennium-expands-openai-access" },
    { rank: 9, category: "芯片", title: "美国 AI 芯片扩产受人才与电力夹击", summary: "英伟达供应链圆桌称美光计划投入逾 2500 亿美元并建设最多六座内存晶圆厂，但行业到 2030 年仍可能缺 6.7 万名工人。", impact: "先进封装、内存与晶圆产能能否兑现，越来越取决于电网建设周期和技能人才供给。", source: "NVIDIA", url: "https://blogs.nvidia.com/blog/reindustrializing-america-advanced-semiconductors-supply-chains/" },
    { rank: 10, category: "工具", title: "Google 与 Kaggle 推出免费 AI 评测强化课", summary: "五天 AI Evaluation Intensive 将以动手 codelab 教开发者为智能体建立系统化评测。", impact: "持续评测正从模型发布前的排行榜环节，变成产品团队上线和迭代智能体的基础工程能力。", source: "Google", url: "https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-ai-evaluation-intensive-course-january-2027/" }
  ]
};

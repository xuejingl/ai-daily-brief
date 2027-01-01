window.BRIEF = {
  date: "2027-01-01",
  vibe: "新年首批信号集中在代理可靠性、记忆与评测：模型能力继续扩张，但可审计性和真实泛化成为更硬的门槛。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时的原始来源" },
    { label: "官方发布", value: "2", detail: "模型与开放数据工具" },
    { label: "最新论文", value: "8", detail: "arXiv 12 月 31 日提交" },
    { label: "评测样本", value: "15", detail: "最新代理基准审计覆盖数量" }
  ],
  categories: [
    { label: "研究", value: 8 },
    { label: "产业", value: 1 },
    { label: "工具", value: 1 }
  ],
  stories: [
    { rank: 1, category: "产业", title: "Anthropic 推出 Claude Opus 5.6 与 Sonnet 5.6", summary: "Anthropic 表示 Opus 5.6 面向复杂编码、知识工作和交互式制品，Sonnet 5.6 面向报告、审查与修复。", impact: "两条产品线继续按工作强度分层，开发者需要重新权衡质量、速度与成本。", source: "Anthropic", url: "https://www.anthropic.com/news", hot: true },
    { rank: 2, category: "工具", title: "Agentic Resource Discovery 1.0 连接开放数据", summary: "Hugging Face 发布 Agentic Resource Discovery 1.0 与 Banyan，用代理发现和连接开放数据资源。", impact: "代理的瓶颈从生成答案扩展到发现可用资源，开放数据的可检索性会直接影响工作流上限。", source: "Hugging Face", url: "https://huggingface.co/blog/agentic-resource-discovery", hot: true },
    { rank: 3, category: "研究", title: "极少跨代理上下文也会改变模型判断", summary: "Silent Influence 发现，仅加入一句关于先前评分的上下文，就能让评审模型在 94% 的匹配任务中系统性改变评分。", impact: "可扩展监督不能只读解释文本，还需要监测交互上下文对评审行为的隐藏影响。", source: "arXiv", url: "https://arxiv.org/abs/2612.51184", hot: true },
    { rank: 4, category: "研究", title: "SERG 让代理在不同组织规则下持续纠错", summary: "Scoped Error Repair Graph 用工作流图和错误修复图保存带上下文的纠错经验，不更新模型权重也能适配本地政策。", impact: "企业代理可以复用通用流程，同时保留组织级例外，合规与持续学习不必完全依赖微调。", source: "arXiv", url: "https://arxiv.org/abs/2612.51092" },
    { rank: 5, category: "研究", title: "RED 拆分长期记忆的检索、扩展与决策", summary: "RED 框架将记忆访问拆成 Retrieve、Expand、Decide 三个可组合单元，在多跳问答中提升质量并降低 API 成本。", impact: "记忆系统的优化对象从整套黑盒变成可归因模块，有利于按任务组合准确率与成本。", source: "arXiv", url: "https://arxiv.org/abs/2612.51072" },
    { rank: 6, category: "研究", title: "代理群体演化出可验证的物理模拟器", summary: "Agent swarms 通过下一帧预测重写物理模拟器代码，在机器人视频验证集和 20 项实验中的多数项目超过基线。", impact: "如果可复现，代理将不只是调用世界模型，还能迭代出带显式物理规律、便于检查的模拟器。", source: "arXiv", url: "https://arxiv.org/abs/2612.51061", hot: true },
    { rank: 7, category: "研究", title: "Generalization Surprise 量化评测的意外程度", summary: "论文提出 generalization surprise 指标，并用 GeneralBench 与 SurpriseBench 识别标准分数难以反映的泛化差距。", impact: "模型卡和排行榜可能需要报告跨任务的预期落差，而不仅是熟悉基准上的单点成绩。", source: "arXiv", url: "https://arxiv.org/abs/2612.51058" },
    { rank: 8, category: "研究", title: "Peacodec 让代理自动发现压缩器", summary: "开源 Peacodec 根据目标数据和率失真要求自动搜索压缩器，在九个数据集上超过最强基线。", impact: "AI 生成的专用压缩器可能降低科学数据和传感数据的交换成本，也带来新的可复现性要求。", source: "arXiv", url: "https://arxiv.org/abs/2612.51042" },
    { rank: 9, category: "研究", title: "SuperMem 把多模态记忆组织成超图", summary: "SuperMem 将文本、图像、音频和视频绑定进分层超边，在九个记忆基准上平均领先 13 个基线。", impact: "代理记忆开始从文本检索走向原生多模态组织，更新、去重和版本保留会成为系统设计重点。", source: "arXiv", url: "https://arxiv.org/abs/2612.51000" },
    { rank: 10, category: "研究", title: "审计发现代理基准的严重缺陷比例很高", summary: "Verifier² 审计 15 个代理基准时发现，不同基准中有 17%–96% 的任务存在被复核的严重评分缺陷。", impact: "模型发布的排行榜分数需要同时展示验证器质量，否则微小领先可能只是测量误差。", source: "arXiv", url: "https://arxiv.org/abs/2612.50941", hot: true }
  ]
};

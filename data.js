window.BRIEF = {
  date: "2026-12-29",
  vibe: "今天的研究热点从“更大模型”转向更会自我改进、更可控的代理：证据边界、推理不确定性与部署成本同时成为性能的一部分。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时的 arXiv 原始论文" },
    { label: "代理安全", value: "0/144", detail: "AgentBounds 实验中的未授权退款执行" },
    { label: "视觉问答提升", value: "+21.2pt", detail: "PROVE 相对最佳免训练组合方法" },
    { label: "适配准确率", value: "88.76%", detail: "LexA 在扩展词汇库后的 QA 结果" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 3 },
    { label: "政策", value: 2 },
    { label: "行业", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "Reelvolve 让代码视频代理递归进化", summary: "Reelvolve 让代理通过可控实验共同改写场景代码、工具和工作流，并用 CVRSI-Bench 评估递归自我改进。", impact: "视频代理开始积累可复用的制作策略，而不是每次从零编排；论文报告整体分数最高提升 7.1%。", source: "arXiv", url: "https://arxiv.org/abs/2612.45391v1", hot: true },
    { rank: 2, category: "工具", title: "LexA 把适配容量搬到 CPU", summary: "LexA 用 CPU 常驻的词汇嵌入库配合小型 GPU 模块扩展 PEFT，在 GPU 参数固定时把合成 QA 准确率从 26.65% 提到 88.76%。", impact: "模型定制不必线性吞噬 GPU 显存，低成本硬件也能承载更大的领域适配容量。", source: "arXiv", url: "https://arxiv.org/abs/2612.45385v1", hot: true },
    { rank: 3, category: "行业", title: "自适应级联平衡自主性与质量", summary: "该方法让大小模型组成在线级联，路由器按上下文决定是否调用教师，并持续蒸馏到学生模型。", impact: "服务可以把隐私、本地自主运行与答案质量放到同一条 Pareto 曲线上优化，且不要求教师暴露 logits。", source: "arXiv", url: "https://arxiv.org/abs/2612.45373v1", hot: true },
    { rank: 4, category: "研究", title: "RISTO 改善订单簿建模校准", summary: "RISTO 用结构化分词表示订单簿，配合日内循环状态，在多个资产与预测跨度上比原始订单簿输入更具判别力且更易校准。", impact: "金融时序模型的收益不只来自更复杂的测试时训练，紧凑状态与合适表示可能更快更稳。", source: "arXiv", url: "https://arxiv.org/abs/2612.45357v1" },
    { rank: 5, category: "研究", title: "小模型学会显式中文构词语法", summary: "SWWC-BNF 用 29 个运算符显式编码汉语词内结构；Gemma 4 E4B 经 LoRA 微调后，未见词的记法准确率升至 64%–67%。", impact: "把中文形态结构变成可计算中间表示，有望提升可解释语言学习，但语义运算符选择仍不稳。", source: "arXiv", url: "https://arxiv.org/abs/2612.45349v1" },
    { rank: 6, category: "工具", title: "Constant Share 约束自我改进预算", summary: "论文证明在共享调用预算下，持续优化到最后可能不如不优化，并提出固定拿出 4% 调用做改写的停止规则。", impact: "代理优化需要显式的预算纪律；简单、可迁移的配额规则可能比依赖停滞信号更可靠。", source: "arXiv", url: "https://arxiv.org/abs/2612.45343v1" },
    { rank: 7, category: "研究", title: "PROVE 保留视觉证据的不确定性", summary: "PROVE 将视觉感知转成校准概率事实，用概率逻辑自适应收集证据，在五个组合式视觉问答基准上最高提升 21.2 个百分点。", impact: "视觉问答不必在每一步过早二值化；显式处理边界证据能把感知不确定性传递到最终答案。", source: "arXiv", url: "https://arxiv.org/abs/2612.45335v1" },
    { rank: 8, category: "政策", title: "AgentBounds 防止代理越权执行", summary: "AgentBounds 不让代理自行挑选授权证据，而是独立获取证据并结合任务约束；退款实验将未授权执行从 9/144 降到 0/144。", impact: "运行时护栏的关键不只是规则正确，还包括监控器能否看到完整且非代理挑选的授权证据。", source: "arXiv", url: "https://arxiv.org/abs/2612.45306v1", hot: true },
    { rank: 9, category: "研究", title: "Q-PAIR 用问题驱动关系证据收集", summary: "Q-PAIR 把问题当作对符号世界模型的预测目标，主动获取并整合完成推理所需的关系证据。", impact: "世界模型代理可以从被动读取上下文转向主动决定下一条最有价值的证据，减少无关检索。", source: "arXiv", url: "https://arxiv.org/abs/2612.45303v1" },
    { rank: 10, category: "政策", title: "自治代理的隐性错误带来成本", summary: "该研究分析代理在隐藏错误下扩大自主权的代价，强调错误发现、监督强度与行动范围之间的权衡。", impact: "部署代理时，节省人工确认不等于降低总成本；评估应把隐性错误的后续代价纳入自治度决策。", source: "arXiv", url: "https://arxiv.org/abs/2612.45280v1" }
  ]
};

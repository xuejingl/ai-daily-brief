window.BRIEF = {
  date: "2026-12-28",
  vibe: "今日 AI 的主线是“扩算力，也加护栏”：新一代 HBM 提前量产，模型能力继续向科研与代理推进，而密码安全、审计覆盖和记忆风险开始被显式约束。",
  metrics: [
    { label: "精选动态", value: "10", detail: "官方发布与最新一批论文原文" },
    { label: "HBM4E 速率", value: ">16Gbps", detail: "SK hynix 每引脚数据传输速度" },
    { label: "能效提升", value: ">20%", detail: "HBM4E 相比上一代 HBM4" },
    { label: "提示降本", value: "2.3–9.2×", detail: "MO-GEPA 保持精度时的推理成本优势" }
  ],
  categories: [
    { label: "研究", value: 5 },
    { label: "工具", value: 2 },
    { label: "政策", value: 2 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "芯片", title: "SK hynix 提前量产 HBM4E", summary: "SK hynix 开始量产 8 层 32GB HBM4E，单引脚速度超过 16Gbps，能效较 HBM4 提升逾 20%。", impact: "面向 AI 加速器的下一代高带宽内存从样品走向量产，有望缓解算力扩张中的带宽与功耗瓶颈。", source: "SK hynix", url: "https://news.skhynix.com/en/mass-production-hbm4e/", hot: true },
    { rank: 2, category: "政策", title: "Gemini 加上密码分析专用护栏", summary: "Google DeepMind 正为 Gemini Carbon 与 Neon 部署防护，限制模型协助削弱广泛使用的密码体系。", impact: "前沿模型治理开始把高风险数学能力纳入用途限制，同时保留防御安全、教学和形式化证明场景。", source: "Google DeepMind", url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/", hot: true },
    { rank: 3, category: "研究", title: "Ramulus 接力攻克长期研究问题", summary: "多代理系统 Ramulus 用程序维护论断树，跨会话延续研究，并给出悬而未决近四十年的平面 Delaunay 三角剖分伸展因子精确值。", impact: "代理研究从一次性解题迈向可积累、可复核的长期协作，但重大数学结论仍需独立同行验证。", source: "arXiv", url: "https://arxiv.org/abs/2612.41435", hot: true },
    { rank: 4, category: "工具", title: "MO-GEPA 同时优化提示精度与成本", summary: "MO-GEPA 用执行反馈反思并演化提示，在多数测试中优于基线，最高精度方案以低 2.3–9.2 倍成本接近单目标方法。", impact: "提示优化不必只追求分数；保留帕累托前沿可让团队按预算直接选择可部署方案。", source: "arXiv", url: "https://arxiv.org/abs/2612.41428", hot: true },
    { rank: 5, category: "工具", title: "代理记忆改为失败后的最后尝试", summary: "新方法让编码代理先无记忆解题，仅在全部失败后于干净上下文调用一条记录，并用预付预算约束最坏损失。", impact: "外部记忆可能误导代理；把它降级为受预算保护的末位重试，可在增加解题数时控制逐次伤害。", source: "arXiv", url: "https://arxiv.org/abs/2612.41406" },
    { rank: 6, category: "政策", title: "有限审计预算会漏掉整类违规", summary: "研究在 10,800 个代理决策上发现，按可疑度排序虽提高总体召回，却可能比随机抽查更少发现某类违规。", impact: "治理仪表盘不能只看平均召回；混合随机审计或稳健分配预算，才能避免系统性盲区。", source: "arXiv", url: "https://arxiv.org/abs/2612.41276" },
    { rank: 7, category: "研究", title: "HyLin 为多模态长上下文提速", summary: "HyLin 按模态路由注意力，在 64K 词元下让 7B 视觉语言模型预填充快 2.1 倍、解码快 3.6 倍并节省 3.4 倍内存。", impact: "对视觉流压缩、对文本保留精确检索，为长视频理解与生成提供了更实用的混合注意力路线。", source: "arXiv", url: "https://arxiv.org/abs/2612.41283" },
    { rank: 8, category: "研究", title: "截图让多模态逻辑推理大幅掉队", summary: "MurdokuBench 中三款模型用文本界面可解 98.1%–98.7% 的配对谜题，面对同题截图时仅为 47.3%–71.0%。", impact: "模型的逻辑能力常被视觉转录瓶颈掩盖；评测与产品都应先确认场景结构是否被忠实读取。", source: "arXiv", url: "https://arxiv.org/abs/2612.41301" },
    { rank: 9, category: "研究", title: "FINO 对准反问题敏感方向", summary: "FINO 沿 Fisher 信息主方向训练 PDE 神经算子，在雷诺数 100 的 Navier–Stokes 反演中把参数 RMSE 降低 42.8%。", impact: "科学代理的替代模型应准确保留优化所需导数，而不只是追求整体拟合误差更小。", source: "arXiv", url: "https://arxiv.org/abs/2612.41307" },
    { rank: 10, category: "研究", title: "视频定位给出可校准风险区间", summary: "ConfTG 用多次采样估计时间边界不确定性，再以保形风险控制生成带有限样本保证的事件区间。", impact: "视频模型可从流畅但无置信度的时间点，升级为能说明漏检风险、且无需额外训练的区间答案。", source: "arXiv", url: "https://arxiv.org/abs/2612.41065" }
  ]
};

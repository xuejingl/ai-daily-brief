window.BRIEF = {
  date: "2026-12-13",
  vibe: "周末 AI 动态聚焦可验证智能体与开放研究：轻量审计、证据分级和透明训练正在成为可靠落地的共同底座。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时及最新批次" },
    { label: "开放模型", value: "32B", detail: "FM-Pochi 全链路公开" },
    { label: "审阅调用", value: "少 9.5×", detail: "类型化工具计划方案" },
    { label: "数据迁移", value: "1,017 TiB", detail: "hf-s3ream 最大实测" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 3 },
    { label: "产业", value: 1 },
    { label: "政策", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "研究", title: "开放小模型学会识别“部分证据”", summary: "Partial Credit 将引文核验拆成支持、部分支持和不支持三类，7 个开放模型投票在 WiCE 测试上取得 0.749 macro-F1。", impact: "搜索与研究智能体可减少把残缺出处误判为完整证据的“虚假保证”。", source: "Hugging Face Community", url: "https://huggingface.co/blog/Rockerleo/partial-credit", hot: true },
    { rank: 2, category: "研究", title: "1,024 个数字神经元变成教学实验场", summary: "CellOS Brain Challenge 用九条赛道比较复习、奖励与规则反转策略，公开复现实验显示一次重试会因任务不同而增益或减益。", impact: "统一电路与预算让持续学习、遗忘和反馈噪声的教学策略获得可复现对照。", source: "Hugging Face Community", url: "https://huggingface.co/blog/FINAL-Bench/the-brain-teaching-challenge-how-would-you-teach-1", hot: true },
    { rank: 3, category: "研究", title: "多智能体沟通只在信息互补时更值钱", summary: "等 token 对照显示，事实转发在 HiddenBench 达 95.9%，同质信息场景中的额外辩论反而不及独立投票。", impact: "智能体团队应按信息分散程度选择通信协议，而非默认增加对话轮次。", source: "Hugging Face", url: "https://huggingface.co/blog/training-swarms-part-2", hot: true },
    { rank: 4, category: "工具", title: "类型化计划把工具调用审阅压低 9.5 倍", summary: "新架构让 4B 规划器输出带类型和风险标记的中间表示，仅在轻量验证器报警时调用 27B 审阅器。", impact: "确定性结构与选择性复核有望同时降低智能体成本、误批和危险调用。", source: "arXiv", url: "https://arxiv.org/abs/2612.17231", hot: true },
    { rank: 5, category: "工具", title: "hf-s3ream 把 PB 级 S3 数据流进 Hub", summary: "开源工具用并行 HF Jobs 直接复制数据，最大实测在不到 6 小时内迁移逾 1,000 TiB、1,170 万个文件。", impact: "超大训练资产迁移获得可估价、可恢复和可观测的标准工具。", source: "Hugging Face", url: "https://huggingface.co/blog/hf-s3ream", hot: true },
    { rank: 6, category: "研究", title: "全开放 32B 模型达到 IMO 奖牌线", summary: "FM-Pochi-32B 公开权重、数据、代码和中间检查点，经专家评审在 IMO 2026 六题中获 21/42 分，超过铜牌线。", impact: "数学推理能力的形成首次获得从训练到评分均可追溯的高水平研究样本。", source: "arXiv", url: "https://arxiv.org/abs/2612.17241", hot: true },
    { rank: 7, category: "工具", title: "局部回放修补长程智能体失败", summary: "新方法在故障起点附近插入一次局部反馈，通过离线部分回放改善多轮任务成功率并降低推理成本。", impact: "复杂智能体不必重训或整段重跑，也能针对上下文相关错误做定点修复。", source: "arXiv", url: "https://arxiv.org/abs/2612.17271" },
    { rank: 8, category: "政策", title: "权重编辑成为模型供应链新风险", summary: "Weight Space Misfolding 梳理事实替换、能力破坏和选择性遗漏，并展示针对权重的定向干扰已具可行性。", impact: "模型授权、验收、回滚与部署链审计需要覆盖权重被自动改写的威胁。", source: "arXiv", url: "https://arxiv.org/abs/2612.17230" },
    { rank: 9, category: "产业", title: "Nemotron 训练数据地图继续开放", summary: "Nemotron 3 与 3.5 的七个模型已有 72 个训练数据集公开，覆盖预训练、监督微调与强化学习环境。", impact: "开放模型竞争从权重发布推进到数据配方披露，复现与审计门槛进一步降低。", source: "NVIDIA / Hugging Face", url: "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models" },
    { rank: 10, category: "芯片", title: "新 Olmo 用 TPU 将训练算力压低约七成", summary: "Ai2 与 Google Cloud 用 3,072 颗 TPU v4 训练 726 亿参数 MoE，初测以约少 70% 算力追平或超过 Olmo 3 32B。", impact: "开放训练配方跨越 PyTorch 与 JAX/TPU 栈，凸显软硬件协同的成本优势。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/google-cloud-neurips", hot: true }
  ]
};

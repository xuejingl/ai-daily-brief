window.BRIEF = {
  date: "2026-12-12",
  vibe: "今日主线是智能体协作与可靠性从概念走向量化验证，同时开放数据、超大规模工具链和软硬件协同继续压低 AI 落地成本。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时核验" },
    { label: "协作准确率", value: "95.9%", detail: "事实转发协议在 HiddenBench" },
    { label: "单次迁移", value: "1,017 TiB", detail: "hf-s3ream 最大实测" },
    { label: "训练算力", value: "少约 70%", detail: "新 Olmo 对比 Olmo 3 32B" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 2 },
    { label: "产业", value: 1 },
    { label: "政策", value: 2 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "政策", title: "Anthropic 上调自动化 AI 研发风险判断", summary: "Anthropic 将自动化 AI 研发的灾难性风险从“低”改为“不确定”，并把最新内部模型的失配风险维持在“低”但较 8 月上升。", impact: "前沿实验室开始把能力加速、模型权重安全与训练节奏直接纳入公开风险治理。", source: "Anthropic", url: "https://www.anthropic.com/news/risk-report-updates", hot: true },
    { rank: 2, category: "研究", title: "多智能体沟通的价值取决于信息是否互补", summary: "Hugging Face 的等 token 对照显示，事实转发在 HiddenBench 达 95.9%，而同质信息场景的辩论等方案不及独立投票。", impact: "智能体团队应围绕分散信息和并行任务设计协议，而不是默认增加对话就会更强。", source: "Hugging Face", url: "https://huggingface.co/blog/training-swarms-part-2", hot: true },
    { rank: 3, category: "工具", title: "hf-s3ream 把 PB 级 S3 数据流式搬进 Hub", summary: "开源工具用并行 HF Jobs 直接复制数据，最大实测在不到 6 小时内迁移逾 1,000 TiB、1,170 万个文件。", impact: "超大训练资产迁移获得可估价、可恢复和可观测的标准工具，减少自建中转基础设施。", source: "Hugging Face", url: "https://huggingface.co/blog/hf-s3ream", hot: true },
    { rank: 4, category: "研究", title: "局部回放可修复长程智能体失败", summary: "新方法让独立智能体在故障起点附近插入一次局部反馈，以离线部分回放改善多轮任务成功率并降低推理成本。", impact: "复杂智能体不必重训或整段重跑，也能用可定位的语言控制修补上下文相关错误。", source: "arXiv", url: "https://arxiv.org/abs/2612.17271" },
    { rank: 5, category: "政策", title: "权重编辑暴露新的模型供应链风险", summary: "Weight Space Misfolding 梳理事实替换、能力破坏和选择性遗漏等威胁，并在 IWIBench 接口上展示定向干扰虽不稳定但已可实现。", impact: "模型权重一旦可被自动编辑，授权、验收、回滚与部署链审计将成为新的安全边界。", source: "arXiv", url: "https://arxiv.org/abs/2612.17230" },
    { rank: 6, category: "研究", title: "结构化速度场提升 Flow Matching", summary: "AVF 用显式加法与乘法交互替代直接速度预测，798 组训练中将多种生成分布的场误差降低 21.8%–33.6%。", impact: "可解释的结构约束有望同时改善生成模型的数值积分、图像修复和语音降噪。", source: "arXiv", url: "https://arxiv.org/abs/2612.17207" },
    { rank: 7, category: "工具", title: "多变量预测获得分层审计框架", summary: "新框架把目标影响、潜层定位与通道耦合拆开评测，潜层定位分数与干预效应相关系数达 0.776。", impact: "预测模型的解释可从单一重要性分数升级为带匹配干预测试的可验证诊断。", source: "arXiv", url: "https://arxiv.org/abs/2612.17169" },
    { rank: 8, category: "研究", title: "无标签在线校准应对测试时漂移", summary: "IsoCal-TTA 用扰动一致性代理正确性，在 CIFAR-10-C 上把 TENT 的校准误差相对降低 61.8%–66.5%，准确率变化不超过 0.05 个百分点。", impact: "部署模型可在没有实时标签的情况下持续修正置信度，更适合动态环境中的风险控制。", source: "arXiv", url: "https://arxiv.org/abs/2612.17154" },
    { rank: 9, category: "产业", title: "NVIDIA 公开 Nemotron 训练数据地图", summary: "Nemotron 3 与 3.5 的七个模型已有 72 个训练数据集开放，覆盖预训练、监督微调与强化学习环境。", impact: "开放模型竞争从发布权重推进到披露数据配方，为复现、审计和二次训练提供完整抓手。", source: "NVIDIA / Hugging Face", url: "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models", hot: true },
    { rank: 10, category: "芯片", title: "新 Olmo 用 TPU 把训练算力压低约七成", summary: "Ai2 与 Google Cloud 用 3,072 颗 TPU v4 训练 726 亿参数 MoE，初测以约少 70% 算力追平或超过 Olmo 3 32B。", impact: "开放训练配方跨越 PyTorch 与 JAX/TPU 栈，显示软硬件协同能显著降低前沿模型成本。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/google-cloud-neurips", hot: true }
  ]
};

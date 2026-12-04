window.BRIEF = {
  date: "2026-12-04",
  vibe: "今日 AI 重点从更大模型转向更高效落地：端侧多模态、机器人压缩与可验证智能体同步推进，资本和芯片政策也继续升温。",
  metrics: [
    { label: "精选动态", value: "10", detail: "近 24–48 小时核验来源" },
    { label: "原生上下文", value: "1M", detail: "Qwen 4 token 窗口" },
    { label: "模型压缩", value: "≈60%", detail: "Ash 相比 π0.5 缩小" },
    { label: "最新融资", value: "$3B+", detail: "Cognition 新一轮融资" }
  ],
  categories: [
    { label: "研究", value: 6 },
    { label: "工具", value: 2 },
    { label: "产业", value: 1 },
    { label: "政策", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "Qwen 4 把百万上下文带到端侧", summary: "阿里发布 Qwen4-35B-A3B，采用多模态 MoE，每 token 激活约 38 亿参数，原生支持文本、图像、视频与 100 万 token 上下文。", impact: "Apache-2.0 权重及 Transformers、llama.cpp、vLLM 等首日支持，让长上下文多模态能力更快进入本地应用。", source: "Hugging Face / Qwen", url: "https://huggingface.co/blog/qwen4", hot: true },
    { rank: 2, category: "工具", title: "Ash 将机器人模型缩小约六成", summary: "Multiverse Computing 发布 Ash-Droid 与 Ash-Libero，把 π0.5 压至约 15 亿参数，并将内存和推理时间近乎减半。", impact: "模型可在 Jetson Orin Nano 等边缘硬件运行，减少机器人对云端连接和高端 GPU 的依赖。", source: "Hugging Face / Multiverse Computing", url: "https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model", hot: true },
    { rank: 3, category: "产业", title: "Cognition 估值升至 780 亿美元", summary: "Devin 开发商 Cognition 融资逾 30 亿美元，估值三个月内由 480 亿美元升至 780 亿美元，年化收入运行率称已超 14 亿美元。", impact: "巨额融资显示编码智能体商业化仍受资本追捧，也将加剧产品、算力与人才竞争。", source: "TechCrunch", url: "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/", hot: true },
    { rank: 4, category: "政策", title: "美国推进更严对华 AI 芯片限制", summary: "美国国会领导层拟把 AI Overwatch、Chip Security 与 MATCH 三项措施纳入国防法案，覆盖英伟达 AI 芯片及 ASML 设备。", impact: "若最终通过，出口许可、设备追踪与供应链合规压力将进一步上升；目前仍属立法推进阶段。", source: "Bloomberg Law", url: "https://news.bloomberglaw.com/tech-and-telecom-law/congress-moves-closer-to-adopting-tougher-china-ai-chip-curbs", hot: true },
    { rank: 5, category: "研究", title: "FireAnt 用 API 替代手机像素操作", summary: "FireAnt 以轻量 FastAPI 环境训练手机智能体，再由可移植动作层部署到真实设备，全程无需视觉界面策略。", impact: "把效率问题从单一模型扩展到智能体与环境协同设计，可显著降低端侧手机自动化的内存和延迟成本。", source: "arXiv", url: "https://arxiv.org/abs/2612.06285", hot: true },
    { rank: 6, category: "研究", title: "GLANCE 从脑信号检索听到的句子", summary: "GLANCE 联合全局句向量与局部词向量，对自然观影时的 sEEG 信号做百选一句检索，13 次记录的 Recall@10 均高于随机基线。", impact: "无需词级时间标注的全局—局部对齐，为更自然的脑语言接口提供了新路径。", source: "arXiv", url: "https://arxiv.org/abs/2612.06225" },
    { rank: 7, category: "研究", title: "自我改进智能体未必更会改进", summary: "对五种模型和三个基准的研究发现，自修改可提升任务表现，但进化后的编辑器并未稳定产出更好的后续修改。", impact: "评估递归自我改进需分离“被修改后的能力”与“继续改进他人的能力”，避免把普通性能增益误判为加速反馈。", source: "arXiv", url: "https://arxiv.org/abs/2612.06167", hot: true },
    { rank: 8, category: "研究", title: "MedLean 用形式验证约束医疗大模型", summary: "MedLean 将 1,861 条肿瘤指南规则编译进 Lean 4 与 Z3，在 428 个病例中把高风险方案放行率降至 0%。", impact: "可机检规则能作为医疗大模型的安全世界模型，但仍需防止模型用保守遗漏换取表面合规。", source: "arXiv", url: "https://arxiv.org/abs/2612.06157", hot: true },
    { rank: 9, category: "研究", title: "四张 H100 支撑高校共享 AI 服务", summary: "USC AIHub 用 Open WebUI、LiteLLM、Ollama 与 vLLM 构建校内平台，测试显示并发 1 至 64 时输出吞吐提升 16.8 倍。", impact: "真实高校工作负载数据为有限 GPU 下的模型选择、RAG 配置和容量规划提供了可复用基线。", source: "arXiv", url: "https://arxiv.org/abs/2612.06141" },
    { rank: 10, category: "研究", title: "StageGate 降低漏洞智能体误报", summary: "StageGate-RSI 通过无泄漏配对基准、阶段拆分与统计门控，将修复后代码的特异性提高 32.36 个百分点至 75.48%。", impact: "漏洞智能体的自我改进需要隔离假设生成与验证，并用统计门槛抵御随机轨迹造成的过拟合。", source: "arXiv", url: "https://arxiv.org/abs/2612.06134" }
  ]
};

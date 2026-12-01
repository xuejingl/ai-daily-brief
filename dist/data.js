window.BRIEF = {
  date: "2026-12-01",
  vibe: "今日 AI 前沿从追求单次能力转向可验证的闭环：智能体要会自我改进，也要暴露搜索遗漏、编排失败与审计盲区。",
  metrics: [
    { label: "精选动态", value: "10", detail: "近 24 小时原始论文" },
    { label: "搜索上限", value: "64.4%", detail: "MExAS 最佳 F1" },
    { label: "规划成功率", value: "79.1%", detail: "RecWM 互校解码" },
    { label: "候选压缩", value: "97%", detail: "FormalGen 验证筛选" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 3 },
    { label: "产业", value: 2 },
    { label: "政策", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "MExAS 揭示智能体搜索的“漏项盲区”", summary: "新基准覆盖事实核查、编程、法律和医疗十个语料库，最佳智能体的穷尽搜索 F1 仅 64.4%。", impact: "高风险检索不能把流畅答案当作完整答案，产品需报告覆盖率、未检区域与不确定性。", source: "arXiv", url: "https://arxiv.org/abs/2611.41869", hot: true },
    { rank: 2, category: "研究", title: "RecWM 让规划与想象互相纠错", summary: "RecWM 在单次展开内反复校正动作与视觉预测，把平均规划成功率从 70.9% 提至 79.1%。", impact: "世界模型不再一次决定后一路生成，而能依据新出现的模拟证据撤回错误动作。", source: "arXiv", url: "https://arxiv.org/abs/2611.41827", hot: true },
    { rank: 3, category: "工具", title: "训练环境也进入闭环自我改进", summary: "新框架把行为分析、可执行环境构造和反馈复用串成闭环，在多个工具智能体基准上持续提升目标模型。", impact: "智能体后训练的核心从批量造题转向可追溯地发现弱点、实现任务并验证学习结果。", source: "arXiv", url: "https://arxiv.org/abs/2611.41901", hot: true },
    { rank: 4, category: "研究", title: "十个配对样本连接陌生科学模态", summary: "Platonic Reasoning 用冻结编码器、无配对文本和少量锚点，让语言模型理解物理模拟与睡眠脑电等模态。", impact: "缺少海量图文配对的科学数据也可能接入语言推理，降低专用多模态系统的数据门槛。", source: "arXiv", url: "https://arxiv.org/abs/2611.41696", hot: true },
    { rank: 5, category: "产业", title: "草图生成仿真代码先过“感知关”", summary: "两阶段流程先抽取与代码无关的机械结构表示，再生成仿真代码，成功率由 23.9% 升至 48.0%。", impact: "工程 AI 的主要瓶颈可能在读图而非写代码，结构化中间表示可显著提高可靠性。", source: "arXiv", url: "https://arxiv.org/abs/2611.41871" },
    { rank: 6, category: "工具", title: "开放模型在 48 小时内重构 Lean 证明", summary: "自托管 Qwen3.8-Flash-Next 智能体并行编译、搜索和筛选证明，取得 79.25 综合分且全部经 Lean 内核验证。", impact: "可验证编程展示了本地开放模型、工具链与严格验收结合后可完成长时高并发任务。", source: "arXiv", url: "https://arxiv.org/abs/2611.41820", hot: true },
    { rank: 7, category: "产业", title: "FormalGen 用形式证明筛选材料设计", summary: "多智能体把物理机制形式化并经 Lean 验证，以接口兼容性排序减少 97% 候选，仍找到 100 个可验证连接。", impact: "生成式设计若先验证机制再做昂贵仿真，可把科研自动化从灵感生成推进到可累积发现。", source: "arXiv", url: "https://arxiv.org/abs/2611.41809", hot: true },
    { rank: 8, category: "研究", title: "TailDose 为每个图像块单独控制微调幅度", summary: "该方法按预测风险为每个裁剪区域分配校正剂量，把低秩适配中的严重退化块减少 13.6 倍。", impact: "少样本相机适配可以保留平均增益，同时更精细地保护容易被微调伤害的局部区域。", source: "arXiv", url: "https://arxiv.org/abs/2611.41823" },
    { rank: 9, category: "研究", title: "多份残缺日志可反推智能体漏记动作", summary: "五项预注册研究用捕获—再捕获估计缺失动作，并归纳出结果可信所需的六个部署条件。", impact: "防篡改只能证明日志未被改写，智能体审计还必须检验记录是否完整及缺失是否有偏。", source: "arXiv", url: "https://arxiv.org/abs/2611.41784" },
    { rank: 10, category: "政策", title: "机器规范需要群体行为测试", summary: "研究提出不依赖人类心理假设的定义，用信息流、利益关联、影响手段和多重均衡识别 AI 群体规范。", impact: "面对政治机器人或算法合谋，治理评估应观察群体稳定模式，而非只审查单个模型意图。", source: "arXiv", url: "https://arxiv.org/abs/2611.41836" }
  ]
};

window.BRIEF = {
  date: "2026-12-14",
  vibe: "今日 AI 前沿转向可审计的智能体系统：外部记忆、状态管理、权限合约与硬件感知推理正在共同补齐可靠落地的短板。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24 小时 arXiv 新批次" },
    { label: "材料筛选", value: "27 / 30", detail: "两轮实验达成全部目标所需评估" },
    { label: "界面修订", value: "仅 1–3%", detail: "现有 GenUI 方法最终阶段通过率" },
    { label: "推理提速", value: "+24.4%", detail: "树式投机解码最高吞吐增益" }
  ],
  categories: [
    { label: "研究", value: 5 },
    { label: "工具", value: 2 },
    { label: "政策", value: 2 },
    { label: "产业", value: 1 }
  ],
  stories: [
    { rank: 1, category: "研究", title: "智能体用 27 次模拟找齐四档高导热聚合物", summary: "PolyCoSci 让智能体按轮次读取分子动力学结果并重设材料家族，两次实验分别用 27 和 30 次评估越过全部四个目标。", impact: "可追溯的搜索理由把领域直觉变成可审计流程，有望压缩高成本材料筛选。", source: "arXiv", url: "https://arxiv.org/abs/2612.19022", hot: true },
    { rank: 2, category: "研究", title: "知识超图让模型记忆自己进化", summary: "HarnessKG 用验证集选择外部记忆的结构与内容，在医疗、化学和法律基准上优于所比较的检索方案，并可迁移到另一冻结模型。", impact: "智能体经验可被检查、优化和跨模型复用，不必全部固化进参数。", source: "arXiv", url: "https://arxiv.org/abs/2612.19018", hot: true },
    { rank: 3, category: "工具", title: "生成式界面一遇需求反转就失灵", summary: "ReGenUI-Bench 的 2,900 次交互显示，现有方法初始页面通过率为 65–93%，最终修订阶段却仅剩 1–3%。", impact: "持久状态与主动追问隐藏约束，应成为生成式界面代理的基础设施。", source: "arXiv", url: "https://arxiv.org/abs/2612.18589", hot: true },
    { rank: 4, category: "政策", title: "可验证合约把智能体权限关进确定性外壳", summary: "TAME 由独立监控器裁决每个外部动作，在 GovBench 中拦下 31 次攻击，同时误阻 22 个合法任务中的 2 个。", impact: "权限治理可从依赖模型自律，转向可审计、可证明且模型无关的执行边界。", source: "arXiv", url: "https://arxiv.org/abs/2612.18321", hot: true },
    { rank: 5, category: "政策", title: "企业事件响应智能体只有 2/429 全面过关", summary: "ITDRBench 在 11 个模拟身份攻击中同时检查数据外流与服务健康，429 次尝试仅有 2 次满足全部评分条件。", impact: "安全代理不能只看提交瞬间，持续业务可用性与后续外流都需纳入验收。", source: "arXiv", url: "https://arxiv.org/abs/2612.18871", hot: true },
    { rank: 6, category: "研究", title: "开放式数学探索有用，但收益并不稳定", summary: "Mathematica Incognita 用陌生等式理论评估未来解题效用和想法多样性，发现不同模型共享少量核心思路，另有长尾有效想法。", impact: "数学智能评估正从答对题目扩展到提出研究方向和构建理论。", source: "arXiv", url: "https://arxiv.org/abs/2612.19017" },
    { rank: 7, category: "研究", title: "定点剪神经元可缩小风险模型群体差距", summary: "在差距显著高于噪声的三项任务上，定点剪枝将均等机会差异降低 31–47%，AUROC 仅下降 0.003–0.009。", impact: "无需重训的公平性修补具备可行性，但仍要同步检查校准和各群体错误率。", source: "arXiv", url: "https://arxiv.org/abs/2612.18958" },
    { rank: 8, category: "工具", title: "硬件感知的草稿树把解码吞吐再推高 24%", summary: "新方法按设备实测延迟选择投机解码树，相比原生 EAGLE-3 平均提速 9.2%、最高 24.4%，单一拓扑保留 91.7% 的理论价值。", impact: "推理优化开始联合考虑候选命中率与真实设备循环耗时，而非只追求接受 token 数。", source: "arXiv", url: "https://arxiv.org/abs/2612.18604", hot: true },
    { rank: 9, category: "产业", title: "共享高端模型预算也要兼顾用户机会", summary: "PBShareRouter 用全局预算与用户机会缺口双重控制分配高端模型，在六组数据与预测器设置中取得最高平均质量和尾部机会覆盖。", impact: "企业多租户路由可在成本约束下避免优质模型长期偏向少数用户。", source: "arXiv", url: "https://arxiv.org/abs/2612.18560" },
    { rank: 10, category: "研究", title: "自我改进能追平强模型，但跨环境会衰减", summary: "RSI-Compass 比较六套前沿研究系统和三种自进化范式，外循环改进可让中档代理追平强系统，激进更新却会产生负迁移。", impact: "递归自我改进需要防泄漏、跨环境和可累积评测，单任务涨分不足以证明能力进化。", source: "arXiv", url: "https://arxiv.org/abs/2612.18769", hot: true }
  ]
};

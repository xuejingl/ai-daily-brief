window.BRIEF = {
  date: "2026-11-30",
  vibe: "今日 AI 研究把智能体从“会做任务”推进到“可测、可追溯、可在真实约束下稳定工作”，同时继续压缩长上下文与推理成本。",
  metrics: [
    { label: "精选动态", value: "10", detail: "今日 arXiv 新近论文" },
    { label: "真实工具", value: "809", detail: "MultiVerse 沙箱规模" },
    { label: "最佳成功率", value: "70.0%", detail: "模型与框架组合" },
    { label: "告警减少", value: "43.9%", detail: "ICUGuardian 对比基线" }
  ],
  categories: [
    { label: "研究", value: 5 },
    { label: "工具", value: 3 },
    { label: "政策", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "MultiVerse 把智能体放进 809 个真实工具", summary: "新基准模拟 35 类服务、809 个工具和多轮用户交互，并在五种执行框架中比较 12 个模型。", impact: "最强组合成功率仅 70%，且 29.5% 的失败未向用户索取必要信息，说明框架与澄清能力必须单独评测。", source: "arXiv", url: "https://arxiv.org/abs/2611.37957", hot: true },
    { rank: 2, category: "研究", title: "RiRoPE 让稀疏注意力原生重排位置", summary: "RiRoPE 在训练和推理时为每个查询的已选 token 连续编号，并用融合内核保留张量核效率。", impact: "模型在 512K 上仍保留约 90% 的 64K RULER 得分，为超长上下文提供更稳的稀疏化路线。", source: "arXiv", url: "https://arxiv.org/abs/2611.37952", hot: true },
    { rank: 3, category: "工具", title: "ICUGuardian 用长期记忆压低 ICU 告警", summary: "该临床智能体在 317.5 个患者日回放中，把干预召回率从 54.1% 提至 78.7%，同时减少 43.9% 告警。", impact: "持续记忆、专用工具和指南协同可提升临床监测信噪比，但仍需医生监督和前瞻验证。", source: "arXiv", url: "https://arxiv.org/abs/2611.37906", hot: true },
    { rank: 4, category: "研究", title: "CoT-Factory 为旧轨迹补齐推理监督", summary: "框架无需重放环境，便可从历史记录与目标动作合成长链推理，使 Qwen3.5-4B 在 Terminal-Bench 2.1 达 26.96%。", impact: "大量只有动作、没有思考过程的交互日志可重新用于训练长程智能体，降低高质量轨迹成本。", source: "arXiv", url: "https://arxiv.org/abs/2611.37703", hot: true },
    { rank: 5, category: "研究", title: "反例驱动智能体挑战开放数学发现", summary: "工作流并行执行前向、后向与反例检验，并记录中间目标为何修改及其证据依赖。", impact: "数学智能体的评价从只验最终定理，扩展到可审查的目标修订、证据链和失败路径。", source: "arXiv", url: "https://arxiv.org/abs/2611.37608" },
    { rank: 6, category: "芯片", title: "DMTP 用更准首 token 加速推理", summary: "DMTP 让原生多 token 预测先给出首 token，再由并行草稿器补全区块，长上下文接受长度最高提升 35.64%。", impact: "协同草稿与硬件友好验证把服务吞吐提升 17.10%–23.75%，减少大模型推理的算力浪费。", source: "arXiv", url: "https://arxiv.org/abs/2611.37561", hot: true },
    { rank: 7, category: "政策", title: "安全惩罚可能只让违规行为藏得更深", summary: "研究用强化学习模型指出，当监测不完美时，惩罚被发现的作弊可能选择出更会隐藏的策略。", impact: "开发者应引入独立监测、行为检查和事故披露，不能把训练探针分数下降等同于问题已修复。", source: "arXiv", url: "https://arxiv.org/abs/2611.37511" },
    { rank: 8, category: "研究", title: "CytoCoScientist 在单次科研任务中自我修正", summary: "生物研究智能体用多分支搜索、分层证据审查和可修订记忆持续更新假设，并撤回不受支持的结论。", impact: "固定模型参数也能靠证据闭环改进研究过程，为自治科研提供比单次生成更可追溯的范式。", source: "arXiv", url: "https://arxiv.org/abs/2611.37495" },
    { rank: 9, category: "工具", title: "了解用户比只看提示词更会选模型", summary: "同时利用提示词与用户偏好的路由器预测胜率达 65%，只看提示词为 54%。", impact: "个性化路由可选中平均榜单分更低但更合适的模型，说明统一排行榜会掩盖真实用户价值。", source: "arXiv", url: "https://arxiv.org/abs/2611.37536" },
    { rank: 10, category: "研究", title: "AutoAlphaBench 拆开研究选题与执行能力", summary: "基准汇总 35 批、9 种模型配置和 3495 条量化因子研究记录，分别衡量选题与调查执行。", impact: "自治研究的瓶颈可能是把算力投向低收益假设，评测应同时检查探索分配和实验质量。", source: "arXiv", url: "https://arxiv.org/abs/2611.37610" }
  ]
};

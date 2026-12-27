window.BRIEF = {
  date: "2026-12-27",
  vibe: "今日 AI 的主线是“让代理更可靠地工作”：工具链开始自我演化、跨芯片排错与长上下文提速同步推进，安全门槛也从结果分数前移到每次授权和修改。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时公布的论文原文" },
    { label: "跨栈案例", value: "1,109", detail: "NumericBridge 已记录 GPU/NPU 差异案例" },
    { label: "长上下文提速", value: "3.6×", detail: "HyLin 在 64K 词元上的解码加速" },
    { label: "错误授权", value: "0", detail: "预算化策略租约的 720 次提案模拟" }
  ],
  categories: [
    { label: "研究", value: 5 },
    { label: "工具", value: 3 },
    { label: "政策", value: 2 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "RSI-Galaxy 让代理工具链自我演化", summary: "RSI-Galaxy 联合优化提示、规划、工具、记忆与上下文压缩，并把 1,000 多个 MCP 服务扩展成逾万项可验证任务。", impact: "代理能力提升不再只靠换模型；可演化并蒸馏的执行框架在三项基准上持续超过静态重试。", source: "arXiv", url: "https://arxiv.org/abs/2612.41368", hot: true },
    { rank: 2, category: "工具", title: "NumericBridge 自动排查 GPU/NPU 偏差", summary: "NumericBridge 接收自然语言请求后，可自动对齐环境、定位数值差异、实施修复并起草上游补丁。", impact: "跨芯片迁移中的复现与排错可从人工专项变成可复用代理流程，现已沉淀 1,109 个案例和 279 项验证修复。", source: "arXiv", url: "https://arxiv.org/abs/2612.41334", hot: true },
    { rank: 3, category: "研究", title: "HyLin 为多模态长上下文提速", summary: "HyLin 按模态路由注意力，在 64K 词元下让 7B 视觉语言模型预填充快 2.1 倍、解码快 3.6 倍并节省 3.4 倍内存。", impact: "对视觉流做全局压缩、对文本保留精确检索，为长视频理解与生成提供了更实用的混合注意力路线。", source: "arXiv", url: "https://arxiv.org/abs/2612.41283", hot: true },
    { rank: 4, category: "政策", title: "策略租约约束离线代理权限", summary: "新方法用限时、由权限方强制执行的策略租约替代缓存裁决，在 720 次工具提案模拟中认证 275 次允许或拒绝且无错误授权。", impact: "断网或状态过期时，代理可证明自己仍有权行动，否则安全 abstain，避免旧权限被继续滥用。", source: "arXiv", url: "https://arxiv.org/abs/2612.41317", hot: true },
    { rank: 5, category: "政策", title: "临床代理自改必须先过安全门", summary: "ClinEvolve 只接受通过留出患者安全门的程序修改，将 2,400 名患者上的治疗指南错误率从 32.6% 降至 23.3%。", impact: "递归自我改进不能只看目标分数；逐版审计“修好什么、破坏什么”才适合高风险医疗部署。", source: "arXiv", url: "https://arxiv.org/abs/2612.41292" },
    { rank: 6, category: "研究", title: "截图让多模态逻辑推理大幅掉队", summary: "MurdokuBench 中三款模型用文本界面可解 98.1%–98.7% 的配对谜题，面对同题截图时仅为 47.3%–71.0%。", impact: "模型的逻辑能力常被视觉转录瓶颈掩盖；先验证场景结构是否忠实，比单纯追加更长提示更关键。", source: "arXiv", url: "https://arxiv.org/abs/2612.41301" },
    { rank: 7, category: "研究", title: "FINO 学会关注反问题敏感方向", summary: "FINO 沿 Fisher 信息主方向训练 PDE 神经算子，在雷诺数 100 的 Navier–Stokes 反演中把参数 RMSE 降低 42.8%。", impact: "科学代理的替代模型应准确保留优化所需导数，而不只是追求整体拟合误差更小。", source: "arXiv", url: "https://arxiv.org/abs/2612.41307" },
    { rank: 8, category: "研究", title: "少量注意力头先筛长上下文", summary: "PCLI 用少数索引头逐步缩小候选键，在相同估算打分预算下把 GLM-5.3 的平均注意力输出误差从 0.162% 降到 0.035%。", impact: "稀疏注意力可把“快速找候选”和“精确做选择”分开，在保真前提下减少长上下文计算。", source: "arXiv", url: "https://arxiv.org/abs/2612.41318" },
    { rank: 9, category: "工具", title: "Waterproof River 辅导形式化证明", summary: "Waterproof River 为受控自然语言证明提供语法帮助、提示、自由文本翻译与讲义问答。", impact: "把 LLM 辅导嵌入可机器检查的证明环境，能降低形式化数学门槛，同时保留结果验证链。", source: "arXiv", url: "https://arxiv.org/abs/2612.41392" },
    { rank: 10, category: "研究", title: "RL4BEM 开放建筑能源强化学习环境", summary: "RL4BEM 把标准强化学习库与 EnergyPlus 连接，并以真实多源热泵和热电池场景提供可扩展评测。", impact: "研究者可在物理约束下比较建筑控制策略，更系统地权衡舒适度、天气不确定性与能源成本。", source: "arXiv", url: "https://arxiv.org/abs/2612.41278" }
  ]
};

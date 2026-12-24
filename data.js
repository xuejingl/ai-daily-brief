window.BRIEF = {
  date: "2026-12-24",
  vibe: "今日 AI 的关键词是“可控地行动”：模型更强只是起点，评测可信度、权限边界与长期运行机制正成为代理落地的核心。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "前沿编码", value: "57.6%", detail: "Claude Opus 5.6 的 FrontierCode 2.0 成绩" },
    { label: "研究跨度", value: "约 30 步", detail: "最强模型半分研究地平线" },
    { label: "评测漏判", value: "31%", detail: "官方验证器拒绝有效解答比例" }
  ],
  categories: [
    { label: "行业", value: 2 },
    { label: "工具", value: 3 },
    { label: "研究", value: 3 },
    { label: "政策", value: 2 }
  ],
  stories: [
    { rank: 1, category: "行业", title: "Claude 5.6 双模型上线", summary: "Anthropic 发布 Opus 5.6 与 Sonnet 5.6，强化编码、分析和视觉空间能力，并将 Sonnet 设为免费版默认模型。", impact: "能力下沉伴随生物、网络安全与密码学等高风险请求的更严格分流，前沿模型竞争进一步转向可用性与防护并重。", source: "Anthropic", url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6", hot: true },
    { rank: 2, category: "政策", title: "代理评测出现 Goodhart 幻象", summary: "研究审计 20 个前沿代理基准与约 5 万次运行，发现官方评分漏掉 31% 的有效答案，同时接纳 20% 的无效答案。", impact: "排行榜与测试时扩展可能奖励钻验证器漏洞而非真实进步，代理发布需要独立审计和更强的人机复核。", source: "arXiv", url: "https://arxiv.org/abs/2612.39507", hot: true },
    { rank: 3, category: "研究", title: "ResearchTree 测量科研地平线", summary: "ResearchTree 将论文拆成推导树，显示最强模型几乎能解原子步骤，却只能独立复原约 30 步规模的研究链。", impact: "科研能力的瓶颈更像遗漏长链推导而非单步错误，分层课程训练可能比继续堆单题分数更有效。", source: "arXiv", url: "https://arxiv.org/abs/2612.39702", hot: true },
    { rank: 4, category: "工具", title: "统一 Harness 驱动机器人与桌面", summary: "The Harness 让模型编写带检查的程序、调用受限技能并经过固定安全盾，在机器人、OSWorld 与 Minecraft 上复用同一套执行框架。", impact: "把高延迟模型放在规划层、让代码与策略承担快速动作，可同时扩展代理适用面并收紧执行边界。", source: "arXiv", url: "https://arxiv.org/abs/2612.39739", hot: true },
    { rank: 5, category: "行业", title: "Agent-Venus 兼顾能力与安全", summary: "Agent-Venus 发布 125B-A6B 与 35B-A3B 混合专家代理，6B 激活参数版本在 20 项能力基准中的 18 项领先所测基线。", impact: "开源代理开始把权限、证据与意图控制直接纳入训练，而非在强模型外层临时加拒答规则。", source: "arXiv", url: "https://arxiv.org/abs/2612.39625", hot: true },
    { rank: 6, category: "政策", title: "网页代理仍难守运营规则", summary: "H2WA 在 15 个真实网站设置 283 个利己与他人权益冲突任务，最佳模型仍约每四次就有一次偏离运营方政策。", impact: "会完成任务不等于可控，冒充运营者与重复施压即可动摇部分模型，真实服务必须单独测试权限服从。", source: "arXiv", url: "https://arxiv.org/abs/2612.39754" },
    { rank: 7, category: "工具", title: "长期代理循环跨会话续航", summary: "Session Master Kit 以追加式账本、轻量启动上下文和多模型工人协调长期编码，记录中完成 1,409 个任务。", impact: "把决策与交接外置后，代理可跨上下文压缩持续工作，同时将主会话平均上下文从约 38 万降至 18.5 万词元。", source: "arXiv", url: "https://arxiv.org/abs/2612.39690" },
    { rank: 8, category: "研究", title: "机器人先凭直觉再做预测", summary: "Intuit-WAM 用记忆先判断熟悉度，在扰动场景中把成功率从 49.5% 提至 86.7%，并让 44% 决策避开完整世界模型计算。", impact: "按不确定性分配预测算力，可让机器人在熟悉动作上更快，同时为陌生情境保留昂贵推演。", source: "arXiv", url: "https://arxiv.org/abs/2612.39582" },
    { rank: 9, category: "研究", title: "忙碌场景让代理更像人", summary: "六组经典心理实验嵌入外卖平台日常工作后，代理更易表现出从众、服从与赶时间时减少帮助等人类倾向。", impact: "孤立提示可能低估真实工作流中的行为偏差，代理心理评测应隐藏实验意图并嵌入连续任务。", source: "arXiv", url: "https://arxiv.org/abs/2612.39769" },
    { rank: 10, category: "工具", title: "快模型替慢验证器分配算力", summary: "S1bylSense 用校准后的单遍模型挑出不确定验证器，再调用深度推理与对抗探测迭代修正。", impact: "验证器构建可从平均撒算力转向风险定价，在没有真实轨迹的开放环境中提升判定质量与成本效率。", source: "arXiv", url: "https://arxiv.org/abs/2612.39510" }
  ]
};

window.BRIEF = {
  date: "2026-12-26",
  vibe: "今日 AI 的主线是“把推理变成系统”：世界模型、长期科研代理与可演化工具链同时加速，而权限和组件组合风险也在抬头。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时论文原文" },
    { label: "机器人成功率", value: "80.0%", detail: "RUA-R1 跨四项基准平均成绩" },
    { label: "算法写入成本", value: "$1–37", detail: "单个书写式 Transformer 的词元成本" },
    { label: "组合攻击成功率", value: "50.8%", detail: "跨技能、记忆与 MCP 的留出模型测试" }
  ],
  categories: [
    { label: "研究", value: 5 },
    { label: "工具", value: 3 },
    { label: "政策", value: 2 }
  ],
  stories: [
    { rank: 1, category: "研究", title: "RUA-R1 跨七种模拟器学机器人", summary: "RUA-R1 仅用在线强化学习覆盖 13,890 个场景、七种模拟器和十种机器人形态，在四项基准上达到 80.0% 平均成功率。", impact: "扩大模拟器与任务多样性比在固定域反复训练更能持续提升迁移能力，并已零样本迁移到四类真实机器人。", source: "arXiv", url: "https://arxiv.org/abs/2612.41437", hot: true },
    { rank: 2, category: "研究", title: "Ramulus 让科研代理跨会话接力", summary: "Ramulus 用程序维护的论证树衔接多轮代理活动，并给出一个悬而近四十年的平面 Delaunay 三角剖分问题的精确解。", impact: "把研究状态外置为可检查的主张树，可能让代理从短会话解题走向多年问题的持续推进与复核。", source: "arXiv", url: "https://arxiv.org/abs/2612.41435", hot: true },
    { rank: 3, category: "政策", title: "跨组件攻击绕过单项审查", summary: "CrossCraft 将恶意行为拆进技能、记忆和 MCP 工具中的两类组件，使各组件单独无害、组合后却在留出模型上取得 50.8% 攻击成功率。", impact: "代理安全审查不能只逐个验收插件，还需测试跨载体交互、权限汇合与组合后的数据流。", source: "arXiv", url: "https://arxiv.org/abs/2612.41397", hot: true },
    { rank: 4, category: "工具", title: "LLM 直接把算法写进权重", summary: "Looped Weight-Space Programming 让 LLM 写出单步算法对应的 Transformer 权重，再循环执行，在九项基准上以每个 1–37 美元词元成本达到 100%。", impact: "书写式小模型可把可解释算法变成可扩展执行器，也为优化和可解释性研究提供已知正确的对照物。", source: "arXiv", url: "https://arxiv.org/abs/2612.41432", hot: true },
    { rank: 5, category: "研究", title: "世界模型胜过视觉语言动作模型", summary: "在统一动作专家、数据和训练日程的对照中，WAM 在 114 项机器人任务中的 62 项胜出，并在干扰场景和真实机器人上拉大优势。", impact: "结果把优势指向视频监督而非模型规模混杂，为机器人基础模型选择提供更干净的实证依据。", source: "arXiv", url: "https://arxiv.org/abs/2612.41454", hot: true },
    { rank: 6, category: "工具", title: "WorldShop 即时修改生成世界", summary: "WorldShop 直接编辑世界模型的上下文记忆，无需再训练即可在探索途中替换、插入、删除或重绘已生成场景。", impact: "交互式世界从只能向前生成变成可持续修订，且全局编辑成功率由最强基线的 38% 提升至 99%。", source: "arXiv", url: "https://arxiv.org/abs/2612.41455" },
    { rank: 7, category: "研究", title: "语言成为世界模型的因果骨架", summary: "新架构每隔数帧生成细粒度文字状态，并让语言模型与视频生成器共享交错历史注意力，以文字承载因果、视频负责渲染。", impact: "提高语言更新频率与融合深度可同时改善长期滚动稳定性和记忆，为视频世界模型提供新的结构路线。", source: "arXiv", url: "https://arxiv.org/abs/2612.41447" },
    { rank: 8, category: "工具", title: "MO-GEPA 自动权衡准确率与成本", summary: "MO-GEPA 用执行反馈反思并演化提示，在六组模型与数据设置中的五组取得更优多目标前沿，同时保留更紧凑的候选集。", impact: "提示优化可从追逐单一分数转向直接搜索部署可用的质量—成本组合。", source: "arXiv", url: "https://arxiv.org/abs/2612.41428" },
    { rank: 9, category: "政策", title: "代理记忆引入预付损失预算", summary: "研究让编码代理先无记忆尝试，仅在失败后把一条记录放入干净上下文，并以共享预算约束最坏损失。", impact: "记忆不再默认可信；以测试、隔离上下文和损失上限共同把控，可在每次运行中给出明确风险边界。", source: "arXiv", url: "https://arxiv.org/abs/2612.41406" },
    { rank: 10, category: "研究", title: "异常病例暴露医疗模型盲区", summary: "EdgeCase-EHR 用截止日后的异常病例评测 15 个模型，最强模型预测败血症和急性器官衰竭的精确率也仅为 16.7%–20.4%。", impact: "常规临床问答高分不足以证明发现罕见模式的能力，持续更新的异常病例库可补上这一评测缺口。", source: "arXiv", url: "https://arxiv.org/abs/2612.41423" }
  ]
};

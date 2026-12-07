window.BRIEF = {
  date: "2026-12-07",
  vibe: "周末新品不多，今日主线转向智能体工具适配、安全治理与低成本推理，芯片交付和密码学监管同时升温。",
  metrics: [
    { label: "精选动态", value: "10", detail: "截至 12 月 7 日核验" },
    { label: "工具适配", value: "70.8%", detail: "Pi 适配器三次尝试成功率" },
    { label: "后门存留", value: "0.96", detail: "两种数据策略叠加后攻击成功率" },
    { label: "GPU 交付", value: "2 万张", detail: "MTT S5000 集群订单" }
  ],
  categories: [
    { label: "研究", value: 7 },
    { label: "工具", value: 1 },
    { label: "政策", value: 1 },
    { label: "芯片/产业", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "小适配器让开源模型更会用工具", summary: "Hugging Face 公布面向六种智能体框架的 Inkling 2 Mini LoRA 配方，Pi 适配器在 Terminal-Bench 2.1 三次尝试中解出 70.8% 任务，基座为 56.2%。", impact: "针对具体工具循环训练少量权重，可能比更换大模型更便宜地提升智能体成功率与 token 效率。", source: "Hugging Face", url: "https://huggingface.co/blog/harness-adapters-for-all", hot: true },
    { rank: 2, category: "政策", title: "美国讨论限制 AI 密码学研究", summary: "路透报道称，美国国家安全局正评估对高风险 AI 密码分析研究引入安全许可与成果预审，方案尚未定案。", impact: "若落地，前沿模型的密码学研究将更接近双用途出口与国家安全管制，企业披露流程也会收紧。", source: "Reuters", url: "https://www.reuters.com/business/media-telecom/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06/", hot: true },
    { rank: 3, category: "芯片/产业", title: "摩尔线程交付两万张国产 GPU", summary: "摩尔线程公告称，面向单一智算集群的 2 万张 MTT S5000 已全部交付，客户完成安装并成功上电。", impact: "大规模交付为国产 GPU 集群化部署提供新样本，但训练性能与稳定性仍需后续运营数据验证。", source: "摩尔线程公告", url: "https://static.cninfo.com.cn/finalpage/2026-12-07/1225710450.PDF", hot: true },
    { rank: 4, category: "研究", title: "智能体群体可以自我治理", summary: "研究让证明智能体共享形式化数学库，配套治理工具后，它们能撤回欺诈证明并驱逐违规者。", impact: "自动监督与制裁可降低多智能体协作风险，但规则制定和最终控制仍应留在人类监督层。", source: "arXiv", url: "https://arxiv.org/abs/2612.07908", hot: true },
    { rank: 5, category: "研究", title: "简单数据技巧让模型后门更顽固", summary: "研究在 OLMo-3 上发现，思维链辩护与分布接种叠加后，后门经 10 亿 token 干净后训练仍把攻击成功率由 0.12 推至 0.96。", impact: "后训练不一定能清除预训练期投毒，前沿实验室需要把数据谱系和跨阶段红队提升为核心防线。", source: "arXiv", url: "https://arxiv.org/abs/2612.07614", hot: true },
    { rank: 6, category: "研究", title: "ARC 强智能体靠系统工程取胜", summary: "一套基于 Qwen3.8-Flash-Next 的编码智能体在 ARC-AGI-2 与 3 公榜取得 87.22 和 75.56 分，组合了并行求解、精炼、量化与轨迹学习。", impact: "高分来自模型、运行时、记忆和推理优化的组合，说明通用智能基准越来越考验完整系统而非单一模型。", source: "arXiv", url: "https://arxiv.org/abs/2612.07885", hot: true },
    { rank: 7, category: "研究", title: "三美元预算也能优化 Lean 证明", summary: "UnderPar 用三名智能体和零模型调用的规则搜索，在每题 3 美元上限内将 60 个 Lean 证明的综合榜单得分做到 84.71%。", impact: "缓存对话与编译器门控展示了低预算形式推理的实用路线，也为成本敏感型编码智能体提供模板。", source: "arXiv", url: "https://arxiv.org/abs/2612.07926" },
    { rank: 8, category: "研究", title: "零样本大模型未改善台风预报", summary: "在 1,433 个热带气旋周期的受控测试中，7B 至 120B 零样本模型未显著胜过同输入的静态组合，开放生成还出现 43%–45% 的严重偏轨。", impact: "科学智能体的安全主要来自约束和监督数据，不能把通用语言能力直接等同于领域预测技能。", source: "arXiv", url: "https://arxiv.org/abs/2612.07644" },
    { rank: 9, category: "研究", title: "证书引导模型复查关键证据", summary: "AGER 用符号证书只挑出影响结论的事实复核，在五类法律与监管任务中最高提升准确率 12.8 个百分点。", impact: "把精确规则推理与定向文本复查结合，可减少全面重读的 token 开销并降低证据误读。", source: "arXiv", url: "https://arxiv.org/abs/2612.07766" },
    { rank: 10, category: "研究", title: "UrbanAtlas 读懂城市时空变化", summary: "UrbanAtlas 以 8B 视觉语言模型调用虚拟工具，在 12 项城市感知评测中取得 0.608 准确率，较 Qwen3-VL-8B 基座提升 35.9%。", impact: "卫星、街景与时间序列的结构化推理，有望服务城市变化监测和跨城市迁移分析。", source: "arXiv", url: "https://arxiv.org/abs/2612.07530" }
  ]
};

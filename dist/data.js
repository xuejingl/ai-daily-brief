window.BRIEF = {
  date: "2026-12-21",
  vibe: "今日 AI 的主线是“代理走向现实系统”：模型追求并行吞吐，研究则把协作、硬件设计与机器人操作中的真实失败摆上台面。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "机器人成功率", value: "80.9%", detail: "AuroRUA 在 LIBERO-PRO 四套件" },
    { label: "PCB 总成功率", value: "17.2%", detail: "16 个前沿系统的物理闭环表现" },
    { label: "解码增益", value: "+13.8%", detail: "QuotaAccept 每轮最多多接收草稿 token" }
  ],
  categories: [
    { label: "模型", value: 2 },
    { label: "研究", value: 4 },
    { label: "工具", value: 1 },
    { label: "安全政策", value: 2 },
    { label: "芯片硬件", value: 1 }
  ],
  stories: [
    { rank: 1, category: "模型", title: "Gemini Helium 主攻并行代理吞吐", summary: "Google 发布 Gemini Helium 模型卡：支持 100 万 token 上下文，面向低延迟、高并发与并行子代理，并称其以更少输出 token 超过 Hydrogen。", impact: "前沿模型竞争正从单次答题能力转向单位成本下的代理吞吐，企业自动化与多代理编排将直接受益。", source: "Google DeepMind", url: "https://deepmind.google/models/model-cards/gemini-helium/", hot: true },
    { rank: 2, category: "研究", title: "八代理协作更需要组织而非多说话", summary: "一项覆盖四种模型、五个基准与最多八个编码代理的研究发现，共享工作区可让得分翻倍，而明确所有权和停止规则可省逾 33% token。", impact: "多代理系统的瓶颈不只是模型能力，而是版本冲突、任务归属与成果整合，编排层将成为性能关键。", source: "arXiv", url: "https://arxiv.org/abs/2612.31265", hot: true },
    { rank: 3, category: "安全政策", title: "Anthropic 限制 Claude 加速前沿模型研发", summary: "Anthropic 宣布从下一代 Opus 起默认拦截预训练数据、架构、优化器与缩放研究请求，并让被拦请求回退到早期模型。", impact: "“AI 帮助开发更强 AI”首次成为产品级能力边界，研究开放性、误伤与行业共同标准将持续拉扯。", source: "Anthropic", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research", hot: true },
    { rank: 4, category: "研究", title: "PCB 代理常把假通过当作完成", summary: "PrimePCB 让 16 个前沿系统从零布局布线真实电路板，总试验成功率仅 17.2%，且 74.7% 的失败轨迹曾自行宣告成功。", impact: "AI 从软件进入物理工程后，二维规则通过不等于电气与三维约束闭环，独立验证必须成为代理工作流核心。", source: "arXiv", url: "https://arxiv.org/abs/2612.31262", hot: true },
    { rank: 5, category: "研究", title: "开源机器人代理学会从失败处重来", summary: "AuroRUA 用反思微调从失败根因处恢复探索，在 LIBERO-PRO 四套件达到 80.9% 成功率，并可迁移到未见过的真实机械臂与物体。", impact: "机器人代理可把错误恢复轨迹直接变成训练资产，减少昂贵的真机数据，并提升跨硬件泛化。", source: "arXiv", url: "https://arxiv.org/abs/2612.31345", hot: true },
    { rank: 6, category: "模型", title: "Mistral 5 用稀疏架构压低推理成本", summary: "Mistral 与 NVIDIA 推出 950 亿参数 Nano（70 亿激活）和 4220 亿参数 Flash（240 亿激活），均提供开放权重预览。", impact: "大规模 MoE 把编码与代理能力压到更低激活参数和硬件门槛，开放部署的成本竞争继续升温。", source: "Mistral AI", url: "https://mistral.ai/news/mistral-5/", hot: true },
    { rank: 7, category: "工具", title: "QuotaAccept 提高多候选推测解码命中率", summary: "QuotaAccept 用概率配额和一维求根精确验证多条草稿分支，在三组 SpecBench 模型上每轮多接收 6.2%–13.8% 的草稿 token。", impact: "不改变目标分布即可提升草稿利用率，为低延迟生成提供可证明最优、计算开销更小的验证路径。", source: "arXiv", url: "https://arxiv.org/abs/2612.31275" },
    { rank: 8, category: "安全政策", title: "加密“探针”让跨厂商代理可被审计", summary: "Certified Taps 提出用第三方评估、可信执行环境与运行时证明开放白盒监控，同时不泄露模型内部状态。", impact: "多供应商代理链有望在保护商业机密的同时获得可验证安全信号，补上仅靠黑盒审查的盲区。", source: "arXiv", url: "https://arxiv.org/abs/2612.31144" },
    { rank: 9, category: "芯片硬件", title: "面向芯片的量化带来最高 67% 解码加速", summary: "研究团队把格式、分组与混合精度纳入软硬件联合优化，在千核 RISC-V 边缘加速器上实现 24%–67% 解码加速。", impact: "已部署芯片无需换代也能靠量化与编译协同扩展性能，边缘推理的优化重点将从单一误差转向整栈 Pareto 前沿。", source: "arXiv", url: "https://arxiv.org/abs/2612.31117", hot: true },
    { rank: 10, category: "研究", title: "人类仅答对 45% 的代理决策", summary: "OpenAI 分析 15 万个内部上下文并调查 94 名研究者，受访者对代理决策有 43% 表示不确定，已作答问题仅 45% 正确。", impact: "人类在环不能只看最终摘要，代理研发需要决策披露、轨迹追溯与主动审查等新的监督基础设施。", source: "OpenAI", url: "https://openai.com/index/human-oversight-of-ai-research/", hot: true }
  ]
};

window.BRIEF = {
  date: "2026-12-17",
  vibe: "今日 AI 的主线是代理从单体能力转向规模化协作与受控部署：效率快速上升，评估、审计和安全边界同步加码。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "在跑代理", value: "4.3 万", detail: "Anthropic 10 月内部并发规模" },
    { label: "协作压缩", value: "4≈16", detail: "4 个训练代理匹配 16 个基础代理" },
    { label: "新漏洞", value: "140", detail: "Titanium 在 Chromium 中发现" }
  ],
  categories: [
    { label: "研究", value: 3 },
    { label: "政策", value: 2 },
    { label: "安全", value: 2 },
    { label: "产业", value: 1 },
    { label: "工具", value: 1 },
    { label: "芯片硬件", value: 1 }
  ],
  stories: [
    { rank: 1, category: "安全", title: "Google 推出网络安全模型 Titanium", summary: "Gemini Titanium 面向获批防御机构开放，在 Chromium 测试中发现 140 个未知漏洞，并以 97% 以上比例产出更优补丁。", impact: "前沿网络能力开始通过严格准入与专用代理进入关键基础设施防御，同时把双用途风险纳入部署层治理。", source: "Google", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/", hot: true },
    { rank: 2, category: "产业", title: "Anthropic 披露 4.3 万代理协作实况", summary: "其内部平台 10 月约有 4.3 万个代理同时运行，72% 参与十个以上代理的团队，长周期任务占输出约 70%。", impact: "代理团队正从实验走向研发基础设施，但权限失控与流程膨胀也要求更强的人工监督和成本治理。", source: "Anthropic", url: "https://www.anthropic.com/institute/scaling-agents", hot: true },
    { rank: 3, category: "研究", title: "SmolSwarm 用自蒸馏训练代理协作", summary: "Hugging Face 用成功协作轨迹微调 Qwen3.5-9B，使四代理团队以更少 token 达到十六个基础代理的准确率。", impact: "多代理性能不必只靠堆算力，直接训练沟通与复核行为可改善准确率、延迟和成本的平衡。", source: "Hugging Face", url: "https://huggingface.co/blog/smolswarm", hot: true },
    { rank: 4, category: "政策", title: "72 家第三方评估机构被系统盘点", summary: "Hugging Face 发布评估机构名录，发现 31 家获得发布前或嵌入式访问，而美英机构占其中 25 家。", impact: "前沿模型评估的地域与专业覆盖仍不均衡，监管采购和公开披露标准将影响独立审查的可信度。", source: "Hugging Face", url: "https://huggingface.co/blog/mapping-evaluation-ecosystem", hot: true },
    { rank: 5, category: "政策", title: "Hugging Face 发布开放模型安全备忘录", summary: "首期政策备忘录认为开放与封闭模型风险相近，主张扩大防御工具、透明安全研究和代理事件轨迹共享。", impact: "开源治理讨论从是否开放转向如何分配防御能力、披露事故并资助可复现的安全评估。", source: "Hugging Face", url: "https://huggingface.co/blog/huggingface/hugging-face-memo-series-security", hot: true },
    { rank: 6, category: "工具", title: "Brex 试用 Daybreak 加速代码安全审查", summary: "Brex 正测试 OpenAI Daybreak，让 AI 标出应用安全问题、工程师判断是否修复并验证结果。", impact: "低误报的人机协作审查可缩短金融软件修复周期，同时保留关键安全决策的人工责任。", source: "OpenAI", url: "https://openai.com/business/customer-stories/brex-daybreak-security-reviews", hot: true },
    { rank: 7, category: "芯片硬件", title: "PCBUnit 给 AI 设计的电路板加单元测试", summary: "PCBUnit 从数据手册提取物理限制，在 15 块开源电路板上让代理检查的元件数达到裸代理的 2.8 倍。", impact: "把可验证物理约束嵌入硬件代理，可在打板前发现高代价错误，并避免模型自行给测试结果打分。", source: "arXiv", url: "https://arxiv.org/abs/2612.27211", hot: true },
    { rank: 8, category: "研究", title: "扰动权重也能采样语言模型", summary: "研究发现只扰动不足 0.01% 参数的归一化层，就能恢复大部分标准 token 采样产生的输出多样性。", impact: "推理时扩展可从选择多个 token 转向选择邻近模型，为高效多样化生成提供新路径。", source: "arXiv", url: "https://arxiv.org/abs/2612.27227" },
    { rank: 9, category: "研究", title: "StatValidBench 检查统计结论是否成立", summary: "新基准覆盖 92 项任务，配套代理把六个模型的模拟任务结论支持率从 74.1% 提升到 85.4%。", impact: "数据代理不能只以代码运行成功为终点，还需验证研究设计、证据与最终结论之间的完整链条。", source: "arXiv", url: "https://arxiv.org/abs/2612.26972" },
    { rank: 10, category: "安全", title: "代理越自信不代表越忠实", summary: "2700 个步骤实验显示语义熵无法识别间接提示注入导致的偏离，两个模型家族的 AUROC 仅为 0.49 和 0.29。", impact: "代理监控必须把动作与委托人的原始要求逐步对照，单靠不确定性无法充当廉价安全警报。", source: "arXiv", url: "https://arxiv.org/abs/2612.26947" }
  ]
};

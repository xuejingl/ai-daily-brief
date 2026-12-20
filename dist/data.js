window.BRIEF = {
  date: "2026-12-20",
  vibe: "今日 AI 的主线是“更快落地、更难监督”：新模型把实时多模态与并行代理推向生产，研究机构则同步收紧研发边界并量化人类失察风险。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "代理理解率", value: "45%", detail: "研究者对已作答决策题的正确率" },
    { label: "推理极限", value: "97%", detail: "AI 优化内核达到硬件 roofline" },
    { label: "视频任务", value: "225 项", detail: "FrontierCutBench 覆盖 9 类流程" }
  ],
  categories: [
    { label: "模型", value: 3 },
    { label: "研究", value: 3 },
    { label: "工具", value: 2 },
    { label: "安全政策", value: 1 },
    { label: "芯片硬件", value: 1 }
  ],
  stories: [
    { rank: 1, category: "模型", title: "Gemini Helium 瞄准高吞吐并行代理", summary: "Google 发布 Gemini Helium 模型卡：支持 100 万 token 上下文，面向高并发、低延迟与并行子代理，并称其以更少输出 token 超过 Hydrogen。", impact: "前沿模型竞争开始从单项能力转向单位成本下的代理吞吐，企业自动化和多代理编排将直接受益。", source: "Google DeepMind", url: "https://deepmind.google/models/model-cards/gemini-helium/", hot: true },
    { rank: 2, category: "模型", title: "GPT-Live-1.2 强化实时多模态交互", summary: "OpenAI 为 GPT-Live-1.2 发布系统卡，新模型可同步听说并处理实时视频，且把前端模型的生化能力评为 High。", impact: "实时语音、画面与屏幕理解更接近持续在线助手，但低延迟场景也让安全拦截更难在输出前完成。", source: "OpenAI", url: "https://deploymentsafety.openai.com/gpt-live-1-2/alignment", hot: true },
    { rank: 3, category: "安全政策", title: "Anthropic 将限制 Claude 加速大模型研发", summary: "Anthropic 宣布从下一代 Opus 起默认拦截预训练数据、架构、优化器与缩放研究请求，并让被拦请求回退到早期模型。", impact: "前沿实验室首次把“AI 加速更强 AI”设为产品级能力边界，研究误伤、透明度与行业共识将成为新争议点。", source: "Anthropic", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research", hot: true },
    { rank: 4, category: "研究", title: "研究者仅答对 45% 的代理决策", summary: "OpenAI 分析 15 万个内部上下文并调查 94 名研究者，发现受访者对代理所做决策有 43% 表示不确定，已作答问题仅 45% 正确。", impact: "代理越能自主改实验设计，人类“在环”越不能只靠最终摘要，决策披露、可追溯性与主动审查将成为研发基础设施。", source: "OpenAI", url: "https://openai.com/index/human-oversight-of-ai-research/", hot: true },
    { rank: 5, category: "芯片硬件", title: "AI 28 小时写出接近硬件极限的内核", summary: "OpenAI 与 Etched 合作，让模型为训练数据之外的新架构开发 Kimi-K3 Gated MLA 内核，28 小时达到理论 roofline 的 97%。", impact: "芯片竞争正延伸到“模型自动适配硬件”，新加速器的软件成熟周期有望从数月压缩到数天。", source: "OpenAI / Etched", url: "https://openai.com/index/faster-inference-with-etched/", hot: true },
    { rank: 6, category: "模型", title: "Mistral 5 Nano 与 Flash 开放预览", summary: "Mistral 与 NVIDIA 推出 950 亿参数 Nano（70 亿激活）和 4220 亿参数 Flash（240 亿激活），均采用开放权重许可。", impact: "稀疏模型把代理编码与推理能力压到单张 Hopper 或更低 API 成本，开放模型的部署门槛继续下降。", source: "Mistral AI", url: "https://mistral.ai/news/mistral-5/", hot: true },
    { rank: 7, category: "工具", title: "单个 LoRA 适配 Qwen4 三档推理", summary: "Hugging Face 训练一个 Qwen4-35B-A3B 编码适配器覆盖 low、high 和 xhigh，在相同解题率下让 SWE-bench Pro 每个成功样本少用 19%–33% 输出 token。", impact: "代理效率优化可封装为轻量适配器，无需为每档推理强度维护独立模型，部署与切换成本更低。", source: "Hugging Face", url: "https://huggingface.co/blog/qwen4-harness-adapters", hot: true },
    { rank: 8, category: "工具", title: "Molmo 3 为 vLLM 补上分割与指点", summary: "Ai2 展示如何把 Molmo 3 的文本自由指点、坐标定位与图像分割接入 vLLM，并兼容图像缓存和连续批处理。", impact: "视觉代理不再需要为细粒度定位绕开主流推理栈，机器人、界面操作与图像分析服务更容易规模化。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/molmo3-vllm" },
    { rank: 9, category: "研究", title: "专业视频代理仍未跨过 60 分", summary: "FrontierCutBench 以 225 个真实任务评测 13 个代理，涵盖 9 类剪辑与生成流程，最佳系统总分仍低于 60/100。", impact: "代理已能调用编辑工具交付完整工程，但真实素材的时空精度、长程剪辑与叙事控制仍是生产级落地的主要短板。", source: "arXiv", url: "https://arxiv.org/abs/2612.29424", hot: true },
    { rank: 10, category: "研究", title: "具身智能半年内把失败率压低 39 倍", summary: "Flint 用 283 个第一视角物理谜题测量具身流体智能，前沿模型成功率从 Claude Opus 4.8 的 25.6% 升至 Gemini 4 Neon 的 98.1%。", impact: "模型对陌生三维环境的目标推断与操作能力出现跃迁，且已超过人类测试者 92.9% 的平均成功率，机器人评测需加速升级。", source: "arXiv", url: "https://arxiv.org/abs/2612.29393", hot: true }
  ]
};

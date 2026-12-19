window.BRIEF = {
  date: "2026-12-19",
  vibe: "今日 AI 的主线从单纯追求能力转向能力与边界并进：开放模型继续降本，代理走向专业工作流，前沿实验室则开始主动限制 AI 加速 AI 的速度。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "视频任务", value: "225 项", detail: "FrontierCutBench 覆盖 9 类专业流程" },
    { label: "具身成功率", value: "98.1%", detail: "Gemini 4 Neon 在 Flint 上超过人类均值" },
    { label: "HBM 投资", value: "$250 亿", detail: "Micron 纽约先进封装基地" }
  ],
  categories: [
    { label: "研究", value: 3 },
    { label: "工具", value: 3 },
    { label: "模型", value: 1 },
    { label: "政策", value: 1 },
    { label: "安全", value: 1 },
    { label: "芯片硬件", value: 1 }
  ],
  stories: [
    { rank: 1, category: "安全", title: "Anthropic 将限制 Claude 加速大模型研发", summary: "Anthropic 宣布从下一代 Opus 起默认拦截大模型预训练数据、分词器、架构、优化器与缩放研究，并让被拦请求回退到早期模型。", impact: "前沿实验室首次把“AI 帮助研发更强 AI”设为产品级能力边界，合法研究的误伤、透明度与行业共识将成为新争议点。", source: "Anthropic", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research", hot: true },
    { rank: 2, category: "模型", title: "Mistral 5 Nano 与 Flash 开放预览", summary: "Mistral 与 NVIDIA 推出 950 亿参数 Nano（70 亿激活）和 4220 亿参数 Flash（240 亿激活），均采用开放权重许可。", impact: "新一代稀疏模型把代理编码与推理能力压到单张 Hopper 或更低 API 成本，开放模型的部署门槛继续下降。", source: "Mistral AI", url: "https://mistral.ai/news/mistral-5/", hot: true },
    { rank: 3, category: "研究", title: "Claude Conjectures 发布生物学猜想库", summary: "Anthropic 用 Claude 从公开科学数据中生成数万条候选发现，并承诺最高 1 亿美元资助科学家实验验证。", impact: "AI for Science 从辅助分析走向提出可检验假设，但目录内容仍是未经实验确认的猜想，验证质量将决定实际价值。", source: "Anthropic", url: "https://www.anthropic.com/conjectures", hot: true },
    { rank: 4, category: "芯片硬件", title: "Micron 投资 250 亿美元扩建 HBM 封装", summary: "Micron 宣布在纽约州 Marcy 建设美国首个高带宽内存先进封装基地，计划 2031 年投产，并以租赁设施在 2028 年先补产能。", impact: "AI 芯片瓶颈正从计算晶圆延伸至 HBM 封装，本土化投资将重塑美国先进内存供应链，但产能释放仍需数年。", source: "Micron", url: "https://micron.gcs-web.com/node/51301/pdf", hot: true },
    { rank: 5, category: "政策", title: "OpenAI 禁止协助攻击广泛使用的密码系统", summary: "12 月 17 日生效的使用政策新增禁令，禁止用其服务开发或改进针对现实世界广泛部署密码学的攻击，包括实质推进此类攻击的数学工作。", impact: "能力边界开始覆盖尚未造成入侵的上游研究环节，密码分析的安全审查与正常学术研究之间需要更细的判定标准。", source: "OpenAI", url: "https://openai.com/policies/usage-policies/", hot: true },
    { rank: 6, category: "工具", title: "单个 LoRA 适配 Qwen4 三档推理", summary: "Hugging Face 训练一个 Qwen4-35B-A3B 编码适配器覆盖 low、high 和 xhigh，在相同解题率下使 SWE-bench Pro 每个成功样本少用 19%–33% 输出 token。", impact: "代理效率优化可封装为轻量适配器，无需为每档推理强度维护独立模型，部署和切换成本更低。", source: "Hugging Face", url: "https://huggingface.co/blog/qwen4-harness-adapters", hot: true },
    { rank: 7, category: "工具", title: "Molmo 3 为 vLLM 补上分割与指点", summary: "Ai2 展示如何把 Molmo 3 的文本自由指点、坐标定位与图像分割接入 vLLM，并兼容图像缓存和连续批处理。", impact: "视觉代理不再需要为细粒度定位绕开主流推理栈，机器人、界面操作和图像分析服务更容易规模化。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/molmo3-vllm" },
    { rank: 8, category: "工具", title: "阿拉伯语提示让语音识别少错 19.9%", summary: "NVIDIA 在 6189 段 SADA 音频上发现，用阿拉伯语而非英语下达相同转写要求，可使 Nemotron 3.5 Transcribe 的词错误率降低 19.9%。", impact: "多语模型的提示语言本身会显著影响文字系统与准确率，评测和生产模板都应按目标语言做成对实验。", source: "NVIDIA / Hugging Face", url: "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts" },
    { rank: 9, category: "研究", title: "专业视频代理仍未跨过 60 分", summary: "FrontierCutBench 以 225 个真实任务评测 13 个代理，涵盖 9 类剪辑与生成流程，最佳系统总分仍低于 60/100。", impact: "代理已能调用编辑工具交付完整工程，但真实素材的时空精度、长程剪辑与叙事控制仍是生产级落地的主要短板。", source: "arXiv", url: "https://arxiv.org/abs/2612.29424", hot: true },
    { rank: 10, category: "研究", title: "具身智能半年内把失败率压低 39 倍", summary: "Flint 用 283 个第一视角物理谜题测量具身流体智能，前沿模型成功率从 Claude Opus 4.8 的 25.6% 升至 Gemini 4 Neon 的 98.1%。", impact: "模型对陌生三维环境的目标推断与操作能力出现跃迁，且已超过人类测试者 92.9% 的平均成功率，机器人评测需加速升级。", source: "arXiv", url: "https://arxiv.org/abs/2612.29393", hot: true }
  ]
};

window.BRIEF = {
  date: "2026-12-18",
  vibe: "今日 AI 的主线是高效开放模型与专业代理加速落地：能力继续下沉到单卡、现有工具链和科学发现，同时政策与应急治理开始补齐边界。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "科学资助", value: "$1 亿", detail: "Anthropic 验证 Claude 生物学猜想" },
    { label: "Flash 激活", value: "240 亿", detail: "Mistral 5 Flash 总参数 4220 亿" },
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
    { rank: 1, category: "模型", title: "Mistral 5 Nano 与 Flash 开放预览", summary: "Mistral 与 NVIDIA 推出 950 亿参数 Nano（70 亿激活）和 4220 亿参数 Flash（240 亿激活），均采用开放权重许可。", impact: "新一代稀疏模型把代理编码与推理能力压到单张 Hopper 或更低 API 成本，开放模型的部署门槛继续下降。", source: "Mistral AI", url: "https://mistral.ai/news/mistral-5/", hot: true },
    { rank: 2, category: "研究", title: "Claude Conjectures 发布生物学猜想库", summary: "Anthropic 用 Claude 从公开科学数据中生成数万条候选发现，并承诺最高 1 亿美元资助科学家实验验证。", impact: "AI for Science 从辅助分析走向提出可检验假设，但目录内容仍是未经实验确认的猜想，验证质量将决定实际价值。", source: "Anthropic", url: "https://www.anthropic.com/conjectures", hot: true },
    { rank: 3, category: "芯片硬件", title: "Micron 投资 250 亿美元扩建 HBM 封装", summary: "Micron 宣布在纽约州 Marcy 建设美国首个高带宽内存先进封装基地，计划 2031 年投产，并以租赁设施在 2028 年先补产能。", impact: "AI 芯片瓶颈正从计算晶圆延伸至 HBM 封装，本土化投资将重塑美国先进内存供应链但产能释放仍需数年。", source: "Micron", url: "https://micron.gcs-web.com/node/51301/pdf", hot: true },
    { rank: 4, category: "政策", title: "OpenAI 禁止协助攻击广泛使用的密码系统", summary: "12 月 17 日生效的使用政策新增禁令，禁止用其服务开发或改进针对现实世界广泛部署密码学的攻击，包括实质推进此类攻击的数学工作。", impact: "能力边界开始覆盖尚未造成入侵的上游研究环节，密码分析的安全审查与正常学术研究之间需要更细的判定标准。", source: "OpenAI", url: "https://openai.com/policies/usage-policies/", hot: true },
    { rank: 5, category: "工具", title: "单个 LoRA 适配 Qwen4 三档推理", summary: "Hugging Face 训练一个 Qwen4-35B-A3B 编码适配器覆盖 low、high 和 xhigh，在相同解题率下使 SWE-bench Pro 每个成功样本少用 19%–33% 输出 token。", impact: "代理效率优化可被封装为轻量适配器，不必为每档推理强度维护独立模型，部署和切换成本更低。", source: "Hugging Face", url: "https://huggingface.co/blog/qwen4-harness-adapters", hot: true },
    { rank: 6, category: "工具", title: "Molmo 3 为 vLLM 补上分割与指点", summary: "Ai2 展示如何把 Molmo 3 的文本自由指点、坐标定位与图像分割接入 vLLM，并兼容其图像缓存和连续批处理。", impact: "视觉代理不再需要为细粒度定位绕开主流推理栈，机器人、界面操作和图像分析服务更容易规模化。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/molmo3-vllm", hot: true },
    { rank: 7, category: "工具", title: "Granite Switch 4.1.2 给闭源模型外挂技能", summary: "IBM 更新 8B 与 30B 决策适配器，并通过 MCP 让任意工具调用模型外包路由、澄清、幻觉检查和引用生成。", impact: "小模型可作为可替换的专业控制层辅助前沿模型，在不重训主模型的情况下降低成本并增强可审计性。", source: "IBM Granite / Hugging Face", url: "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2", hot: true },
    { rank: 8, category: "研究", title: "阿拉伯语提示让语音识别少错 19.9%", summary: "NVIDIA 在 6189 段 SADA 音频上发现，用阿拉伯语而非英语下达相同转写要求，可使 Nemotron 3.5 Transcribe 的词错误率降低 19.9%。", impact: "多语模型的提示语言本身会显著影响输出文字系统与准确率，评测和生产模板都应按目标语言做成对实验。", source: "NVIDIA / Hugging Face", url: "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts" },
    { rank: 9, category: "安全", title: "代理紧急停机缺的不是开关而是证据链", summary: "新论文指出受害服务常能看到危害却无法把充分证据及时交给可停机方，并提出私密报告通道与跨来源事件清算中心。", impact: "监管若只要求 kill switch 而不建设发现、归因和升级机制，长周期代理事故仍可能错过最佳干预窗口。", source: "arXiv", url: "https://arxiv.org/abs/2612.29291" },
    { rank: 10, category: "研究", title: "上下文压缩会让编码代理原地死循环", summary: "研究在六个公开代理框架中复现自诱导活锁，极端测试曾无结果消耗 1.32 亿输入 token，监控器在 48 个循环测试中全部及时停止。", impact: "长任务可靠性不仅取决于模型，摘要策略和循环检测也是代理基础设施必须独立验证的安全组件。", source: "arXiv", url: "https://arxiv.org/abs/2612.29384" }
  ]
};

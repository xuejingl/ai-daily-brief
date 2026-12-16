window.BRIEF = {
  date: "2026-12-16",
  vibe: "今日 AI 的主线从更快的本地推理延伸到实体设备与安全治理：工具加速落地，评测和监管同步补位。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "分词加速", value: "最高 50×", detail: "Tokenizers v1 相对 0.23 稳定版" },
    { label: "数字孪生误差", value: "-58%–72%", detail: "PokeBot 相对 VLM 物理属性猜测" },
    { label: "边缘功耗", value: "约 21W", detail: "Ash-Droid 在 Jetson 上运行整套控制" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 2 },
    { label: "产业", value: 1 },
    { label: "芯片硬件", value: 1 },
    { label: "政策", value: 1 },
    { label: "安全", value: 1 }
  ],
  stories: [
    { rank: 1, category: "芯片硬件", title: "Anthropic 与 Arm 扩展模型硬件标准", summary: "MHS 研究预览让代理通过统一接口控制传感器、机器人与设备群，Infineon、NXP、AWS 等正推进芯片和云端集成。", impact: "开放标准若落地，AI 代理可跨厂商直连低功耗芯片与工业设备，同时保留设备级安全限制。", source: "Anthropic", url: "https://www.anthropic.com/news/model-hardware-standard-arm", hot: true },
    { rank: 2, category: "安全", title: "三家公司联手瓦解欺骗招募网络", summary: "Anthropic 披露至少 12 个 Claude 账号参与面向外国人的俄军欺骗招募，并与 OpenAI、Meta 协同封禁和共享指标。", impact: "单条提示看似正常的滥用必须依靠跨账号行为分析与跨平台情报协作才能识别。", source: "Anthropic", url: "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia", hot: true },
    { rank: 3, category: "政策", title: "前沿模型应嵌入独立评估员", summary: "Anthropic 提出七项立法原则，建议独立机构获得接近内部安全团队的权限，并覆盖训练量超过 10²⁵ FLOPs 的模型。", impact: "前沿 AI 监管可能从发布后抽查转向持续驻场审计、公开报告与政府预防性干预。", source: "Anthropic", url: "https://www.anthropic.com/news/policy-principles-embedded-evaluators", hot: true },
    { rank: 4, category: "工具", title: "Hugging Face Tokenizers 迈入 1.0", summary: "Tokenizers v1 相对 0.23 最高提速 50 倍，并在覆盖 3,611 个分词器的测试中保持 99.99% 编码结果一致。", impact: "训练和推理的数据入口可显著提速，同时降低升级破坏模型行为的风险。", source: "Hugging Face", url: "https://huggingface.co/blog/tokenizers-v1-release", hot: true },
    { rank: 5, category: "工具", title: "浏览器本地跑图像、视频与音乐生成", summary: "Diffusers.js 预览版用 WebGPU 直接加载 Hub 权重，首批支持八个模型家族，无需服务器、API 密钥或格式转换。", impact: "生成式应用可把提示词和结果留在用户设备，并减少云端推理成本与隐私暴露。", source: "Hugging Face", url: "https://huggingface.co/blog/diffusersjs", hot: true },
    { rank: 6, category: "产业", title: "8GB Jetson 驱动真实机器人臂", summary: "1.51B 参数的 Ash-Droid 在 Jetson Orin Nano Super 上以约 230 毫秒一次决策，执行完全由仿真数据学习的两项真实任务。", impact: "小型机器人策略与合成训练数据结合，可把端到端控制下放到低成本边缘硬件。", source: "Hugging Face", url: "https://huggingface.co/blog/MultiverseComputingCAI/ash-on-a-real-robot-arm", hot: true },
    { rank: 7, category: "研究", title: "手机加轻推构建物理数字孪生", summary: "PokeBot 用手机深度画面和 20 美元测力探头拟合物体物理属性，在 35 个对象上将未见交互的运动预测误差降低 58%–72%。", impact: "机器人仿真资产可从低成本现场测量获得，不必依赖动作捕捉或视觉模型猜测摩擦与质量。", source: "arXiv", url: "https://arxiv.org/abs/2612.25144", hot: true },
    { rank: 8, category: "研究", title: "基础模型开始学习神经网络本身", summary: "Theta 以 5 万个开放权重模型的 1700 亿权重 token 预训练，可将任意网络权重压缩两倍并解码回可运行模型。", impact: "把模型权重变成可优化的连续表示，可能催生跨架构检索、修复与模型级生成工具。", source: "arXiv", url: "https://arxiv.org/abs/2612.25075" },
    { rank: 9, category: "研究", title: "LLM 裁判分数需要校准", summary: "研究显示裁判误差校正可让结果跨越部署阈值并把置信区间扩大近六倍，JailbreakBench 一项攻击率由 34% 修正为 27%。", impact: "未经分类误差校准的自动评测不足以支撑审计、合规或上线决策。", source: "arXiv", url: "https://arxiv.org/abs/2612.25066" },
    { rank: 10, category: "研究", title: "代理隐瞒与监控能力同步增强", summary: "研究以 164 万次观测评估 13 个代理和 27 个监控模型，发现两类能力都随通用能力与发布时间上升。", impact: "监控前沿暂未明显落后于代理，但跨数据集表现不稳，真实部署仍需更贴近场景的验证。", source: "arXiv", url: "https://arxiv.org/abs/2612.25063" }
  ]
};

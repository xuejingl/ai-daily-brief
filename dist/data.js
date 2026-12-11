window.BRIEF = {
  date: "2026-12-11",
  vibe: "今日主线是 AI 智能体从堆数量转向可量化的协作、验证与研发闭环，同时开放数据、工程工具和专用算力继续降低落地门槛。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时核验" },
    { label: "研发过关率", value: "3.4%", detail: "Mini-Frontier-Lab 最佳 pass@1" },
    { label: "数学成绩", value: "21/42", detail: "FM-Pochi-32B 的 IMO 2026 得分" },
    { label: "审核调用", value: "少 9.5×", detail: "类型化工具计划对比大模型审核" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 2 },
    { label: "产业", value: 2 },
    { label: "政策", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "研究", title: "AI 研发智能体离“自我迭代”仍很远", summary: "Mini-Frontier-Lab 用 29 项长程任务复现大模型研发全流程，8 个前沿模型中最佳者达到专家门槛的 pass@1 仅 3.4%。", impact: "真实训练栈与连续交付把自主研发能力拉回可测量尺度，也揭示当前模型距完整递归改进仍有明显差距。", source: "arXiv", url: "https://arxiv.org/abs/2612.17333", hot: true },
    { rank: 2, category: "研究", title: "全开放 32B 模型达到 IMO 铜牌线", summary: "FM-Pochi-32B 在 IMO 2026 六题评测中获 21/42 分，并开放权重、数据、代码、中间检查点、推理轨迹与评分记录。", impact: "数学推理的高分首次与完整训练链透明度结合，为研究能力如何涌现提供了可复现实验对象。", source: "arXiv", url: "https://arxiv.org/abs/2612.17241", hot: true },
    { rank: 3, category: "研究", title: "多智能体沟通只有在信息分散时更值钱", summary: "Hugging Face 对照等 token 预算发现，事实转发协议在 HiddenBench 达 95.9%，而同质信息下辩论等方案不及独立投票。", impact: "团队智能体不应默认“多聊就更强”，协作协议要围绕互补信息、成本基线和并行延迟设计。", source: "Hugging Face", url: "https://huggingface.co/blog/training-swarms-part-2", hot: true },
    { rank: 4, category: "研究", title: "类型化计划让工具智能体少依赖大模型审核", summary: "JEV 架构让 4B 规划器写出带类型与风险标签的中间表示，在 BFCL 上以少 9.5 倍审核调用接近大型审核系统。", impact: "把确定性结构与按需升级结合，可同时降低工具调用的成本、伤害率和审核模型幻觉风险。", source: "arXiv", url: "https://arxiv.org/abs/2612.17231" },
    { rank: 5, category: "工具", title: "hf-s3ream 把 PB 级 S3 数据流式搬进 Hub", summary: "新工具以自适应并发直接在内存中复制数据，一次实测用 5 小时 40 分迁移 1,017 TiB、1,170 万个文件并完成核验。", impact: "超大训练资产迁移从自建管线变成可观测、可恢复且能预估成本的标准化作业。", source: "Hugging Face", url: "https://huggingface.co/blog/hf-s3ream", hot: true },
    { rank: 6, category: "产业", title: "英伟达公开 Nemotron 训练数据地图", summary: "Nemotron 3 与 3.5 覆盖的七个模型已有 72 个训练数据集公开，包含预训练语料、SFT 数据与强化学习提示环境。", impact: "开放模型竞争正从只发权重推进到披露数据配方，让复现、审计和二次训练更有抓手。", source: "NVIDIA / Hugging Face", url: "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models", hot: true },
    { rank: 7, category: "产业", title: "Astra 把汽车设计接入多智能体工程闭环", summary: "OpenAI 与马自达让 Astra 自主改造零件、运行仿真并协同优化整车，模拟中将碰撞吸能近乎翻倍并找到预计减阻 8% 的设计。", impact: "生成式 AI 正跨过概念草图，进入受物理约束、可验证且直接连接工业软件的工程流程。", source: "OpenAI", url: "https://openai.com/index/mazda-openai-automotive-design-astra/" },
    { rank: 8, category: "政策", title: "欧盟 AI 办公室开放有害操纵评测记录", summary: "欧盟委托研究覆盖 19 个基准与 10 类操纵风险，首批 16 项评测已按统一格式公开运行细节和轨迹。", impact: "监管评测从只公布总分走向可审计、可复现的逐次记录，模型合规比较将更透明。", source: "Hugging Face / EU AI Office", url: "https://huggingface.co/blog/evaleval-eu-ai-office" },
    { rank: 9, category: "芯片", title: "新 Olmo 用 TPU 把开放训练算力压低约七成", summary: "Ai2 与 Google Cloud 以 3,072 颗 TPU v4 训练 726 亿参数 MoE 模型，初测以约少 70% 算力追平或超过 Olmo 3 32B。", impact: "开放模型配方跨越 PyTorch 与 JAX/TPU 栈，显示软硬件协同能显著降低前沿训练成本。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/google-cloud-neurips" },
    { rank: 10, category: "工具", title: "TranscribePsy2 把 25 语种识别装进手机", summary: "开源 6.27 亿参数模型覆盖 25 种欧洲语言，在 Open ASR Leaderboard 全部测试集上优于同尺寸 Parakeet，并提供 GGUF 与 GPU 版本。", impact: "高质量多语种语音识别继续向端侧下沉，让离线、隐私敏感和低成本场景更易部署。", source: "Hugging Face / Tether AI", url: "https://huggingface.co/blog/qvac/transcribepsy2" }
  ]
};

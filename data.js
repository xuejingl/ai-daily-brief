window.BRIEF = {
  date: "2026-12-10",
  vibe: "今日主线是 AI 从更会生成转向更会协作、验证与落地：研究智能体开始量化团队效率，产业工具则把模型推进汽车工程、端侧语音和新一代算力。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时核验" },
    { label: "协作通过率", value: "38.7%", detail: "Cooperation Bench 最佳可靠成绩" },
    { label: "训练节省", value: "约 70%", detail: "新 Olmo 对比 32B 训练算力" },
    { label: "能效跃升", value: ">10×", detail: "Vera Rubin 智能体吞吐/瓦代际增幅" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 2 },
    { label: "产业", value: 1 },
    { label: "政策", value: 1 },
    { label: "芯片", value: 2 }
  ],
  stories: [
    { rank: 1, category: "产业", title: "Astra 把汽车工程带进多智能体时代", summary: "OpenAI 与马自达让 Astra 自主改造零件、运行仿真并协同优化整车，模拟中将碰撞吸能近乎翻倍，并找到预计减阻 8% 的设计。", impact: "生成式 AI 正跨过概念草图，进入受物理约束、可验证且直接连接工业软件的工程闭环。", source: "OpenAI", url: "https://openai.com/index/mazda-openai-automotive-design-astra/", hot: true },
    { rank: 2, category: "研究", title: "办公智能体会用工具，却不懂找人协作", summary: "Cooperation Bench 用 75 项实时办公任务、11 类服务和 287 个工具测试 22 个模型，最佳模型可靠完成率仅 38.7%。", impact: "企业智能体的核心瓶颈已从点工具升级为会询问、会等待、会告知的组织协作能力。", source: "arXiv", url: "https://arxiv.org/abs/2612.15271", hot: true },
    { rank: 3, category: "芯片", title: "Vera Rubin 首秀 MLPerf 智能体能效提升逾 10 倍", summary: "英伟达称 Vera Rubin 横扫 MLPerf Training v6.1，并在 Endpoints 智能体负载上实现相对 GB300 超过 10 倍的吞吐/瓦提升。", impact: "算力竞争的评价轴正从峰值性能转向能在固定电力预算内完成多少真实智能体工作。", source: "NVIDIA", url: "https://blogs.nvidia.com/blog/mlperf-training-endpoints-vera-rubin/", hot: true },
    { rank: 4, category: "政策", title: "欧盟 AI 办公室开放有害操纵评测记录", summary: "欧盟委托的研究覆盖 19 个基准与 10 类操纵风险，首批 16 项评测已按统一格式公开运行细节和轨迹。", impact: "监管评测从只公布总分走向可审计、可复现的逐次运行记录，模型合规比较将更透明。", source: "Hugging Face / EU AI Office", url: "https://huggingface.co/blog/evaleval-eu-ai-office", hot: true },
    { rank: 5, category: "芯片", title: "新 Olmo 用 3,072 颗 TPU 训练 14 万亿 token", summary: "Ai2 与 Google Cloud 以 TPU v4 训练 726 亿参数 MoE 模型，单 token 激活 41 亿参数，初测用约少 70% 算力追平或超过 Olmo 3 32B。", impact: "开放模型配方跨越 PyTorch 与 JAX/TPU 栈，说明软硬件协同正显著压低大模型训练门槛。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/google-cloud-neurips", hot: true },
    { rank: 6, category: "研究", title: "“漏洞会传染”成为超级智能审计信号", summary: "D² Test 让较弱模型从候选证明迁移技巧；若多个无关难题异常通过验证器，便提示共享漏洞而非真正推理在传播。", impact: "与其要求另一个 AI 直接识别未知作弊，不如检测作弊跨任务扩散的后果，为超人类成果提供新审计路径。", source: "arXiv", url: "https://arxiv.org/abs/2612.15466" },
    { rank: 7, category: "研究", title: "多智能体科研加速呈现幂律，但未必省算力", summary: "MARS 框架把自主研究拆成持续学习、想法多样性和团队加速三项，并发现调优后的单智能体通常更具算力效率。", impact: "增加智能体数量可以缩短探索时间，却会付出通信与重复计算成本，团队规模需要按任务结构设计。", source: "arXiv", url: "https://arxiv.org/abs/2612.15488" },
    { rank: 8, category: "研究", title: "PESTO 从论文决策链训练科研指导模型", summary: "PESTO 将论文拆成找缺口、提方法、做实验和解读结果等短任务，对 270 亿参数模型进行 SFT 与强化学习后提升开放式研究表现。", impact: "从完整论文提炼可评分的中间决策，为训练会提出并验证研究路线的模型提供了可扩展监督。", source: "arXiv", url: "https://arxiv.org/abs/2612.15445" },
    { rank: 9, category: "工具", title: "TranscribePsy2 把 25 语种识别装进手机", summary: "开源 6.27 亿参数模型覆盖 25 种欧洲语言，在 Open ASR Leaderboard 的全部测试集上优于同尺寸 Parakeet，并提供 GGUF 与 GPU 运行版本。", impact: "高质量多语种语音识别继续向端侧下沉，让离线、隐私敏感和低成本场景更易部署。", source: "Hugging Face / Tether AI", url: "https://huggingface.co/blog/qvac/transcribepsy2" },
    { rank: 10, category: "工具", title: "Phonon 以 4,000 万参数扩展到 15 种语言", summary: "Phonon 新增十种语言，单语模型可在手机和浏览器 CPU 离线运行，并在九个新增语种的固定音色与克隆榜单上排名第一。", impact: "小型端侧语音模型正同时缩小延迟、隐私与语言覆盖缺口，让本地语音交互更实用。", source: "Hugging Face / Gradium", url: "https://huggingface.co/blog/phonon-15-languages" }
  ]
};

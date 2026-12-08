window.BRIEF = {
  date: "2026-12-08",
  vibe: "今日主线是基础设施自我优化与智能体可靠性：一边追求近十倍推理加速，一边补上记忆漂移、安全验证和后量子连接的工程短板。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时核验" },
    { label: "自优化提速", value: "10.17×", detail: "Armil 八 GPU 服务吞吐" },
    { label: "推理解码", value: "9.9×", detail: "LoopMax 平均加速" },
    { label: "记忆失效", value: "约 1/4", detail: "界面漂移后的陈旧条目" }
  ],
  categories: [
    { label: "研究", value: 6 },
    { label: "工具", value: 2 },
    { label: "产业", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "Hugging Face 为 SSH 接入后量子保护", summary: "Hugging Face 宣布 12 月 9 日轮换 Hub、Spaces 与 Jobs 的 SSH 主机密钥，并启用 ML-KEM 混合密钥交换和可选 ML-DSA 用户密钥。", impact: "依赖 Git SSH 的开发者和 CI 需提前更新 known_hosts；这也是主流 AI 平台把后量子密码迁移落到生产链路的明确信号。", source: "Hugging Face", url: "https://huggingface.co/blog/ssh-post-quantum", hot: true },
    { rank: 2, category: "研究", title: "AI 开始验证式改写自己的运行栈", summary: "Armil 让 DeepSeek V4.1 Flash 在八 GPU 上连续改进自身执行栈，经独立算子验证后迭代 11 个版本，吞吐提升 10.17 倍。", impact: "递归自优化若配套独立数值验证，可把模型能力转成持续基础设施红利，同时避免错误内核污染后续基线。", source: "arXiv", url: "https://arxiv.org/abs/2612.11567", hot: true },
    { rank: 3, category: "产业", title: "Millennium 扩大部署 ChatGPT 与 Codex", summary: "OpenAI 与投资机构 Millennium 达成多年协议，扩大 ChatGPT 和 Codex 使用范围，并继续由 OpenAI 工程师与其团队协作。", impact: "头部金融机构正从单点试用转向模型、编码智能体与专家服务打包采购，企业 AI 落地更偏长期平台化。", source: "OpenAI", url: "https://openai.com/index/millennium-expands-openai-access", hot: true },
    { rank: 4, category: "芯片", title: "美国芯片扩产卡在人才与电力", summary: "英伟达供应链圆桌指出，美光计划投入逾 2500 亿美元、建设最多六座内存晶圆厂并创造逾 9 万个岗位，但行业到 2030 年仍可能缺 6.7 万名工人。", impact: "AI 芯片本土化不只是建厂问题，电网建设周期和技能人才缺口可能成为比设备更慢的产能瓶颈。", source: "NVIDIA", url: "https://blogs.nvidia.com/blog/reindustrializing-america-advanced-semiconductors-supply-chains/", hot: true },
    { rank: 5, category: "研究", title: "电脑智能体学会先判断哪一步更值", summary: "Action Decision Models 用带前瞻的教师比较候选动作，令三项网页基准平均成功率提升逾 5%，OSWorld-Verified 达 60.1%。", impact: "智能体性能可从“生成更多动作”转向学习动作偏好，小型 400 万参数决策头还能以约少 40% 系统 FLOPs 匹配 40 亿参数解码器。", source: "arXiv", url: "https://arxiv.org/abs/2612.11711", hot: true },
    { rank: 6, category: "研究", title: "循环 Transformer 解码平均快 9.9 倍", summary: "LoopMax 复用目标模型权重和末轮 KV 缓存，在三种循环 Transformer、七项基准上把自回归解码平均加速 9.9 倍。", impact: "针对循环架构设计的草稿与跨深度验证，可缓解小参数模型因重复计算带来的时延劣势。", source: "arXiv", url: "https://arxiv.org/abs/2612.11533" },
    { rank: 7, category: "研究", title: "网页一改版，智能体记忆约四分之一过期", summary: "WebArena-Drift 发现界面和流程变化后约四分之一旧记忆被判定陈旧；定向重探索的 MemoryRepair 能恢复更多任务收益。", impact: "长期智能体不能只积累记忆，还要持续验证来源和修复失效经验，否则记忆会从资产变成误导。", source: "arXiv", url: "https://arxiv.org/abs/2612.11614" },
    { rank: 8, category: "工具", title: "Google 与 Kaggle 开办免费评测强化课", summary: "Google 和 Kaggle 开放五天 AI Evaluation Intensive 报名，以动手 codelab 教开发者为智能体建立系统化评测。", impact: "模型进入工作流后，评测正从发布前排行榜转为产品团队需要掌握的持续工程能力。", source: "Google", url: "https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-ai-evaluation-intensive-course-january-2027/" },
    { rank: 9, category: "研究", title: "便宜模型组合未必能套利", summary: "“AI 有效市场假说”在商业模型季度快照中观察到较小的组合套利空间，并发现不同模型错误高度集中、专业化有限。", impact: "即使训练数据与架构不同，市场竞争也可能把模型推向相似能力边界，组合系统仍需防范共同失败。", source: "arXiv", url: "https://arxiv.org/abs/2612.11677" },
    { rank: 10, category: "研究", title: "英伟达集中发布开放科研模型", summary: "英伟达在 NeurIPS 展示一批面向更快智能体、机器人与气候科学的研究成果和开放模型。", impact: "芯片厂商正用开放模型和完整研究栈拉动加速硬件生态，而不再只提供底层算力。", source: "NVIDIA", url: "https://blogs.nvidia.com/blog/neurips-open-models-research/" }
  ]
};

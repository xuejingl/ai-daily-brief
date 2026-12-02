window.BRIEF = {
  date: "2026-12-02",
  vibe: "今日 AI 前沿同时向更快推理、更开放智能体与更贴近真实用户结果的评测推进，硬件、工具链和治理都在补齐落地短板。",
  metrics: [
    { label: "精选动态", value: "10", detail: "近 24–48 小时一手来源" },
    { label: "推理速度", value: "2,200", detail: "Ergo 每秒输出 token" },
    { label: "网页任务", value: "46.0%", detail: "MolmoWeb 2 完成率" },
    { label: "语言落差", value: "17 分", detail: "语音智能体准确率差" }
  ],
  categories: [
    { label: "研究", value: 3 },
    { label: "工具", value: 3 },
    { label: "产业", value: 2 },
    { label: "政策", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "芯片", title: "Trainium3SR 用 SRAM 加速解码", summary: "AWS 发布 Trainium3SR，将 Trainium3 与专用 SRAM 芯片配合，使 Ergo 推理最高达到每秒 2,200 个输出 token。", impact: "把预填充与解码交给不同芯片，显示云厂商正用异构内存架构直接压缩大模型推理延迟。", source: "Amazon", url: "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip", hot: true },
    { rank: 2, category: "产业", title: "OpenAI 与 AWS 扩大网络安全合作", summary: "符合条件的 Bedrock 客户可使用 GPT-6 Cyber 等模型，OpenAI 同时提供最高 2,500 万美元 AWS 抵扣与联合工程支持。", impact: "前沿安全模型正从独立产品变成云平台能力，采购、部署与漏洞处置流程会进一步合流。", source: "OpenAI", url: "https://openai.com/index/openai-aws-reinvent-2026/", hot: true },
    { rank: 3, category: "研究", title: "CellGemma 虚拟预测细胞药物反应", summary: "Google DeepMind 开放 E4B 生物模型 CellGemma，用近 2 万个基因专用 token 预测细胞对药物等干预的响应。", impact: "单工作站可运行的大规模虚拟筛选，有望更早淘汰无效方案并降低癌症药物发现的实验成本。", source: "Google DeepMind", url: "https://deepmind.google/models/gemma/cellgemma/", hot: true },
    { rank: 4, category: "工具", title: "MolmoWeb 2 开放视觉网页智能体全栈", summary: "Ai2 发布 4B 至 27B 模型、训练数据与代码，27B 在 Odysseys 复杂浏览任务上完整完成率达 46.0%。", impact: "开放权重加上可复现强化学习配方，让团队能在自己的站点和流程上继续训练浏览智能体。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/molmoweb2", hot: true },
    { rank: 5, category: "工具", title: "多语言评测揭开语音智能体落差", summary: "EVA-Multilingual 覆盖 213 个企业场景与 9 种语言，六套系统在非英语准确率上平均比英语低 17 分。", impact: "只看英语分数会系统性高估全球部署质量，产品验收需要逐语言测试工具调用、数字与专名处理。", source: "Hugging Face / ServiceNow", url: "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual", hot: true },
    { rank: 6, category: "工具", title: "CUGA 不换模型也能翻倍多跳成功率", summary: "IBM 仅调整工具筛选、逐步函数调用与答案管线，就让 GPT-OSS-120B 的 VAKRA 多跳成功率由 19% 升至 52.8%。", impact: "企业智能体的性能瓶颈常在编排层，配置化改造可比换模型更低成本且更易回归测试。", source: "Hugging Face / IBM", url: "https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra" },
    { rank: 7, category: "政策", title: "美国更新远程算力出口合规指引", summary: "美国商务部 BIS 更新 FAQ，说明数据中心向境外客户提供受控先进计算资源时的授权要求。", impact: "AI 算力出口管制正从实体芯片延伸到远程访问，云服务商必须把客户、地点与用途核验嵌入交付。", source: "U.S. BIS", url: "https://www.bis.gov/media/documents/faq-12.1.2026.pdf", hot: true },
    { rank: 8, category: "研究", title: "Freehand 让强模型少受编排框架束缚", summary: "微软研究称简化为 shell、记忆与计量器后，Freehand 在 11 项设置中平均高 5.1 分、成本低 49%。", impact: "随着模型能力增强，固定提示、工具与压缩策略可能反成瓶颈，智能体框架需要让模型动态分配流程。", source: "arXiv", url: "https://arxiv.org/abs/2612.02442", hot: true },
    { rank: 9, category: "研究", title: "失败轨迹沉淀为机器人可复用技能", summary: "GigaEvo-Robotics 以进化搜索和成对回放迭代控制器，在 90 项 MIKASA-Robo-VLA 任务上达到 98.36% 成功率。", impact: "把失败、修复与技能库连续积累，可让长时机器人任务从一次性调参走向跨场景复用。", source: "arXiv", url: "https://arxiv.org/abs/2612.02290" },
    { rank: 10, category: "产业", title: "PickGap 把公平审计落到用户所得答案", summary: "研究发现 AAVE 用户在 15 个设置中都收到更差答案，其中 12 个设置的传统分数审计反而判定有利。", impact: "奖励模型治理不能只比较分数偏差，还要检查排序选择是否让不同群体实际获得不同质量的回答。", source: "arXiv", url: "https://arxiv.org/abs/2612.02240" }
  ]
};

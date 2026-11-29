window.BRIEF = {
  date: "2026-11-29",
  vibe: "周末 AI 焦点从模型规模转向可验证的智能体能力：记忆、工具执行、端云协同与芯片适配都在用更细的指标补齐可靠性。",
  metrics: [
    { label: "精选动态", value: "10", detail: "官方发布与论文原文" },
    { label: "记忆幻觉", value: "≤1.5%", detail: "TASK 十组实验上限" },
    { label: "在线智能体", value: "-26.3%", detail: "动态第一视角成功率差" },
    { label: "RTL 修复", value: "51/63", detail: "通过完整检查的运行" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 3 },
    { label: "芯片", value: 2 },
    { label: "政策", value: 1 }
  ],
  stories: [
    { rank: 1, category: "政策", title: "UNESCO 把人权置于 AI 治理中心", summary: "UNESCO 梳理隐私、歧视、表达自由与劳动权等风险，主张以人权影响评估贯穿 AI 全生命周期。", impact: "治理讨论从抽象伦理转向可审计的权利保障，为公共部门和企业部署提供更明确的问责框架。", source: "UNESCO", url: "https://www.unesco.org/en/articles/artificial-intelligence-and-human-rights-protecting-human-dignity-age-ai", hot: true },
    { rank: 2, category: "研究", title: "TASK 把智能体记忆写进激活与权重", summary: "TASK 将文本笔记、激活引导和可移除知识编辑绑定到同一地址，把十组模型与数据集的记忆忽略幻觉压到 1.5% 以下。", impact: "外部记忆不再只靠检索拼接，模型可按查询决定采用新记忆还是保留原知识。", source: "arXiv", url: "https://arxiv.org/abs/2611.34762", hot: true },
    { rank: 3, category: "工具", title: "ExtractBench Pro 专测文档长尾", summary: "新基准用 100 份合成真实文档评测 10 个编码智能体和 8 组抽取 API，最佳系统完整无错率仍不超过 61%。", impact: "结果揭示图表关系和文档特定定义仍是自动抽取瓶颈，也给成本与准确率选型提供统一标尺。", source: "arXiv", url: "https://arxiv.org/abs/2611.33791", hot: true },
    { rank: 4, category: "研究", title: "ZeroHero 从零训练 5000 万参数智能体", summary: "ZeroHero 用大模型成功轨迹预训练小智能体，再以 PPO 和推理对齐在三类多步环境中后训练。", impact: "不到 5000 万参数的专用智能体可在 WebShop 接近专家，并在部分环境超过示范策略，显著降低交互任务门槛。", source: "arXiv", url: "https://arxiv.org/abs/2611.34635", hot: true },
    { rank: 5, category: "工具", title: "知识库也能做“梯度下降”", summary: "Knowledge-Base Gradient Descent 根据问答误差提出结构编辑，重建知识库并只保留能降低损失的改动。", impact: "RAG 优化从调分块和提示词扩展到自动学习图谱模式与文档链接结构，但也暴露对训练问题分布过拟合的风险。", source: "arXiv", url: "https://arxiv.org/abs/2611.34841" },
    { rank: 6, category: "研究", title: "确定性编辑挑战 LLM 权重编程", summary: "FWSP 用探测、定位和闭式算子替代大模型优化器，盲路由准确率达到 83.3%，对照 27B 模型为 33.3%。", impact: "一部分模型编辑可被可复现的代数流程取代，减少额外推理成本并更清楚地标出需要 LoRA 的能力边界。", source: "arXiv", url: "https://arxiv.org/abs/2611.34612" },
    { rank: 7, category: "研究", title: "EgoUseBench 考验动态第一视角智能体", summary: "基准从 74 小时真实第一视角录像构建 693 个任务，要求智能体随观察、用户要求和网页状态变化调整行动。", impact: "在线场景平均成功率比明确指令的电脑操作低 26.3%，说明穿戴式智能体的核心难题是持续校准意图而非单次识别。", source: "arXiv", url: "https://arxiv.org/abs/2611.34466" },
    { rank: 8, category: "工具", title: "JOVE ICE 让 AI 眼镜按意图分流", summary: "框架在眼镜、手机边缘端与云之间动态路由任务，使首 token 时间减少约 13%、token 用量降低逾 11%。", impact: "超过 30% 的简单设备控制可留在本地执行，为可穿戴智能体降低延迟、云成本和隐私暴露。", source: "arXiv", url: "https://arxiv.org/abs/2611.33735" },
    { rank: 9, category: "芯片", title: "REFORGE 用多重验证修 RTL", summary: "REFORGE 把语法、仿真、形式验证、安全扫描及功耗性能面积分析串成闭环，使通过完整检查的 CirFix 运行从 32/63 升至 51/63。", impact: "单看测试台会把修复量夸大 3.9 倍，芯片设计智能体必须保留逐阶段证据才能进入工程流程。", source: "arXiv", url: "https://arxiv.org/abs/2611.33748", hot: true },
    { rank: 10, category: "芯片", title: "Trainium3 跑通 LTX-2.5 声画生成", summary: "Hugging Face 用 32 个 NeuronCore 在约 22–23 秒内生成 10 秒、2048×1024 的带声视频。", impact: "专用加速器已能通过张量与序列并行承接高分辨率多模态生成，为 GPU 之外的推理部署增加可验证路线。", source: "Hugging Face", url: "https://huggingface.co/blog/video-trainium3" }
  ]
};

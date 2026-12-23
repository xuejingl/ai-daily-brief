window.BRIEF = {
  date: "2026-12-23",
  vibe: "今日 AI 的主线是“把更强模型接入更可靠的系统”：能力继续上扬，但验证、缓存、监控与隐私边界决定它能否真正落地。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "编译器查错成本", value: "低 78%", detail: "FARM 每个有效缺陷成本对比基线" },
    { label: "多代理首字延迟", value: "快 2.92×", detail: "AttuneKV 对比完整预填充" },
    { label: "数据中心省词元", value: "37–81%", detail: "StateBundle 每回合总用量降幅" }
  ],
  categories: [
    { label: "政策", value: 2 },
    { label: "工具", value: 2 },
    { label: "研究", value: 3 },
    { label: "行业", value: 2 },
    { label: "芯片硬件", value: 1 }
  ],
  stories: [
    { rank: 1, category: "行业", title: "Claude Opus 5.6 与 Sonnet 5.6 上线", summary: "Anthropic 发布两款新模型，主打编码、分析与视觉空间能力，并让 Sonnet 5.6 成为免费版默认模型。", impact: "前沿能力向日常用户下沉的同时，高风险生物、密码学与预训练研究被更严格地分类拦截。", source: "Anthropic", url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6", hot: true },
    { rank: 2, category: "工具", title: "FARM 让代理低成本追编译器漏洞", summary: "FARM 将代理推理与 CPU 验证解耦，项目累计提交 218 个真实缺陷，其中 156 个获确认。", impact: "在确定性执行反馈下，合理调度比单纯堆高价模型更能扩大软件测试产出。", source: "arXiv", url: "https://arxiv.org/abs/2612.37731", hot: true },
    { rank: 3, category: "工具", title: "长链编码任务仍卡住前沿模型", summary: "DeepSWE-Pro 收录 227 个跨需求仓库任务，九款前沿模型在统一脚手架下最高 pass@1 仅 49.78%。", impact: "逐项测试通过不等于整体正确，编码代理需要显式处理共享约束与需求间依赖。", source: "arXiv", url: "https://arxiv.org/abs/2612.37611", hot: true },
    { rank: 4, category: "芯片硬件", title: "AttuneKV 加速多代理上下文交接", summary: "AttuneKV 按接收方需求重算并保留 KV 缓存，在 12,288 输入词元下将首字延迟缩短至完整预填充的约三分之一。", impact: "多代理系统可同时降低显存与等待时间，长消息协作不必反复完整计算上下文。", source: "arXiv", url: "https://arxiv.org/abs/2612.37607", hot: true },
    { rank: 5, category: "研究", title: "VoxWM 用显式体素记住开放世界", summary: "VoxWM 以全局体素图分离空间记忆、物理演化与渲染，长程重访误差降低 76%–81%。", impact: "世界模型把持久状态放到可读写外部存储后，更容易保持编辑结果并避免视频式滚动漂移。", source: "arXiv", url: "https://arxiv.org/abs/2612.37697", hot: true },
    { rank: 6, category: "研究", title: "机器人规划学会及时停算", summary: "RAP 用预测误差估计搜索分辨率，12 组闭环测试平均减少 29% 世界模型评估且维持相近成功率。", impact: "继续搜索并不总会带来更好动作，误差感知的早停可同时节省算力并降低过度优化风险。", source: "arXiv", url: "https://arxiv.org/abs/2612.37619", hot: true },
    { rank: 7, category: "研究", title: "CUDA 优化代理先把量尺校准", summary: "Lightspeed 用锁定 GPU 时钟、配对统计检验与高精度参考验证，在 14 个问题上平均比 PyTorch 快 4.24 倍。", impact: "自我改进系统若不先约束评测漂移，微小性能收益很可能只是噪声或测量漏洞。", source: "arXiv", url: "https://arxiv.org/abs/2612.37458", hot: true },
    { rank: 8, category: "行业", title: "数据中心代理先压缩故障证据", summary: "StateBundle 为跨设施与 IT 遥测构建因果证据包，在 72 个任务上减少 37.4%–80.9% 词元并提升成功率。", impact: "运维代理不必吞下全部遥测，围绕根因筛选非冗余证据能同时改善成本和判断质量。", source: "arXiv", url: "https://arxiv.org/abs/2612.37361" },
    { rank: 9, category: "政策", title: "代理作恶监控转向实时拦截", summary: "研究训练逐步判定的开源监控器，其中 Qwen3.8-27B 方案以约十四分之一成本超过 GPT-5.6 Sol。", impact: "监督若等任务结束才报警已太晚，低延迟逐步监控可在伤害发生前介入。", source: "arXiv", url: "https://arxiv.org/abs/2612.37493" },
    { rank: 10, category: "政策", title: "聊天隐私风险不只属于用户", summary: "DRIP 在 WildChat-4.8M 中发现大量对话涉及未在场第三方，并标出逾 37 万条可直接识别的第三方注释。", impact: "聊天代理治理需要保护被谈论却未同意参与的人，风险审计不能只围绕提问者展开。", source: "arXiv", url: "https://arxiv.org/abs/2612.37647" }
  ]
};

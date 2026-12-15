window.BRIEF = {
  date: "2026-12-15",
  vibe: "今日 AI 的主线是把更强模型接入真实工作流，同时用可审计评测、边缘协同与硬件约束补上可靠落地的缺口。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "机器人调用", value: "-7×", detail: "AtomHarness 达到同等成功率所需 LLM 调用" },
    { label: "本地吞吐", value: "+75%", detail: "BigRabbit 相对最快开源基线最高增益" },
    { label: "工程合格", value: "31%", detail: "AI 生成 PCB 满足全部专业标准的比例" }
  ],
  categories: [
    { label: "研究", value: 6 },
    { label: "工具", value: 1 },
    { label: "产业", value: 1 },
    { label: "公告", value: 1 },
    { label: "芯片政策", value: 1 }
  ],
  stories: [
    { rank: 1, category: "公告", title: "DeepSeek V4.1 Flash 1214 上线", summary: "新版已覆盖网页、App 与 API，保持原调用方式和价格，并强化并行工具调用、编码与电脑操作。", impact: "前沿模型竞争正从单项分数转向端到端任务时间与可执行性。", source: "DeepSeek", url: "https://api-docs.deepseek.com/updates/#deepseek-v41-flash-1214-update", hot: true },
    { rank: 2, category: "产业", title: "Cloudflare 托管新版 DeepSeek", summary: "Workers AI 新增 552B MoE 模型，每个 token 激活 8B–16B 参数，并支持视觉、并行函数调用和 100 万 token 上下文。", impact: "开发者无需自建集群即可把长上下文多模态代理部署到边缘平台。", source: "Cloudflare", url: "https://developers.cloudflare.com/changelog/post/2026-12-14-deepseek-v4.1-flash-1214-workers-ai/", hot: true },
    { rank: 3, category: "芯片政策", title: "美参议员要求堵住高端 AI 芯片转运", summary: "两党四名参议员要求商务部在 12 月 17 日听证前说明阻止先进美国 AI 芯片大规模转运的具体措施。", impact: "出口管制焦点正从许可规则转向云伙伴、数据中心与实际流向的执行审查。", source: "美国参议员 Andy Kim", url: "https://www.kim.senate.gov/press_release/ahead-of-public-testimony-senator-kim-and-colleagues-call-on-lutnick-to-take-action-to-prevent-diversion-of-advanced-ai-chips/", hot: true },
    { rank: 4, category: "研究", title: "机器人把 LLM 留给规划与救场", summary: "AtomHarness 将任务拆成可验证原子动作，在 LIBERO-PRO 匹配强基线时只需七分之一 LLM 调用和约八十分之一输入 token。", impact: "具身智能可把连续控制交给专用模块，显著降低代理系统的延迟与成本。", source: "arXiv", url: "https://arxiv.org/abs/2612.22959", hot: true },
    { rank: 5, category: "工具", title: "消费级 GPU 跑 MoE 吞吐提升 75%", summary: "BigRabbit 动态平衡专家缓存与请求状态，在 35B–320B 模型上最高达到 Strata 的 1.75 倍解码吞吐。", impact: "本地多代理服务的瓶颈可通过批量大小与显存在线调度缓解，而不必更换模型。", source: "arXiv", url: "https://arxiv.org/abs/2612.22935", hot: true },
    { rank: 6, category: "研究", title: "多代理自动完成 139 轮模型训练", summary: "Zevo 在 14 次运行中消耗 3,224 GPU 小时，让七个起始模型的留出集表现平均提高 11.79 个百分点。", impact: "模型研发开始具备可持续自迭代能力，但算力预算与独立评测仍是落地门槛。", source: "arXiv", url: "https://arxiv.org/abs/2612.22933", hot: true },
    { rank: 7, category: "研究", title: "AI 画电路板：能连通，不等于能用", summary: "DeepPCB 的 672 个布局中 97% 通过自动设计规则检查，但仅 31% 满足全部电气与热设计标准。", impact: "专业工程代理需要领域约束评测，通用格式检查会严重高估可交付质量。", source: "arXiv", url: "https://arxiv.org/abs/2612.22897", hot: true },
    { rank: 8, category: "研究", title: "前沿代理仍不会可靠审计训练环境", summary: "RSI-Audit 中最佳系统在 40 个长程软件环境上的 Pass@1 为 57.5%，且每次审计成本约 111 美元。", impact: "自动生成基准与奖励环境若缺少独立审计，可能把错误信号持续放大到自我改进流程。", source: "arXiv", url: "https://arxiv.org/abs/2612.22670" },
    { rank: 9, category: "研究", title: "4B 边缘模型协同胜过 32B 方案", summary: "FRAME 用共享事实记忆和执行调度，将 MAP-THOR 任务完成率从 63.91% 提至 90.97%，并在多项基准超过 32B 方法。", impact: "多机器人协作可通过上下文压缩与资源仲裁减少对云端大模型的依赖。", source: "arXiv", url: "https://arxiv.org/abs/2612.22655" },
    { rank: 10, category: "研究", title: "世界模型走到哪就生成到哪", summary: "JiT-World 让编码代理用 3D 盒与程序描述空间意图，再由流式视频模型按需渲染并保持交互状态。", impact: "显式世界状态与视频生成的分工，为持续可探索的互动环境提供了轻量接口。", source: "arXiv", url: "https://arxiv.org/abs/2612.22951" }
  ]
};

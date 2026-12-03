window.BRIEF = {
  date: "2026-12-03",
  vibe: "今日 AI 前沿一边把多模态能力压进端侧与机器人，一边用更扎实的评测、工作流安全和量子后密码迁移补齐落地底座。",
  metrics: [
    { label: "精选动态", value: "10", detail: "近 24–48 小时一手来源" },
    { label: "深度评测", value: "83.0", detail: "Molmo 3 8B 得分" },
    { label: "安全命中", value: "87%", detail: "NightFalcon 确认漏洞率" },
    { label: "前沿需求", value: "3.5×", detail: "企业用户周请求增长" }
  ],
  categories: [
    { label: "研究", value: 4 },
    { label: "工具", value: 2 },
    { label: "产业", value: 2 },
    { label: "政策", value: 1 },
    { label: "芯片", value: 1 }
  ],
  stories: [
    { rank: 1, category: "工具", title: "Molmo 3 开放 3D 视觉全栈", summary: "Ai2 发布 4B、8B 开放权重模型及数据与训练代码，统一深度、表面方向、3D 定位和具身推理能力。", impact: "开放模型在 Depth-Eval 达 83.0 分，让机器人、AR 与三维重建获得可定制的空间感知底座。", source: "Hugging Face / Ai2", url: "https://huggingface.co/blog/allenai/molmo3", hot: true },
    { rank: 2, category: "产业", title: "NightFalcon 跨服务追踪业务漏洞", summary: "Intuit 与 OpenAI 开源安全智能体 NightFalcon，用代码图、业务规则和多智能体对抗复核复杂工作流。", impact: "其 87% 发现被确认并修复，说明带业务上下文的智能体可把跨仓库逻辑漏洞审查变成常规流程。", source: "OpenAI / Intuit", url: "https://openai.com/business/customer-stories/intuit", hot: true },
    { rank: 3, category: "芯片", title: "IGX Thor 获机器人安全认证", summary: "NVIDIA 宣布 IGX Thor 机器人芯片获 TÜV Rheinland 安全认证，并发布 GR00T 2 与 Alpamayo 2 Edge 开放模型。", impact: "安全认证芯片、边缘模型与仿真训练栈合流，降低机器人从实验室进入工厂的合规和集成门槛。", source: "NVIDIA", url: "https://blogs.nvidia.com/blog/gtc-washington-dc-rev-lebaredian/", hot: true },
    { rank: 4, category: "工具", title: "VisionPsy2 把 VLM 压到 5 亿参数", summary: "Tether AI Research 发布 850M 与 490M 端侧视觉语言模型，后者在手机上约 2.9 秒响应、占用 0.8GB 内存。", impact: "小模型保留多图和多轮能力，推动视觉助手在无云端依赖的移动设备上实时运行。", source: "Hugging Face / QVAC", url: "https://huggingface.co/blog/qvac/visionpsy2-blog", hot: true },
    { rank: 5, category: "产业", title: "企业前沿模型请求增长 3.5 倍", summary: "OpenAI 研究显示 4 月至 11 月企业活跃用户每周前沿推理模型请求增至 3.5 倍，总请求仅增至 1.4 倍。", impact: "技术岗位和能力提升更大的部门采用更快，表明企业采购正从调用量转向高难度任务价值。", source: "OpenAI Economic Research", url: "https://openai.com/index/the-demand-for-frontier-intelligence", hot: true },
    { rank: 6, category: "政策", title: "八家科技公司推动后量子迁移", summary: "Amazon、Anthropic、Apple、Google、Microsoft、OpenAI 等联合支持美国政府加速采用 NIST 后量子密码标准。", impact: "跨平台同步表态把后量子迁移从长期规划推向基础设施行动，AI 服务商需提前盘点加密依赖与数据寿命。", source: "OpenAI 联合声明", url: "https://openai.com/index/joint-statement-post-quantum-cryptography", hot: true },
    { rank: 7, category: "研究", title: "GPL 让桌面智能体真正看屏幕", summary: "Grounded Policy Learning 用反事实屏幕状态训练智能体，令 Qwen3.5-9B 的 OSWorld-Verified 成功率由 37.6% 升至 48.0%。", impact: "针对“凭任务猜动作”而非读取界面的弱点训练，可减少桌面自动化中合理但脱离当前状态的误操作。", source: "arXiv", url: "https://arxiv.org/abs/2612.04357", hot: true },
    { rank: 8, category: "研究", title: "SpatialDarwin 自动进化空间推理流程", summary: "研究让视觉语言智能体自行进化提示、工具与代码，以少 12 倍以上 token 接近专家流程在 MMSI-Bench 的成绩。", impact: "冻结模型也能靠自动发现多视角匹配和光流工具补强空间推理，降低人工编排成本。", source: "arXiv", url: "https://arxiv.org/abs/2612.04338" },
    { rank: 9, category: "研究", title: "AfterMath 一秒预测 21 帧三维运动", summary: "AfterMath 复用视频扩散骨干，以单次前向计算预测人类或机器人动作后的三维点轨迹，无需迭代去噪。", impact: "更快的动作条件世界预测可让多种机器人在执行前模拟物体运动，并从人类手势迁移操作意图。", source: "arXiv", url: "https://arxiv.org/abs/2612.04328", hot: true },
    { rank: 10, category: "研究", title: "LLM 裁判会被可见答案带偏", summary: "对 19,269 道可执行验证的金融问答测试发现，裁判看到参考答案时会改变其实际衡量的对象。", impact: "模型一致性不等于标签正确，评测协议必须把裁判可见信息纳入控制并优先使用可验证答案。", source: "arXiv", url: "https://arxiv.org/abs/2612.04322" }
  ]
};

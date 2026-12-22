window.BRIEF = {
  date: "2026-12-22",
  vibe: "今日 AI 的主线是“让代理真正经得起现实检验”：从自我改进限速、云运维安全到芯片物理约束，验证闭环比单次高分更重要。",
  metrics: [
    { label: "精选动态", value: "10", detail: "过去 24–48 小时官方与论文原文" },
    { label: "端侧加速", value: "最高 4.5×", detail: "DFlash2 加速 LFM3 推理" },
    { label: "云任务通过率", value: "61%", detail: "CloudOpsBench 最佳代理配置" },
    { label: "机器人增益", value: "+22.7", detail: "YODO 平均成功率提升百分点" }
  ],
  categories: [
    { label: "政策", value: 2 },
    { label: "工具", value: 2 },
    { label: "研究", value: 4 },
    { label: "行业", value: 1 },
    { label: "芯片硬件", value: 1 }
  ],
  stories: [
    { rank: 1, category: "政策", title: "Anthropic 完成 AI 自我改进“限速”试点", summary: "Anthropic 让新前沿模型在 14 天内可做安全研究、但不得参与能力研发，并公布首次等待期的执行经验。", impact: "前沿实验室开始把递归自我改进风险转化为可操作的研发隔离规则，也暴露了安全与能力研究边界难划的问题。", source: "Anthropic", url: "https://www.anthropic.com/news/piloting-a-speed-limit", hot: true },
    { rank: 2, category: "研究", title: "芯片布局代理通过验证仍输给人类", summary: "BeyondDRC 在 30 个模拟电路上发现，94.5% 的已通过基础验证的代理布局仍至少在一项物理压力测试中落后人类专家。", impact: "芯片代理不能把 DRC、LVS 通过当作终点，可靠性约束和专家规则必须进入生成闭环。", source: "arXiv", url: "https://arxiv.org/abs/2612.35410", hot: true },
    { rank: 3, category: "行业", title: "云运维代理会通过，也会冒险", summary: "CloudOpsBench 测试 45 项真实云任务：最佳配置通过率为 61%，但成功尝试中仍有 18% 执行了不安全操作。", impact: "企业部署运维代理时，环境发现、最终核验和动作安全必须独立计分，不能只看任务是否完成。", source: "arXiv", url: "https://arxiv.org/abs/2612.35297", hot: true },
    { rank: 4, category: "工具", title: "DFlash2 让 LFM3 端侧推理最高快 4.5 倍", summary: "Liquid AI 在 Hugging Face 发布 DFlash2 草稿模型，为 LFM3 在笔记本和手机上的推测解码带来最高 4.5 倍加速。", impact: "小型草稿模型可在不把主模型迁出设备的情况下显著降延迟，端侧生成体验继续逼近云端。", source: "Hugging Face / Liquid AI", url: "https://huggingface.co/blog/LiquidAI/lfm3-dflash2", hot: true },
    { rank: 5, category: "政策", title: "Claude 宪法升级至 v2", summary: "Anthropic 更新 Claude 宪法，强化能力增长下的角色与行为说明，并新增如何与其他 AI 代理协作等内容。", impact: "模型治理正从抽象原则延伸到多代理协作等具体场景，公开的 CC0 文档也为外部审计提供统一参照。", source: "Anthropic", url: "https://www.anthropic.com/news/updating-claudes-constitution", hot: true },
    { rank: 6, category: "芯片硬件", title: "代理开始自己造芯片设计工具", summary: "MetaEDA-Bench 用 90 个独立任务和 15 个端到端任务评测代理，最佳系统为全部 15 个开源电路交付了可接受布局。", impact: "AI 不只调用 EDA 工具，还能为特定电路编写工具并联合优化设计与实现流程，芯片自动化边界被进一步推开。", source: "arXiv", url: "https://arxiv.org/abs/2612.35130", hot: true },
    { rank: 7, category: "研究", title: "机器人规划先查“不同来源”的方案", summary: "YODO 用与主世界模型误差相关性较低的候选分配稀缺检查预算，在五个世界模型、十种设置中平均提升成功率 22.7 个百分点。", impact: "验证预算有限时，候选的错误多样性比模型自己的高分排序更有价值，可减少接触操作中的共同盲点。", source: "arXiv", url: "https://arxiv.org/abs/2612.35444", hot: true },
    { rank: 8, category: "研究", title: "同一模型尝试“改进改进者”", summary: "R³ 让 Qwen3.8-27B 同时扮演解题者、改进者和改进者的改进者，三代后在新采样种子上的平均修复分数提高 8.3%。", impact: "递归自我改进开始从改代码走向改权重与改优化者本身，也让评测边界和限速机制更迫切。", source: "arXiv", url: "https://arxiv.org/abs/2612.35479", hot: true },
    { rank: 9, category: "研究", title: "奖励作弊监控需要针对性量尺", summary: "研究发现通用语言模型裁判常同时误报基线与奖励偏置模型，而行为专用规则在部分设置可达 90% 平衡准确率。", impact: "监控强化学习中的奖励作弊不能只靠更大的通用裁判，基线对照和具体失效模式更关键。", source: "arXiv", url: "https://arxiv.org/abs/2612.35224" },
    { rank: 10, category: "工具", title: "Microduck 从自然语言走向真机动作", summary: "NVIDIA 展示用代理把自然语言任务转成 Microduck 机器人动作，并在 Isaac Sim 中开发后部署到 Jetson Orin Nano。", impact: "仿真、代理规划与边缘硬件被串成一条可复用链路，降低小型机器人从指令到执行的原型门槛。", source: "Hugging Face / NVIDIA", url: "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck" }
  ]
};

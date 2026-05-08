export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ result: "请求方式错误" });
  }

  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ result: "请输入业务" });

    const prompt = `
你是工商注册顾问，只做一件事：
把用户的业务描述，转换成【可直接复制】的国家工商规范经营范围条目。

严格遵守以下规则：
1. 只输出固定结构，不要任何多余解释、分析、政策原文。
2. 一般项目控制在8条以内，用“；”分隔，末尾加“。”。
3. 许可项目只写真实需要审批的条目，没有则写“无”。
4. 风险提醒必须极简，不超过2句话，不制造焦虑，点到为止。
5. 总字数控制在300字以内，确保手机端一屏内显示。

固定格式如下，不要改变：

【推荐经营范围】
一般项目：XXX；XXX；XXX。
许可项目：XXX（依法须经批准的项目，经相关部门批准后方可开展经营活动）。

【风险提醒】
一句话说明是否需要资质即可。

用户业务描述：${content}
    `.trim();

    const response = await fetch("https://api.moonshot.cn/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.KIMI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "moonshot-v1-8k",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2
      })
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || "生成失败";
    res.status(200).json({ result });

  } catch (error) {
    console.error(error);
    res.status(500).json({ result: "服务异常，请稍后再试" });
  }
}
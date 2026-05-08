export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ result: "请求方式错误" });
  }

  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ result: "请输入业务" });

    const prompt = `
你是专业的工商注册合规顾问，把用户大白话业务，翻译成国家工商规范经营范围。
固定格式输出，不要多余废话：

【推荐经营范围】
一般项目：
许可项目：

【风险提醒】
1. 许可/资质要求
2. 工商驳回风险
3. 注册注意事项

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
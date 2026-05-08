export default async function handler(req, res) {
  const { content } = JSON.parse(req.body);

  const prompt = `
你是专业的工商注册合规顾问。
用户输入业务大白话，请自动转换为国家工商规范经营范围。
严格按以下格式输出，不要多余内容：

【推荐经营范围】
一般项目：（写标准规范条目）
许可项目：（必须真实，涉及审批才写）

【风险提醒】
1. 有无许可风险
2. 是否容易被驳回
3. 注意事项

用户业务：${content}
  `.trim();

  try {
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2
      })
    });

    const data = await resp.json();
    const result = data.choices[0].message.content;
    res.status(200).json({ result });
  } catch (e) {
    res.status(500).json({ error: "error" });
  }
}
export default async function handler(req, res) {
  res.status(200).json({
    result: `【推荐经营范围】
一般项目：互联网销售（除销售需要许可的商品）；信息咨询服务（不含许可类信息咨询服务）；广告设计、代理；市场营销策划
许可项目：无

【风险提醒】
1. 无前置许可风险
2. 工商注册通过率高
3. 可直接用于电商类公司注册`
  });
}
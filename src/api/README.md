# API 封装说明

`src/api` 是前端和后端接口的唯一对接层。当前使用 mock 数据模拟异步请求，后期接后端时只需要替换 `services.js` 中的实现，页面层不直接调用 `fetch` 或 `axios`。

## 目录

- `mockData.js`：前端演示数据，覆盖用户、回忆、情侣动态、AI作品、纪念日、照片、备份等。
- `services.js`：业务接口封装，按模块导出 `authApi`、`memoryApi`、`coupleApi`、`aiApi`、`anniversaryApi`、`userApi`。
- `index.js`：统一出口。

## 后端接入建议

所有接口建议返回统一结构：

```json
{
  "ok": true,
  "data": {},
  "message": ""
}
```

鉴权建议使用登录态 token 或微信 openid 绑定后的 session。前端后期可在 `services.js` 中新增统一 `request()` 方法，集中处理 baseURL、headers、错误提示和登录失效。

## 情侣绑定接口约定

当前前端已经把绑定状态统一收敛到 `src/app/context/CoupleContext.jsx`，页面不直接维护“是否绑定”。后端接入时建议保留以下接口：

| 模块 | 方法 | 说明 | 返回 data |
| --- | --- | --- | --- |
| `authApi.getInviteCode()` | 获取当前用户的邀请码和二维码内容 | 邀请页、首页未绑定卡片使用 | `{ code, qrPayload, expiresInHours }` |
| `authApi.bindCouple({ code })` | 使用邀请码完成情侣关系绑定 | 扫码或输入邀请码后调用 | `{ relationId, code, partnerName, status }` |
| `authApi.getRelationStatus()` | 查询当前用户绑定状态 | App 初始化或个人页刷新时使用 | `{ hasPartner, partnerName, inviteCode }` |
| `coupleApi.getCoupleSummary()` | 获取情侣空间概览 | 已绑定后展示 Day Counter 和对象昵称 | `{ hasPartner, daysTogether, partnerName }` |

未绑定时，前端会以个人模式展示日记、相册、AI 创作、纪念日和导出功能；涉及双人共享、双人动态流、互动评论的内容应由后端根据 `hasPartner` 返回空态或预览态。

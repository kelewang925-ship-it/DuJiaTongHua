# 后端接口开发说明

本文档描述《独家童话》APP 前端当前需要的接口能力。前端统一通过 `src/api/services.js` 调用接口，后端开发时建议按本文档实现真实 API，再替换 `services.js` 中 mock 实现。

## 通用响应格式

```json
{
  "ok": true,
  "data": {},
  "message": ""
}
```

错误示例：

```json
{
  "ok": false,
  "data": null,
  "message": "邀请码已过期"
}
```

## 鉴权建议

- 微信登录成功后由后端签发 session token。
- 前端后续请求通过 `Authorization: Bearer <token>` 传递。
- 情侣关系相关接口需要校验用户是否属于该 relation。

## 接口模块

### 1. authApi 账号与情侣绑定

| 前端方法 | 建议接口 | 方法 | 说明 |
| --- | --- | --- | --- |
| `loginWithWechat()` | `/api/auth/wechat-login` | POST | 微信登录或注册 |
| `getInviteCode()` | `/api/couple/invite-code` | POST | 生成 6 位邀请码，有效期 24 小时 |
| `bindCouple({ code })` | `/api/couple/bind` | POST | 输入邀请码绑定情侣关系 |

### 2. memoryApi 回忆与日记照片

| 前端方法 | 建议接口 | 方法 | 说明 |
| --- | --- | --- | --- |
| `listRecentMemories()` | `/api/memories/recent` | GET | 首页最近回忆 |
| `getDiaryDetail(id)` | `/api/diaries/:id` | GET | 日记详情 |
| `createDiary(payload)` | `/api/diaries` | POST | 创建日记，含情绪、内容、隐私级别 |
| `listPhotos()` | `/api/photos` | GET | 相册列表 |
| `uploadPhotos(payload)` | `/api/photos/upload` | POST | 上传照片，建议 multipart/form-data |

### 3. coupleApi 情侣空间

| 前端方法 | 建议接口 | 方法 | 说明 |
| --- | --- | --- | --- |
| `getCoupleSummary()` | `/api/couple/summary` | GET | 关系天数、双方资料 |
| `listActivities()` | `/api/couple/feed` | GET | 双方动态流 |

### 4. aiApi AI 创作

| 前端方法 | 建议接口 | 方法 | 说明 |
| --- | --- | --- | --- |
| `listWorks()` | `/api/ai/works` | GET | AI 作品历史 |
| `createComic(payload)` | `/api/ai/comics` | POST | 发起漫画生成任务 |
| `createVideo(payload)` | `/api/ai/videos` | POST | 发起视频生成任务 |
| `getGenerationProgress()` | `/api/ai/jobs/:jobId` | GET | 查询生成进度 |

### 5. anniversaryApi 纪念日

| 前端方法 | 建议接口 | 方法 | 说明 |
| --- | --- | --- | --- |
| `listAnniversaries()` | `/api/anniversaries` | GET | 纪念日列表 |
| `saveAnniversary(payload)` | `/api/anniversaries` | POST | 新增或编辑纪念日 |

### 6. userApi 我的、备份、导出

| 前端方法 | 建议接口 | 方法 | 说明 |
| --- | --- | --- | --- |
| `getProfile()` | `/api/users/me` | GET | 当前用户资料 |
| `listBackups()` | `/api/backups` | GET | 历史备份列表 |
| `createBackup()` | `/api/backups` | POST | 创建手动备份 |
| `restoreBackup(backupId)` | `/api/backups/:id/restore` | POST | 恢复备份 |
| `exportChronicle(payload)` | `/api/exports/chronicle` | POST | 导出 PDF 纪念册 |
| `listTimeCapsules()` | `/api/time-capsules` | GET | 时光胶囊列表 |

## 数据表建议

- `users`：用户基础资料、会员状态、头像、openid
- `couple_relations`：情侣绑定关系、开始日期、状态
- `diaries`：日记内容、情绪、隐私级别、标签
- `photos`：照片 URL、标签、关联日记
- `feed_items`：情侣空间动态聚合
- `interactions`：点赞、评论
- `anniversaries`：纪念日类型、日期、提醒配置
- `ai_jobs`：AI 生成任务状态、类型、结果地址
- `backups`：备份记录、恢复点
- `exports`：PDF 导出任务和下载链接

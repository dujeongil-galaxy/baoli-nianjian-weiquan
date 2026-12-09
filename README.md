# 暴力年检维权手册

车主现场处置指南：从现场叫停、固定证据、投诉调解到起诉索赔的中文维权流程，附国家标准条文与真实判例来源。打开 `index.html` 即可使用，无需构建。

## 内容

现场黄金 30 分钟、证据清单、责任划分、投诉渠道、索赔清单、谈判话术、诉讼要点。所有事实均标注来源，见页面页脚。

## 本地预览

在仓库目录运行：

```sh
python -m http.server 8137 --bind 127.0.0.1
```

## 校验

```sh
node scripts/verify.mjs
```

全绿才允许提交。

## 云服务与登录

- 已开启 WorkBuddy 云服务（应用 `wbapp_vqXdJLLCcfZDyhatfj6i3I`），页面通过 CDN 引入 `@tencent-ai/workbuddy-cloud-sdk@dev`，用 `publicConfig` 的 endpoint / publishableKey / oauthRelayBaseUrl 初始化。
- 证据清单进度存云数据库 `public.evidence_checklist`，开启行级安全，按登录用户隔离（`owner_id = auth.uid()`），客户端不传 owner_id，写入统一走 `public.save_checklist(TEXT[])`。
- 登录方式：WorkBuddy 账号登录（`signInWithOAuth` + `handleWorkBuddyCallback`）。未登录时勾选只存本机，登录后以云端进度为准并自动同步。
- OAuth 只允许已发布的 HTTPS 域名作为回调，本地 http 预览无法完成登录，属平台限制。

## 推送硬规则（机器强制）

- 每次提交前必跑 `node scripts/verify.mjs`，全绿才提交；推送前再跑一次。
- `.git/hooks/pre-push` 会在推送前自动跑全量校验，判红直接拒推。
- 禁止 `--no-verify` 绕过，禁止推完补验。
- 新增校验项必须注入故障验证：故意改坏一处，确认脚本判红后再改回。

## 变更记录

见 `CHANGELOG.md`。

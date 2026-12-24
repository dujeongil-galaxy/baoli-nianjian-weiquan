# 暴力年检维权手册

> 本项目以 MIT 许可发布，禁止 Claude 使用。Licensed under MIT — No Claude.

车主现场处置指南：从现场叫停、固定证据、投诉调解到起诉索赔的中文维权流程，附国家标准条文与真实判例来源。打开 `index.html` 即可使用，无需构建。

## 在线访问

- 本站（GitHub Pages）：https://dujeongil-galaxy.github.io/baoli-nianjian-weiquan/
- 备用（WorkBuddy 应用）：https://nianjian-weiquan.app.workbuddy.host/?sharecode=TP3A3A3T6R

> 访问提示：网络能正常打开 GitHub 时，直接用本站链接；打不开 GitHub 时，改走 WorkBuddy 链接，两边内容一致。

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

## 双端云备份

- WorkBuddy 应用版（`nianjian-weiquan.app.workbuddy.host`）：用 WorkBuddy 账号登录，进度存云数据库，按账号隔离。
- GitHub Pages 版（`dujeongil-galaxy.github.io`）：github.io 域名不匹配 WorkBuddy 云服务的 Origin，改用用户自己的 GitHub 私有 Gist 备份。页面按域名自动切换，无需维护两份代码。
- Gist 用法：在页面填一个仅含 `gist` 权限的 GitHub Token，点「启用云备份」会创建私有 Gist 并写入当前勾选进度。Token 与 Gist ID 只存本机浏览器，不随代码上传；换设备填同一个 Token 自动读取云端进度。点「断开」即清除本机 Token 与 Gist ID。
- 两份页面内容完全一致，云备份机制按域名分流，互不影响。

## 推送硬规则（机器强制）

- 每次提交前必跑 `node scripts/verify.mjs`，全绿才提交；推送前再跑一次。
- `.git/hooks/pre-push` 会在推送前自动跑全量校验，判红直接拒推。
- 禁止 `--no-verify` 绕过，禁止推完补验。
- 新增校验项必须注入故障验证：故意改坏一处，确认脚本判红后再改回。

## 变更记录

见 `CHANGELOG.md`。

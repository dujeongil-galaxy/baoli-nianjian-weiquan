# 变更记录

## 2026-12-09 · 首次上线

- 修正国标话术：改为 GB 18285-2018 附录 A 的「不低于 80℃ / 70% 额定转速 / 运转 30 秒」表述，去掉非国标流程描述。
- 修正投诉渠道：12123 为交管业务渠道，122 仅用于现场事故，12369 已整体并入 12345。
- 修正监控保存期：改为常见最低 12 个月，保留第一时间书面封存建议。
- 标题与正文去掉「0 损失」承诺，改为「把损失降到最低」。
- 判例补来源链接，删除未核实的案例表述；页脚改列可查来源与更新日期。
- 去掉豆包字体外链，改用系统中文黑体/宋体栈。
- 证据清单与复制按钮补键盘及无障碍支持。
- 新增全量校验脚本与推送前强制校验钩子。
- 内容提交：2597410。

## 2026-12-09 · 云服务接入

- 开启 WorkBuddy 云服务（应用 wbapp_vqXdJLLCcfZDyhatfj6i3I），单文件页面经 CDN 接入 `@tencent-ai/workbuddy-cloud-sdk@dev`。
- 新建云数据库 `public.evidence_checklist`，开启行级安全与四条 owner 隔离策略；写入统一走 `public.save_checklist(TEXT[])`，客户端不传 owner_id。
- 接入 WorkBuddy 账号登录：回调优先分派、成功后清理 code/state/provider；未登录保留本机勾选，登录后以云端为准并自动同步。
- 校验脚本新增 5 项云服务断言并做故障注入验证；README 增补云服务说明。
- 已用同一 applicationId 重发布，线上链接不变；写入/读回往返、无头浏览器 SDK 初始化均验证通过。

## 2026-12-09 · GitHub Pages 双端云备份

- 启用 GitHub Pages：`https://dujeongil-galaxy.github.io/baoli-nianjian-weiquan/`，README 新增本站与备用站链接及访问提示。
- 同一份页面按域名自动分流：WorkBuddy 域名继续用账号登录 + 云数据库；github.io 域名改用用户自己的 GitHub 私有 Gist 备份（WorkBuddy 云服务强制精确 Origin 匹配，github.io 无法接入）。
- Gist 方案：页面填仅含 gist 权限的 Token（只存本机浏览器），一键创建私有 Gist 并写入勾选进度；换设备填同一 Token 自动读取，支持断开。实测创建/读取/更新/删除往返成功。
- 校验脚本新增 4 项双端断言并做故障注入验证（把私有 Gist 改成公开判红）；README 增补双端云备份说明。

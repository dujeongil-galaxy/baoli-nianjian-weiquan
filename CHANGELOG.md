## 2026-12-15 · 2cfb4f8 · 友链区套用根仓库分类模板

- 站长统一模板：把本站友链区从旧平铺网格换成根仓库的四分类卡片模板——教程·工具·理财 / 安全·维权·应急 / 社会事件·公共议题 / 数据·观察·随笔，左侧 sticky 分类导航（手机端横排），组内按加入时间从旧到新。
- 本站不推本站：剔除指向本站自身的友链卡片，分类计数与导航计数相应减 1；"查看源码"按钮仍指向本站仓库。

- 全量校验通过（friendlinks / friend-cards / i18n / readme-i18n）。

## 2026-12-10 · 新增 Android 每日打卡提醒友链

- 全站友链区新增 https://github.com/dujeongil-galaxy/android-daily-checkin-reminder，与账号下其他仓库相互挂链；多语页面按语种显示卡片文案。
- 该仓库为纯 Android 源码、无 GitHub Pages，按约定挂 GitHub 仓库页。

## 2026-12-10 · 新增 Visa / Mastercard 多币种余额账本友链

- 全站友链区新增 https://github.com/dujeongil-galaxy/visa-mastercard-balance-ledger，与账号下其他仓库相互挂链；多语页面按语种显示卡片文案。
- WorkBuddy 托管项目按站长约定只挂 GitHub 仓库页，不挂托管域名。


## 2026-12-10 · 33df931 · 全站源码按钮 + 暴力年检链接修正

- 每个网页挂指向本仓库 GitHub 的源码按钮（a[data-src-btn="1"]），四语文案；新增 verify-friendlinks.mjs 断言 + 故障注入（删按钮必判红）。
- 友链清单里暴力年检从 Pages 改 GitHub 仓库链接。

## 2026-12-10 · 939a267 · 全站统一友链卡片

- 所有网页页脚统一为卡片式友链（17 个账号内项目互推，按页面语言显示四语文案，跳过本站自身）。
- 删除此前批量插入的纯文字链区块；全站禁止 qpet，新增 scripts/verify-friendlinks.mjs 机器断言（含故障注入）。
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

## 2026-12-09 · 修复云端进度提示卡住

- 现象：登录成功后一直显示「已登录：正在读取云端进度…」，但云端数据其实已读到并应用。
- 原因：`loadChecklist()` 读到数据后调用 `applyKeys(cloudKeys)`，漏了把状态提示改成「已读取」。
- 修复：读取成功分支补上 `setSync('已读取云端进度，勾选后自动同步。')`。
- 校验脚本新增 1 项断言（读取成功后必须更新提示），故障注入把「已读取」改坏确认判红后改回。
- 提交：`782519e`。

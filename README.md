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

## 友链

同一账号下的其他项目（有 GitHub Pages 的挂网页，没网页的挂仓库页），按建站时间从旧到新排列。

### 教程 · 工具 · 理财

- [投资理财五个公式笔记](https://github.com/dujeongil-galaxy/investment-formulas/blob/main/formulas.md)
- [Git 与 GitHub 中文教程](https://github.com/dujeongil-galaxy/git-github-tutorial)
- [Visa / Mastercard 多币种余额账本](https://dujeongil-galaxy.github.io/visa-mastercard-balance-ledger/)
- [Android 每日打卡提醒](https://github.com/dujeongil-galaxy/android-daily-checkin-reminder)
- [计算机网络入门教程](https://dujeongil-galaxy.github.io/computer-network-beginner-guide/)
- [Windows 安装原理](https://dujeongil-galaxy.github.io/windows-install-principle/)
- [hosts 文件科普](https://dujeongil-galaxy.github.io/hosts-file-explained/)

### 安全 · 维权 · 应急

- [隧道火灾怎么逃生](https://dujeongil-galaxy.github.io/tunnel-fire-escape/)
- [隧道 · 九十秒](https://dujeongil-galaxy.github.io/tunnel-fire-escape-sim/)
- [12321 投诉骚扰电话指南](https://dujeongil-galaxy.github.io/12321-complaint-guide/)
- [南京 2·23 高层火灾复盘](https://dujeongil-galaxy.github.io/nanjing-223-highrise-fire/)
- [手机被盗应急指南](https://dujeongil-galaxy.github.io/phone-stolen-emergency-guide/)
- [职业学校学生权益保护指南](https://dujeongil-galaxy.github.io/vocational-student-rights/)

### 社会事件 · 公共议题

- [莆田系医院名单查询](https://dujeongil-galaxy.github.io/putian-hospital-list/)
- [螃蟹有痛觉吗？](https://dujeongil-galaxy.github.io/crab-pain/)
- [两起恶性事件记录](https://dujeongil-galaxy.github.io/jp-attacks/)
- [戒网瘾学校之后](https://dujeongil-galaxy.github.io/internet-addiction-camps/)
- [师生冲突对比](https://dujeongil-galaxy.github.io/teacher-student-conflict-cases/)
- [家庭教育 · Switch 退货话题讨论](https://dujeongil-galaxy.github.io/parenting-switch-refund-debate/)
- [家庭教育 · 女儿勇敢自信话题](https://dujeongil-galaxy.github.io/daughter-brave-over-docile/)
- [吉首校园正当防卫案](https://dujeongil-galaxy.github.io/jishou-defense-case/)
- [医生该救谁](https://dujeongil-galaxy.github.io/doctor-and-the-accused/)
- [家庭教育 · 懂事孩子吃亏话题](https://dujeongil-galaxy.github.io/docile-kid-loses-out/)
- [深圳“网约车拒绝逆行”争议： 交警核查后的后续](https://dujeongil-galaxy.github.io/shenzhen-wrong-way-case/)
- [宗教治国与女性地位](https://dujeongil-galaxy.github.io/theocracy-and-women/)
- [HPV疫苗：家长签字拒绝后学校仍施压](https://dujeongil-galaxy.github.io/hpv-vaccine-school-pressure/)
- [05后女生的隐私与消费观](https://dujeongil-galaxy.github.io/privacy-and-consumption/)

### 数据 · 观察 · 随笔

- [车载 ETC 与 NOA 收费对比](https://dujeongil-galaxy.github.io/etc-fee-comparison/)
- [双休购 ShuangxiuGo](https://dujeongil-galaxy.github.io/shuangxiugou/)
- [婚恋数据溯源核查](https://dujeongil-galaxy.github.io/dating-data-factcheck/)
- [哈韩的一个理由](https://dujeongil-galaxy.github.io/why-i-like-korea/)
- [成都地铁 16 年](https://dujeongil-galaxy.github.io/chengdu-metro-16-years/)
- [当 手写中文提醒 遇上 跨服IP争议](https://dujeongil-galaxy.github.io/cross-border-etiquette-report/)

### 站点入口

- [站点首页](https://dujeongil-galaxy.github.io/) —— 同一账号下所有项目的入口

## 推荐

VPN机场推荐：

https://47.112.97.173:8000/register?aff=v17mHNYv

备用线路：

https://43.129.78.33:8000/register?aff=v17mHNYv · https://74.82.196.10:8000/register?aff=v17mHNYv

点击[这里](https://github.com/dujeongil-galaxy)关注我的其他项目

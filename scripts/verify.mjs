import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fileArg = process.argv.find(a => a.startsWith('--file='));
const htmlPath = fileArg ? path.resolve(fileArg.slice(7)) : path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');

const fails = [];
function ok(name, condition) {
  if (condition) console.log('  ✓ ' + name);
  else { console.log('  ✗ ' + name); fails.push(name); }
}

console.log('校验页面：' + htmlPath);

ok('不依赖豆包字体域名', !html.includes('miaoda.feishu.cn'));
ok('无失效的外链字体声明', !html.includes('fonts/css2') && !html.includes('Noto Serif SC'));
ok('标题与正文不含 0 损失承诺', !/0\s*损失/.test(html));
ok('国标话术含 80℃ / 70% 额定转速 / 30 秒',
  html.includes('不低于 80℃') && html.includes('70% 额定转速') && html.includes('运转 30 秒'));
ok('未把非国标流程写成国标',
  !html.includes('匀速加到底') && !html.includes('先查水温、油温、机油'));
ok('12123 是交管业务渠道', html.includes('12123<small>交管业务</small>'));
ok('122 明确为事故报警而非投诉', html.includes('122 是交通事故报警电话，不是投诉热线'));
ok('12369 已整体并入 12345', html.includes('12369 环保举报热线已整体并入 12345'));
ok('不再宣称 24 小时监控覆盖', !html.includes('检测线监控最易被覆盖的窗口期'));
ok('三处判例均带来源链接',
  ['gxzsfy.gxcourt.gov.cn', 'rmfzw.org.cn', 'legaldaily.com.cn'].every(u => html.includes(u)));
const sourceBlock = (html.match(/id="sources"[\s\S]*?<\/div>/) || [''])[0];
ok('页脚来源不少于 6 条外链', (sourceBlock.match(/<a /g) || []).length >= 6);
ok('证据清单支持键盘操作',
  html.includes("setAttribute('role', 'button')") &&
  html.includes("e.key === 'Enter'") &&
  html.includes('aria-pressed'));
ok('复制按钮带无障碍标签', html.includes("btn.setAttribute('aria-label'"));
ok('已接入访问统计', html.includes('workbuddy-analytics'));

ok('接入云 SDK 且用 publicConfig 初始化',
  html.includes('@tencent-ai/workbuddy-cloud-sdk@dev') &&
  html.includes('WorkBuddyCloud.createWorkBuddyCloud') &&
  html.includes("endpoint: 'https://nianjian-weiquan.app.workbuddy.host'") &&
  html.includes('publishableKey:') &&
  html.includes('oauthRelayBaseUrl:'));
ok('登录回调走专属处理器且回调优先处理',
  html.includes('cloud.auth.handleWorkBuddyCallback') &&
  html.includes('cloud.auth.handleWechatWebCallback') &&
  !html.includes('handleOAuthCallback') &&
  html.indexOf("url.searchParams.has('code')") < html.indexOf('cloud.auth.getSession()'));
ok('登录后回调参数只删除 code/state/provider',
  html.includes("['code','state','provider'].forEach"));
ok('清单写入走云数据库而非仅 localStorage',
  html.includes("cloud.database.rpc('save_checklist'") &&
  html.includes("cloud.database.from('evidence_checklist')"));
ok('未登录与网络失败有明确提示',
  html.includes('当前为<b>本机模式</b>') && html.includes('云端同步失败') && html.includes('登录失败'));
const loadFn = (html.match(/async function loadChecklist\(\)\{[\s\S]*?\n\}/) || [''])[0];
ok('读取云端进度成功后更新状态提示',
  loadFn.includes('applyKeys(cloudKeys)') &&
  loadFn.includes("setSync('<b>已登录：</b>已读取云端进度"));

ok('GitHub Pages 版按域名切换到 Gist 云备份',
  html.includes('isGistSite') &&
  html.includes('/github\\.io$/i.test(location.hostname)') &&
  html.includes("syncBar.hidden = true") && html.includes("gistBar.hidden = false"));
ok('Gist 云备份用私有 Gist 且 Token 只存本机',
  html.includes('https://api.github.com/gists') &&
  html.includes('public: false') &&
  html.includes("localStorage.setItem(GIST_TOKEN_KEY") &&
  !/gistToken\s*=\s*['"][A-Za-z0-9_]{30,}/.test(html));
ok('Gist 备份覆盖创建、读取、更新与断开',
  html.includes("method: gistId ? 'PATCH' : 'POST'") &&
  html.includes('async function loadGist()') &&
  html.includes("gistDisconnect.addEventListener") &&
  html.includes('if (gistReady) saveGist()'));
ok('Gist Token 权限提示只要求 gist',
  html.includes('scopes=gist') && html.includes('只勾选 <b>gist</b> 权限'));

ok('README 写明推送硬规则', readme.includes('推送硬规则'));
ok('README 说明云服务与登录', readme.includes('云服务') && readme.includes('WorkBuddy'));
ok('无待回填占位', !/待回填/.test(readme) && !/待回填/.test(changelog));

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
ok('导航锚点均有对应节点', anchors.every(a => ids.includes(a)));

if (fails.length) {
  console.error('\n校验失败：' + fails.length + ' 项');
  process.exit(1);
}
console.log('\nVERIFY OK');

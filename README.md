# Pengcheng (Bryan) Sun — Academic Website

这是已确认的新版个人主页（HTML/CSS/JavaScript，无需安装框架或依赖）。
正式网址：https://bryan-suun.github.io/

## 首次部署 / 覆盖旧网站

1. 登录 GitHub，并通过 GitHub Desktop 的 File → Clone repository 克隆现有 bryan-suun.github.io 仓库；使用仓库默认分支。
2. 建议先保留旧代码的本地备份。删除克隆仓库中的旧网站文件（包括旧 .github 工作流及旧构建配置），但绝对不要删除 .git 文件夹。
3. 将本压缩包解压后的 **所有内容** 复制进仓库根目录（包括隐藏的 .github 和 .gitignore），不要把整个外层文件夹再套一层，也不要把 ZIP 自身放进仓库。
4. 在 GitHub 仓库 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。
5. 在 GitHub Desktop 查看 Changes，确认新旧文件替换正确，Commit to 默认分支，再 Push origin。
6. 在 GitHub 网页 Actions 中检查 Deploy academic website to GitHub Pages 的运行结果。若未自动启动，可在该工作流页面点击 Run workflow（选择默认分支）。成功后访问正式网址。

不删除仓库、不重建账号、不强制推送。旧提交历史仍在 GitHub，可作为恢复依据。GitHub Pages 是公开网站，发布前务必确认素材和联系信息均适合公开。

## 工程结构

- dist/index.html：主页，可调整浏览器标签页的 title。
- dist/background.html、news.html、research.html、datasets.html、publications.html、contact.html：主要模块。
- dist/ 下的研究详情页及兼容重定向页：研究方向。
- dist/design.css：页面样式。
- dist/app.js：导航、滚动效果与论文搜索/筛选等。
- dist/papers.js：论文数据；保留正式作者署名。
- dist/assets/：全部图片资源。
- dist/contact-form.js：留言配置。
- scripts/stamp-updated.mjs：发布时生成 Last updated（北京时间）。
- .github/workflows/deploy.yml：GitHub Actions 自动部署工作流，只部署 dist/。

## 本地预览

在仓库目录运行 python3 -m http.server 8000 --directory dist，然后打开 http://localhost:8000/ 。Windows 可用 py -m http.server 8000 --directory dist。无需 Node.js 即可预览。Node.js 只用于部署时日期生成，GitHub Actions 自带。

## 启用留言

1. 在 https://formspree.io/ 创建账号，验证用于接收留言的邮箱（建议 sunpc2012@gmail.com）。
2. 在 Dashboard 新建一个 Form，在该表单的 Integration 中复制完整 endpoint，例如 https://formspree.io/f/你的表单ID。
3. 打开 dist/contact-form.js，用真实 endpoint 替换第一行配置 const CONTACT_FORM_ENDPOINT = ''; 的空字符串。
4. 确认 Formspree 表单 Settings 的 Target Email 是本人邮箱，并开启所需通知/垃圾留言防护。
5. Commit + Push，待 Pages 更新后，访问正式网站 Contact，提交一条自测留言，同时核对 Formspree Submissions 和收件箱。
6. 未绑定真实 endpoint 时，表单打开邮件草稿，不会显示假发送成功。Formspree 将处理访客输入的姓名、邮箱和留言，请根据自身需求考虑隐私说明及服务的额度。

## 以后更新

本地修改 dist 中所需文件，本地预览，Commit + Push 即可。工作流每次成功发布都会在部署副本中自动生成当天日期；源文件里的旧日期不要求每次手动修改。

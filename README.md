# 樋口円香 | ひぐち まどか — noctchill

基于用户提供的日光水下插画、官方资料表与动画短片 `1050210010.mp4` 重新设计的零构建个人主页（Liquid Daylight 水波玻璃美学）。

## 素材与目录

- `assets/madoka-underwater.jpg` — 高清水下日光浮花主视觉
- `assets/hero-movie.mp4` — 首屏循环背景影像（`1050210010.mp4`, 1136×640, 17.17s）
- `assets/frame-caustics.jpg` / `frame-wink.jpg` / `frame-close.jpg` / `frame-gaze.jpg` — 从短片抽取的四张高清关键帧画廊图

## 页面模块

- **Hero 动态舞台**：全屏循环水下影像、动静切换（`影片 / 静画`）、声音开关（开启水下微光环境音与全站音效）、纯享全屏观赏模式、`白昼 / 夜海` 双主题切换、漂浮气泡与花瓣水波纹 Canvas。
- **01 / PROFILE**：三款官方立绘切换、人物性格与故事入口。
- **02 / HER STORY**：人物成长线（相遇、W.I.N.G.、G.R.A.D.、Landing Point、noctchill）；剧情梗概与本站解读分开，默认收起剧透，支持单章与全部展开。短句节选、原作剧情外链、实装日期导读引用 [Eidolon-SC 人物档案](https://github.com/Sallyn0225/eidolon-sc/blob/main/characters/facts/madoka.md) 与 [闪耀色彩剧情整合](https://qzymz.github.io/imas-story/)，均为二手粉丝资料，不提供剧情原文或视频。
- **03 / RELATIONSHIPS**：四人幼馴染星图与制作人关系解读。
- **04 / DOSSIER**：水下主视觉（Lightbox）与详细官方档案（代表色复制、生日倒计时）。
- **05 / DISCOGRAPHY**：透明水晶碟片播放器，收录《夢見鳥》《ダミーガール》及 noctchill 曲目（封面使用 Lantis 官方发行页原图（同专辑歌曲共用封面），提供正版音乐服务外链和仅在本机播放的音频文件播放器；另附独立水下微光音景）。
- **06 / ARCHIVE**：[ShinyColorsDB](https://shinycolors.moe/idolinfo?idolid=21) 的樋口円香 52 张卡片（2026.12.27 快照），包括 17 张制作卡和 35 张支援卡，支持类型/稀有度/入手方式筛选、关键词搜索、排序、本机收藏、大图和资料库入口、减弱动画模式。卡片资料位于 `cards-data.js`；卡图从原资料库图片地址懒加载，不另行上传至 GitHub。
- **07 / GALLERY**：5 张精选静画，独立短片赏析已移除。
- **08 / MONOLOGUE**：有出处的短句节选及人物语境。
- **09 / P-DESK**：「ミスター」互动终端。

## 部署与预览

- 本地打开 `index.html` 或运行 `python -m http.server 8000`。
- GitHub Pages：仓库根目录已含 `.nojekyll`，在 **Settings → Pages** 选择 `main` 分支根目录即可直接上线。

## 版权声明

非官方粉丝致敬静态站点。插画、视频、角色设定、歌曲及卡面标题版权归属于 BANDAI NAMCO Entertainment Inc. / 『アイドルマスター シャイニーカラーズ』官方。

## 回归检查

运行 `node --test tests/*.test.cjs` 可检查当前图鉴快照的卡片总数、分类、唯一 ID、来源 URL 和同名卡区分，以及人物线顺序、歌曲封面和节选配置。更新资料库快照时请同步调整分类统计；网站仍无需构建。

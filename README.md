# 樋口円香 | ひぐち まどか — noctchill

以人物成长为中心的零构建人物专题。使用 HTML、CSS、原生 JavaScript，无框架、无后端、无远程字体依赖。

## 素材与目录

- `assets/madoka-underwater.jpg` — 高清水下日光浮花主视觉
- `assets/portraits/` — 官方角色页三套立绘的 WebP 缓存，本站托管以提高可用性（角色版权归原作）。
- `assets/frame-caustics.jpg` / `frame-wink.jpg` / `frame-close.jpg` / `frame-gaze.jpg` — 从短片抽取的四张高清关键帧画廊图

## 页面模块

- **Hero**：全新人物专题首屏，官方立绘、人物核心问题、快速阅读入口。磨砂玻璃导航、浅色/深色主题；无视频背景、Canvas 和音景。
- **01 / PROFILE**：三款官方立绘切换、人物性格与故事入口。
- **02 / HER STORY**：人物成长线（相遇、W.I.N.G.、G.R.A.D.、Landing Point、noctchill）；剧情梗概与本站解读分开，默认收起剧透，支持单章与全部展开。短句节选、原作剧情外链、实装日期导读引用 [Eidolon-SC 人物档案](https://github.com/Sallyn0225/eidolon-sc/blob/main/characters/facts/madoka.md) 与 [闪耀色彩剧情整合](https://qzymz.github.io/imas-story/)，均为二手粉丝资料，不提供剧情原文或视频。
- **03 / RELATIONSHIPS**：四人幼馴染星图与制作人关系解读。
- **04 / DOSSIER**：水下主视觉（Lightbox）与详细官方档案（代表色复制、生日倒计时）。
- **05 / DISCOGRAPHY**：音乐作品列表，收录《夢見鳥》《ダミーガール》及 noctchill 曲目（封面由 Lantis 官方发行页原图转为本站 640px JPEG 显示（同专辑歌曲共用封面，保留官方出处，不依赖外站防盗链），提供正版音乐服务外链和仅在本机播放的音频文件播放器）。
- **06 / ARCHIVE**：[ShinyColorsDB](https://shinycolors.moe/idolinfo?idolid=21) 的樋口円香 52 张卡片（2026.12.27 快照），包括 17 张制作卡和 35 张支援卡，支持类型/稀有度/入手方式筛选、关键词搜索、排序、本机收藏、大图和资料库入口、减弱动画模式。卡片资料位于 `cards-data.js`；卡图从原资料库图片地址懒加载，不另行上传至 GitHub。
- **07 / GALLERY**：5 张精选静画，独立短片赏析已移除。

四张封面位于 `assets/covers/`，各封面的官方发行页由歌曲信息提供。

## 部署与预览

- 本地打开 `index.html` 或运行 `python -m http.server 8000`。
- GitHub Pages：仓库根目录已含 `.nojekyll`，在 **Settings → Pages** 选择 `main` 分支根目录即可直接上线。

## 版权声明

非官方粉丝致敬静态站点。插画、视频、角色设定、歌曲及卡面标题版权归属于 BANDAI NAMCO Entertainment Inc. / 『アイドルマスター シャイニーカラーズ』官方。

## 回归检查

运行 `node --test tests/*.test.cjs` 可检查当前图鉴快照的卡片总数、分类、唯一 ID、来源 URL 和同名卡区分，以及人物线顺序、歌曲封面和节选配置。更新资料库快照时请同步调整分类统计；网站仍无需构建。

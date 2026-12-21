# Ayaka 的博客使用说明

- 博客地址：https://ayakablog.092800.xyz （以 `src/config/editable/site.json` 为准）
- 在线后台：https://app.pagescms.org
- 代码仓库：https://github.com/uxhw/Firefly

## 日常修改

1. 打开 Pages CMS，用 GitHub 登录并选择 `uxhw/Firefly`。
2. **网站设置 → 个人资料**：修改头像、名字、签名和社交链接。
3. **网站设置 → 站点信息与布局**：修改站点标题、副标题、简介、主题色、页面开关、导航和文章显示选项。
4. **网站设置 → 壁纸与首页外观**：上传桌面/手机壁纸、背景视频，修改首页标题、副标题、打字机、轮播和横幅样式。
5. 点击保存后，Pages CMS 会提交到 GitHub 的 `master` 分支；Cloudflare 的 `firefly` Worker 已连接该分支，会自动运行 `pnpm build` 和 `npx wrangler deploy`，通常几分钟后上线。

## 图片和视频

- 左侧 **Media → 图片**：统一存放上传的头像、壁纸、文章封面等，站点路径是 `/uploads/images/…`。
- 左侧 **Media → 背景视频**：存放 MP4 / WebM 背景视频，站点路径是 `/uploads/videos/…`。
- 单个图片最大 10 MB，单个视频最大 20 MB。上传后记得回到对应表单选中它并保存。
- 原有的头像、壁纸和文章/项目封面已迁移到统一媒体库并保留原图；现在请从媒体库选择或上传图片，避免在图片字段中手填主题目录路径。

## 文章、项目和动态

- **文章与内容 → 文章 → 新建文章**：填写标题、日期、摘要、封面和标签等，正文使用 Markdown / MDX 源码编辑。保留源码编辑是为了不破坏代码块、数学公式、Mermaid、PlantUML 和 MDX 组件。
- 可以编辑已有文章，也可以改 Slugs、置顶、草稿、系列、许可证、评论开关和访问密码。
- **项目展示** 和 **动态** 也有独立的结构化入口。
- 文章和项目封面也使用媒体库中的 `/uploads/images/…` 路径。正文里的图片仍可用 Markdown 引用媒体库路径或远程地址。

## 上传可下载文件

1. 在 Pages CMS 左侧打开 **Media → 下载文件（单文件 ≤20 MB）**。
2. 点击上传并选择文件。文件会保存到仓库的 `public/downloads/`。
3. 等自动构建完成后，打开 https://ayakablog.092800.xyz/downloads/ 。页面在构建时扫描该目录，自动显示文件名、大小和下载按钮。
4. 删除文件同样在该媒体库操作；页面会在下一次构建后移除条目。页面显示的是文件名，建议上传前把文件名改成想展示的名称。

允许的下载扩展名：`pdf zip 7z rar epub mobi docx xlsx pptx txt md csv json png jpg jpeg webp gif svg mp3 m4a wav mp4 webm`。这是公开下载目录，不要上传密码、私钥、身份证件或未公开的隐私资料。Cloudflare Workers 免费套餐单个静态文件上限为 25 MiB，所以后台限制为 20 MB。

## 其它设置

**高级配置（源码）** 包含公告、评论、统计、字体、导航、音乐、相册、友链、打赏、侧边栏、看板娘、提示框、代码块、Mermaid、PlantUML、站点公告等主题配置。它们是 TypeScript 源码，适合了解代码后再修改；修改后同样提交到 GitHub 并自动部署。

公开仓库不要填写任何 API 密钥或私密访问令牌。VNDB 的私密令牌已特意不暴露在表单中。

## 本地开发

```powershell
cd E:\Blog\Firefly
pnpm dev
```

本地预览默认是 http://localhost:4321/ 。`pnpm build` 生成 `dist/`。字体、Windows 构建命令和 Cloudflare 配置已经修复。

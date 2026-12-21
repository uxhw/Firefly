import type { SiteConfig } from "@/types/siteConfig";
import siteData from "./editable/site.json";

// 站点基础配置由 Pages CMS 写入 editable/site.json。
// 修改后提交到 GitHub，由 Cloudflare 自动重新构建发布。
export const siteConfig: SiteConfig = siteData as unknown as SiteConfig;

import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";
import appearanceData from "./editable/appearance.json";

// 背景、首页横幅和特效外观由 Pages CMS 写入 editable/appearance.json。
export const backgroundWallpaper: BackgroundWallpaperConfig =
	appearanceData as unknown as BackgroundWallpaperConfig;

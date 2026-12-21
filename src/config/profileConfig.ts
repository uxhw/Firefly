import type { ProfileConfig } from "../types/profileConfig";
import profileData from "./editable/profile.json";

// 个人资料由 Pages CMS 写入 editable/profile.json，这里只负责提供类型。
export const profileConfig: ProfileConfig = profileData as ProfileConfig;

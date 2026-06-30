export const IS_PUBLIC_KEY = "isPublic";
export const COOKIE_NAME = process.env.COOKIE_NAME ?? "token";
export const JWT_DURATION = Number(process.env.JWT_DURATION ?? 604800000);
export const SALT = 10;

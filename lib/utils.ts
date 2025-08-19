import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(str: string): string {
  if (str.length == 0) return "";
  str = str.replace(/^\s+|\s+$/g, ""); // Trim leading/trailing whitespace
  str = str.toLowerCase(); // Convert to lowercase

  // Remove accents, convert to basic ASCII
  str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Replace non-alphanumeric characters (except hyphens) with a single hyphen
  str = str
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-"); // Replace multiple hyphens with a single hyphen

  return str;
}

export function safeLog(level: any, message?: any, ...optionalParams: any[]) {
  if (process.env.NODE_ENV != "production") {
    let logLevel: string = "";
    if (typeof level == "string") {
      switch (level.toLowerCase()) {
        case "v":
          logLevel = "VER";
          break;
        case "d":
          logLevel = "DBG";
          break;
        case "i":
          logLevel = "INF";
          break;
        case "w":
          logLevel = "WRN";
          break;
        case "e":
          logLevel = "ERR";
          break;
        default:
          logLevel = "";
          break;
      }
    }
    console.log(
      logLevel ? `[${logLevel}] ${message}` : message,
      ...optionalParams
    );
  }
}

export { safeLog as slog };

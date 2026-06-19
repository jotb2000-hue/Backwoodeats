import { renderOgImage, ogSize, ogContentType } from "./og-image";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Backwoodeats — Starkville's Favorite Late-Night Food Spot";

export default function OpengraphImage() {
  return renderOgImage();
}

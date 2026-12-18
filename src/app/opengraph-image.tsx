import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "VK International Limited, IT support in Hong Kong";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("IT solutions and IT support in Hong Kong");
}

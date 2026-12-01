import type { StaticImageData } from "next/image";

export type ImageAsset = string | StaticImageData;

export const assetSrc = (asset: ImageAsset) =>
  typeof asset === "string" ? asset : asset.src;

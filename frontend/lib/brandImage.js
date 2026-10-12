const apiOrigin = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/api\/?$/, "");

export function getBrandImageUrl(image) {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;

  const filename = image.split("/").filter(Boolean).pop();
  return `${apiOrigin}/images/brand/${encodeURIComponent(filename)}`;
}

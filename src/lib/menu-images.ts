/** Verified Unsplash IDs — use auto=format for reliable Next/Image loading. */
export function menuImage(photoId: string): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
}
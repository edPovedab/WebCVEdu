import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Prefix a static asset path with the GitHub Pages basePath.
 *
 * Next.js <Link> and next/image handle basePath automatically, but raw
 * <a href="/file.pdf"> tags do NOT — use this helper for those.
 *
 * Example: assetPath("/Eduardo_Poveda_CV.pdf")
 * → "/repo-name/Eduardo_Poveda_CV.pdf" in production (GitHub Pages)
 * → "/Eduardo_Poveda_CV.pdf" in local dev
 */
export function assetPath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

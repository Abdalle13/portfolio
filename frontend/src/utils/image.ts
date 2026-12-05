const IMAGEKIT_HOST_RE = /^https?:\/\/ik\.imagekit\.io\//i;

export function isImageKitUrl(url?: string | null): url is string {
  return Boolean(url && IMAGEKIT_HOST_RE.test(url.trim()));
}

/**
 * Append ImageKit CDN width, quality, and auto-format (WebP/AVIF) parameters
 * when serving hosted ImageKit URLs.
 */
export function getImageKitUrl(url: string, width: number, quality = 80): string {
  if (!isImageKitUrl(url)) return url;
  const trimmed = url.trim();
  if (/([?&])tr=/.test(trimmed)) return trimmed;
  const sep = trimmed.includes('?') ? '&' : '?';
  return `${trimmed}${sep}tr=w-${width},q-${quality},f-auto`;
}

export interface ResponsiveImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
}

/**
 * Build responsive img attributes (`src`, `srcSet`, `sizes`) for ImageKit assets
 * so mobile devices download smaller WebP/AVIF variants instead of full-size originals.
 */
export function getResponsiveImageProps(
  sourceUrl: string,
  widths: number[],
  sizes: string,
  quality = 80
): ResponsiveImageProps {
  if (!isImageKitUrl(sourceUrl) || widths.length === 0) {
    return { src: sourceUrl };
  }

  const sortedWidths = [...widths].sort((a, b) => a - b);
  const defaultWidth = sortedWidths[Math.floor(sortedWidths.length / 2)];

  return {
    src: getImageKitUrl(sourceUrl, defaultWidth, quality),
    srcSet: sortedWidths
      .map((w) => `${getImageKitUrl(sourceUrl, w, quality)} ${w}w`)
      .join(', '),
    sizes,
  };
}

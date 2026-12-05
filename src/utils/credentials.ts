const localThumbnails = new Set(
  Object.keys(
    import.meta.glob("/public/images/achievements/**/*.{webp,png,jpg,jpeg}"),
  ).map((path) => path.replace("/public", "")),
);

// Only absolute HTTPS links are accepted. Official issuer provenance is reviewed
// when adding verification references to data; it cannot be inferred from a URL.
export function httpsUrl(value?: string): string | undefined {
  if (!value || value !== value.trim() || !/^https:\/\//i.test(value))
    return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}

export function googleDriveDocumentUrl(value?: string): string | undefined {
  const safe = httpsUrl(value);
  if (!safe) return undefined;
  const url = new URL(safe);
  return url.hostname === "drive.google.com" &&
    !url.port &&
    /^\/file\/d\/[a-zA-Z0-9_-]+\/view\/?$/.test(url.pathname)
    ? url.href
    : undefined;
}

// Previews must be deliberately supplied, redacted local images; never embed
// third-party document viewers or auto-generate previews from original PDFs.
export function certificateThumbnail(value?: string): string | undefined {
  return value && localThumbnails.has(value) ? value : undefined;
}

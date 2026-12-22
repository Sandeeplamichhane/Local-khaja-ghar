import "server-only";
import { BlobPreconditionFailedError, del, get, put } from "@vercel/blob";
import type { SiteContent } from "@/types/menu";

const CONTENT_PATH = "content/site.json";

/** False on a computer without the Vercel storage connected. */
export const storageReady = Boolean(
  process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN,
);

export async function readContent(): Promise<{ content: SiteContent; etag?: string }> {
  const file = storageReady
    ? await get(CONTENT_PATH, { access: "public", useCache: false })
    : null;
  if (!file?.stream) return { content: { dishes: {}, offers: [], gallery: [] } };
  return { content: await new Response(file.stream).json(), etag: file.blob.etag };
}

/** Returns false when somebody else saved in between, so the caller can retry. */
export async function writeContent(content: SiteContent, etag?: string) {
  try {
    await put(CONTENT_PATH, JSON.stringify(content), {
      access: "public",
      contentType: "application/json",
      cacheControlMaxAge: 60,
      ...(etag ? { ifMatch: etag, allowOverwrite: true } : { allowOverwrite: false }),
    });
    return true;
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) return false;
    throw error;
  }
}

/** Saves a large and a small version and returns the address of the large one. */
export async function savePhoto(large: File, small: File) {
  const name = `photos/${crypto.randomUUID()}`;
  const options = {
    access: "public",
    contentType: "image/jpeg",
    cacheControlMaxAge: 31536000,
  } as const;
  const [saved] = await Promise.all([
    put(`${name}.jpg`, large, options),
    put(`${name}-s.jpg`, small, options),
  ]);
  return saved.url;
}

export async function deletePhoto(url: string) {
  await del([url, url.replace(/\.jpg$/, "-s.jpg")]);
}

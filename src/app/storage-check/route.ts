import { del, get, head, put, BlobPreconditionFailedError } from "@vercel/blob";
export const dynamic = "force-dynamic";
export async function GET() {
  const p = "check/test.json"; const log: unknown[] = [];
  try {
    await del(p).catch(() => {});
    log.push(["missing", await get(p, { access: "public", useCache: false })]);
    const a = await put(p, '{"n":1}', { access: "public", cacheControlMaxAge: 60, allowOverwrite: false, contentType: "application/json" });
    for (let n = 2; n < 5; n++) {
      const g = await get(p, { access: "public", useCache: false });
      const text = await new Response(g!.stream!).text();
      log.push(["read", text, g!.blob.etag, (await head(p)).etag]);
      await put(p, `{"n":${n}}`, { access: "public", cacheControlMaxAge: 60, allowOverwrite: true, ifMatch: g!.blob.etag, contentType: "application/json" });
    }
    try { await put(p, "{}", { access: "public", allowOverwrite: true, ifMatch: a.etag }); log.push("STALE ACCEPTED"); }
    catch (e) { log.push(["stale refused", e instanceof BlobPreconditionFailedError]); }
    try { await put(p, "{}", { access: "public", allowOverwrite: false }); log.push("DUP ACCEPTED"); }
    catch (e) { log.push(["exists refused", String(e), (e as Error).constructor.name]); }
    log.push(["url", a.url]);
    await del(p);
  } catch (e) { log.push(["ERROR", String(e)]); }
  return Response.json(log);
}

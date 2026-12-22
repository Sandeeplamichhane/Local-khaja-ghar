"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { menu } from "@/data/menu";
import { isSignedIn, signIn, signOut } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";
import { deletePhoto, readContent, savePhoto, storageReady, writeContent } from "@/lib/storage";
import type { SiteContent } from "@/types/menu";

export type Result = { ok: true } | { ok: false; error: string };

class UserError extends Error {}

const MAX_OFFERS = 10;
const MAX_GALLERY = 24;

export async function signInAction(_: string, form: FormData): Promise<string> {
  // Slows down anyone trying many passwords.
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (!(await signIn(String(form.get("password") ?? "")))) return "That password is not right.";
  redirect("/admin");
}

export async function signOutAction() {
  await signOut();
  redirect("/admin");
}

/** Checks the sign-in, runs the change and refreshes the public site. */
async function run(work: () => Promise<void>): Promise<Result> {
  if (!(await isSignedIn())) return { ok: false, error: "Please sign in again." };
  if (!storageReady) return { ok: false, error: "Storage is not connected." };
  try {
    await work();
  } catch (error) {
    if (error instanceof UserError) return { ok: false, error: error.message };
    console.error(error);
    return { ok: false, error: "That did not save. Please try again." };
  }
  updateTag(CONTENT_TAG);
  return { ok: true };
}

/** Always changes the newest saved version, even if two phones save at once. */
async function change(edit: (content: SiteContent) => void) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { content, etag } = await readContent();
    edit(content);
    if (await writeContent(content, etag)) return;
  }
  throw new UserError("Someone else is saving right now. Please try again.");
}

async function photoFrom(form: FormData): Promise<string | undefined> {
  const large = form.get("large");
  const small = form.get("small");
  if (!(large instanceof File) || !(small instanceof File) || large.size === 0) return undefined;
  for (const file of [large, small]) {
    const start = new Uint8Array(await file.slice(0, 3).arrayBuffer());
    const isJpeg = start[0] === 0xff && start[1] === 0xd8 && start[2] === 0xff;
    if (!isJpeg || file.size > 3_000_000) throw new UserError("That photo cannot be used.");
  }
  return savePhoto(large, small);
}

/** Saves the change; if that fails, the new photo is not left behind. */
async function changeWithPhoto(photo: string | undefined, edit: (content: SiteContent) => void) {
  try {
    await change(edit);
  } catch (error) {
    if (photo) await deletePhoto(photo).catch(() => {});
    throw error;
  }
}

const text = (form: FormData, name: string, max: number) =>
  String(form.get(name) ?? "").trim().slice(0, max);

export async function saveDish(form: FormData): Promise<Result> {
  return run(async () => {
    const id = text(form, "id", 80);
    const dish = menu.find((item) => item.id === id && item.status === "published");
    if (!dish) throw new UserError("That dish is not on the menu.");
    const typed = text(form, "price", 10);
    const price = typed ? Number(typed) : null;
    if (price !== null && (!Number.isInteger(price) || price < 1 || price > 100_000)) {
      throw new UserError("Enter the price as a whole number, like 150.");
    }
    const photo = await photoFrom(form);
    let replaced: string | undefined;
    await changeWithPhoto(photo, (content) => {
      const before = content.dishes[id]?.photo;
      replaced = photo ? before : undefined;
      content.dishes[id] = {
        price,
        available: form.get("available") === "on",
        ...(photo || before ? { photo: photo ?? before } : {}),
      };
    });
    if (replaced) await deletePhoto(replaced).catch(() => {});
  });
}

export async function addOffer(form: FormData): Promise<Result> {
  return run(async () => {
    const title = text(form, "title", 80);
    const until = text(form, "until", 10);
    if (!title) throw new UserError("Write what the offer is.");
    if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) throw new UserError("Choose the last day again.");
    const photo = await photoFrom(form);
    await changeWithPhoto(photo, (content) => {
      if (content.offers.length >= MAX_OFFERS) {
        throw new UserError("Delete an old offer first.");
      }
      content.offers.unshift({
        id: crypto.randomUUID(),
        title,
        details: text(form, "details", 300),
        ...(until ? { until } : {}),
        ...(photo ? { photo } : {}),
      });
    });
  });
}

export async function deleteOffer(id: string): Promise<Result> {
  return run(async () => {
    let photo: string | undefined;
    await change((content) => {
      photo = content.offers.find((offer) => offer.id === id)?.photo;
      content.offers = content.offers.filter((offer) => offer.id !== id);
    });
    if (photo) await deletePhoto(photo).catch(() => {});
  });
}

export async function addGalleryPhoto(form: FormData): Promise<Result> {
  return run(async () => {
    const photo = await photoFrom(form);
    if (!photo) throw new UserError("Choose a photo first.");
    await changeWithPhoto(photo, (content) => {
      if (content.gallery.length >= MAX_GALLERY) throw new UserError("Delete an old photo first.");
      content.gallery.unshift({ id: crypto.randomUUID(), photo });
    });
  });
}

export async function deleteGalleryPhoto(id: string): Promise<Result> {
  return run(async () => {
    let photo: string | undefined;
    await change((content) => {
      photo = content.gallery.find((entry) => entry.id === id)?.photo;
      content.gallery = content.gallery.filter((entry) => entry.id !== id);
    });
    if (photo) await deletePhoto(photo).catch(() => {});
  });
}

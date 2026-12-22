"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  addGalleryPhoto,
  addOffer,
  deleteGalleryPhoto,
  deleteOffer,
  saveDish,
  signOutAction,
  type Result,
} from "@/app/admin/actions";
import { cn } from "@/lib/utils";
import type { GalleryPhoto, MenuItem, Offer } from "@/types/menu";
import { FoodImage } from "../FoodImage";
import { appendPhoto, PhotoField, type PreparedPhoto } from "./PhotoField";

const tabs = [
  { id: "offers", label: "Offers" },
  { id: "dishes", label: "Dishes" },
  { id: "gallery", label: "Gallery" },
] as const;

/** Runs a save, then shows whether it worked. */
function useSave() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  function save(work: () => Promise<Result>, done: string, after?: () => void) {
    setMessage(null);
    start(async () => {
      let result: Result;
      try {
        result = await work();
      } catch {
        result = { ok: false, error: "No connection. Please try again." };
      }
      setMessage({ ok: result.ok, text: result.ok ? done : result.error });
      if (result.ok) {
        after?.();
        router.refresh();
      }
    });
  }
  const status = message && (
    <p role="status" className={cn("font-bold", message.ok ? "text-forest" : "text-[#a3230f]")}>
      {message.text}
    </p>
  );
  return { save, pending, status, clear: () => setMessage(null) };
}

export function AdminPanel({
  menu,
  offers,
  gallery,
}: {
  menu: MenuItem[];
  offers: Offer[];
  gallery: GalleryPhoto[];
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("offers");
  return (
    <div className="min-h-dvh bg-paper text-charcoal">
      <header className="sticky top-0 z-20 bg-forest text-cream">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-5">
          <h1 className="text-2xl">Admin</h1>
          <div className="flex items-center gap-5 font-bold">
            <a href="/" target="_blank" className="py-2">
              View site
            </a>
            <form action={signOutAction}>
              <button type="submit" className="py-2">
                Sign out
              </button>
            </form>
          </div>
        </div>
        <div role="group" aria-label="Sections" className="mx-auto flex max-w-2xl px-3">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={cn(
                "min-h-12 flex-1 border-b-4 font-bold",
                tab === id ? "border-amber" : "border-transparent text-cream/75",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-5 py-7 pb-24">
        {tab === "offers" && <OffersTab offers={offers} />}
        {tab === "dishes" && (
          <ul className="space-y-4">
            {menu.map((item) => (
              <DishRow key={item.id} item={item} />
            ))}
          </ul>
        )}
        {tab === "gallery" && <GalleryTab gallery={gallery} />}
      </main>
    </div>
  );
}

function Preview({ photo }: { photo: PreparedPhoto }) {
  // eslint-disable-next-line @next/next/no-img-element -- a local preview, nothing to optimise
  return <img src={photo.preview} alt="Your new photo" className="size-24 rounded-md object-cover" />;
}

function OffersTab({ offers }: { offers: Offer[] }) {
  const { save, pending, status } = useSave();
  const [photo, setPhoto] = useState<PreparedPhoto | null>(null);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    appendPhoto(form, photo);
    save(
      () => addOffer(form),
      "Offer posted.",
      () => {
        element.reset();
        setPhoto(null);
      },
    );
  }

  return (
    <>
      <form onSubmit={submit} className="space-y-4">
        <h2 className="text-3xl text-forest">New offer</h2>
        <div>
          <label htmlFor="title" className="mb-1.5 block font-bold">
            Offer
          </label>
          <input id="title" name="title" required maxLength={80} placeholder="Buy 2 momo, get 1 tea" className="field" />
        </div>
        <div>
          <label htmlFor="details" className="mb-1.5 block font-bold">
            Details (optional)
          </label>
          <textarea id="details" name="details" rows={2} maxLength={300} className="field resize-none" />
        </div>
        <div>
          <label htmlFor="until" className="mb-1.5 block font-bold">
            Last day (optional)
          </label>
          <input id="until" name="until" type="date" className="field" />
        </div>
        <div className="flex items-center gap-4">
          {photo && <Preview photo={photo} />}
          <PhotoField label={photo ? "Change photo" : "Add photo"} photo={photo} onChange={setPhoto} />
        </div>
        <button type="submit" disabled={pending} className="btn btn-ember w-full disabled:opacity-60">
          {pending ? "Posting" : "Post offer"}
        </button>
        {status}
      </form>

      {offers.length > 0 && (
        <ul className="mt-10 border-t border-line">
          {offers.map((offer) => (
            <li key={offer.id} className="flex items-center gap-4 border-b border-line py-4">
              {offer.photo && (
                <FoodImage
                  photo={{ src: offer.photo, alt: offer.title }}
                  sizes="5rem"
                  className="size-20 shrink-0 rounded-md"
                />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="text-xl break-words text-forest">{offer.title}</h3>
                {offer.until && <p className="text-sm text-ash">Until {offer.until}</p>}
              </div>
              <DeleteButton
                label={`Delete offer ${offer.title}`}
                question="Delete this offer?"
                work={() => deleteOffer(offer.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function DishRow({ item }: { item: MenuItem }) {
  const { save, pending, status, clear } = useSave();
  const [photo, setPhoto] = useState<PreparedPhoto | null>(null);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    appendPhoto(form, photo);
    save(() => saveDish(form), "Saved.", () => setPhoto(null));
  }

  return (
    <li className="rounded-md border border-line bg-white p-4">
      <form onSubmit={submit} onChange={clear} className="flex gap-4">
        <input type="hidden" name="id" value={item.id} />
        {photo ? (
          <Preview photo={photo} />
        ) : (
          <FoodImage key={item.photo?.src} photo={item.photo} sizes="6rem" className="size-24 shrink-0 rounded-md" />
        )}
        <div className="min-w-0 flex-1 space-y-3">
          <h2 className="text-2xl leading-tight text-forest">{item.name}</h2>
          <PhotoField label="Change photo" photo={photo} onChange={setPhoto} />
          <div className="flex items-center gap-3">
            <label htmlFor={`price-${item.id}`} className="font-bold">
              NPR
            </label>
            <input
              id={`price-${item.id}`}
              name="price"
              type="text"
              inputMode="numeric"
              maxLength={6}
              defaultValue={item.price ?? ""}
              placeholder="No price"
              aria-label={`Price of ${item.name}`}
              className="field min-w-0"
            />
          </div>
          <label className="flex min-h-11 items-center gap-3 font-bold">
            <input type="checkbox" name="available" defaultChecked={item.available} className="size-5 accent-forest" />
            Available
          </label>
          <button type="submit" disabled={pending} className="btn btn-ember w-full disabled:opacity-60">
            {pending ? "Saving" : "Save"}
          </button>
          {status}
        </div>
      </form>
    </li>
  );
}

function GalleryTab({ gallery }: { gallery: GalleryPhoto[] }) {
  const { save, pending, status } = useSave();
  const [photo, setPhoto] = useState<PreparedPhoto | null>(null);

  function post() {
    const form = new FormData();
    appendPhoto(form, photo);
    save(() => addGalleryPhoto(form), "Photo posted.", () => setPhoto(null));
  }

  return (
    <>
      <h2 className="text-3xl text-forest">Gallery photo</h2>
      <div className="mt-4 flex items-center gap-4">
        {photo && <Preview photo={photo} />}
        <PhotoField label={photo ? "Change photo" : "Choose photo"} photo={photo} onChange={setPhoto} />
      </div>
      <button type="button" onClick={post} disabled={pending || !photo} className="btn btn-ember mt-4 w-full disabled:opacity-60">
        {pending ? "Posting" : "Post photo"}
      </button>
      <div className="mt-3">{status}</div>
      {gallery.length > 0 && (
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {gallery.map((entry) => (
            <li key={entry.id}>
              <FoodImage
                photo={{ src: entry.photo, alt: "Gallery photo" }}
                sizes="14rem"
                className="aspect-square rounded-md"
              />
              <DeleteButton
                label="Delete this photo"
                question="Delete this photo?"
                work={() => deleteGalleryPhoto(entry.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function DeleteButton({
  label,
  question,
  work,
}: {
  label: string;
  question: string;
  work: () => Promise<Result>;
}) {
  const { save, pending, status } = useSave();
  return (
    <div>
      <button
        type="button"
        aria-label={label}
        disabled={pending}
        onClick={() => {
          if (window.confirm(question)) save(work, "Deleted.");
        }}
        className="inline-flex min-h-11 items-center gap-2 px-2 font-bold text-[#a3230f] disabled:opacity-50"
      >
        <Trash2 size={18} aria-hidden />
        {pending ? "Deleting" : "Delete"}
      </button>
      {status}
    </div>
  );
}

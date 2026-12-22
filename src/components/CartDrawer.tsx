"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";
import { clearCart, useCart } from "@/lib/cart";
import { useLang } from "@/lib/i18n";
import { hasPrice } from "@/lib/utils";
import {
  openWhatsApp,
  orderMessage,
  validateCustomer,
  whatsappUrl,
  type Customer,
  type CustomerErrors,
} from "@/lib/whatsapp";
import { Dialog } from "./Dialog";
import { FoodImage } from "./FoodImage";
import { QuantityStepper } from "./QuantityStepper";

/** The whole order on one screen: dishes, name, number, send. */
export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, total } = useCart();
  const words = useLang();
  const { t, nameOf } = words;
  const [customer, setCustomer] = useState<Customer>({ name: "", phone: "", instructions: "" });
  const [errors, setErrors] = useState<CustomerErrors>({});
  /** Set once WhatsApp has been opened. It does not mean the order was sent. */
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: keyof Customer, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: false }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (lines.length === 0) return;
    const found = validateCustomer(customer);
    setErrors(found);
    const firstInvalid = found.name ? "name" : found.phone ? "phone" : null;
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLInputElement>(`[name=${firstInvalid}]`)?.focus();
      return;
    }
    const url = whatsappUrl(orderMessage(lines, customer, words));
    setOpenedUrl(url);
    openWhatsApp(url);
  }

  function close() {
    setOpenedUrl(null);
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      labelledBy="order-title"
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-forest-deep text-cream"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between bg-forest pr-3 pl-5 text-cream">
          <h2 id="order-title" className="name text-2xl">
            {t.yourOrder}
          </h2>
          <button type="button" onClick={close} aria-label={t.close} className="grid size-11 place-items-center">
            <X size={24} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl">{t.empty}</p>
            <button type="button" onClick={close} className="btn btn-ember mt-6 rounded-full">
              {t.seeMenu}
            </button>
          </div>
        ) : openedUrl ? (
          <div className="flex flex-1 flex-col justify-center px-6">
            <p role="status" className="font-display text-3xl leading-tight">
              {t.pressSend}
            </p>
            <button type="button" onClick={() => openWhatsApp(openedUrl)} className="btn btn-ember mt-7 rounded-full">
              {t.openAgain}
            </button>
            <button
              type="button"
              onClick={() => {
                clearCart();
                close();
              }}
              className="btn mt-3 rounded-full border border-amber text-amber"
            >
              {t.sent}
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
              <ul className="divide-y divide-amber/25">
                {lines.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-center gap-3 py-3.5">
                    <FoodImage photo={item.photo} sizes="4rem" className="size-15 shrink-0 rounded-full" />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl leading-tight break-words">{nameOf(item)}</h3>
                      <p className="text-sm text-cream/75 tabular-nums">
                        {hasPrice(item)
                          ? t.price(item.price * quantity)
                          : t.noPrice}
                      </p>
                    </div>
                    <QuantityStepper id={item.id} name={nameOf(item)} quantity={quantity} />
                  </li>
                ))}
              </ul>
              {total !== null && (
                <p className="flex items-baseline justify-between border-t border-amber/60 pt-3 text-lg">
                  {t.total}
                  <span className="text-2xl font-bold text-amber tabular-nums">{t.price(total)}</span>
                </p>
              )}
              <div className="mt-6 space-y-3.5">
                <Field label={t.name} id="customer-name" error={errors.name && t.nameError}>
                  <input
                    id="customer-name"
                    name="name"
                    autoComplete="name"
                    maxLength={80}
                    value={customer.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "customer-name-error" : undefined}
                    className="field"
                  />
                </Field>
                <Field label={t.phone} id="customer-phone" error={errors.phone && t.phoneError}>
                  <input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={24}
                    value={customer.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "customer-phone-error" : undefined}
                    className="field"
                  />
                </Field>
                <Field label={t.instructions} id="customer-instructions">
                  <input
                    id="customer-instructions"
                    name="instructions"
                    maxLength={300}
                    value={customer.instructions}
                    onChange={(event) => update("instructions", event.target.value)}
                    className="field"
                  />
                </Field>
              </div>
            </div>
            <div className="border-t border-amber/25 px-5 pt-3 pb-[calc(0.9rem+env(safe-area-inset-bottom))]">
              <button type="submit" className="btn btn-ember w-full rounded-full text-lg">
                {t.send}
              </button>
            </div>
          </form>
        )}
      </div>
    </Dialog>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string | false;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-semibold text-amber">
          {error}
        </p>
      )}
    </div>
  );
}

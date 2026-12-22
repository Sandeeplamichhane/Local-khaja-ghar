"use client";

import { ArrowLeft, MessageCircle, X } from "lucide-react";
import { useRef, useState } from "react";
import { clearCart, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import {
  orderMessage,
  validateCustomer,
  whatsappUrl,
  type Customer,
  type CustomerErrors,
} from "@/lib/whatsapp";
import { Dialog } from "./Dialog";
import { useOrderPanels } from "./OrderProvider";

const blank: Customer = { name: "", phone: "", instructions: "" };

export function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, total } = useCart();
  const { openCart } = useOrderPanels();
  const [customer, setCustomer] = useState(blank);
  const [errors, setErrors] = useState<CustomerErrors>({});
  /** Set once WhatsApp has been opened. It does not mean the order was sent. */
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: keyof Customer, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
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
    const url = whatsappUrl(orderMessage(lines, customer));
    setOpenedUrl(url);
    // In-app browsers can block new tabs, so fall back to this one.
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
  }

  function close() {
    setOpenedUrl(null);
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      labelledBy="checkout-title"
      className="sheet m-0 mt-auto h-[94dvh] max-h-none w-full max-w-none overflow-hidden rounded-t-xl bg-paper text-charcoal md:m-auto md:h-fit md:max-h-[90dvh] md:max-w-4xl md:rounded-lg"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex items-center justify-between bg-forest py-3 pr-3 pl-5 text-cream md:pl-8">
          <h2 id="checkout-title" className="text-2xl">
            {openedUrl ? "Finish in WhatsApp" : "Place your order"}
          </h2>
          <button type="button" onClick={close} aria-label="Close checkout" className="grid size-11 place-items-center">
            <X size={24} />
          </button>
        </div>

        {openedUrl ? (
          <div className="flex flex-1 flex-col items-start justify-center px-5 py-12 md:px-16 md:py-20">
            <p role="status" className="font-display text-3xl leading-tight text-forest md:text-4xl">
              Press send in WhatsApp to place your order.
            </p>
            <p className="mt-4 text-lg text-ash">
              Your order is confirmed only when Local Khaja Ghar replies.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={openedUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ember">
                <MessageCircle size={20} aria-hidden />
                Open WhatsApp again
              </a>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  close();
                }}
                className="btn border border-forest/45 text-forest hover:bg-forest hover:text-white"
              >
                I sent it, clear my cart
              </button>
            </div>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={submit}
            noValidate
            className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain md:grid md:grid-cols-[1.1fr_1fr]"
          >
            <div className="space-y-5 px-5 py-6 md:px-8 md:py-8">
              <Field label="Name" error={errors.name} id="customer-name">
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
              <Field label="Contact number" error={errors.phone} id="customer-phone">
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
              <Field label="Additional instructions (optional)" id="customer-instructions">
                <textarea
                  id="customer-instructions"
                  name="instructions"
                  rows={3}
                  maxLength={500}
                  value={customer.instructions}
                  onChange={(event) => update("instructions", event.target.value)}
                  className="field resize-none"
                />
              </Field>
            </div>

            <div className="flex flex-1 flex-col bg-cream px-5 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:px-8 md:py-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl text-forest">Order summary</h3>
                <button
                  type="button"
                  onClick={openCart}
                  className="flex min-h-11 items-center gap-1.5 text-sm font-bold text-ember"
                >
                  <ArrowLeft size={16} aria-hidden />
                  Edit
                </button>
              </div>
              <ul className="mt-1 divide-y divide-line">
                {lines.map(({ item, quantity }) => (
                  <li key={item.id} className="flex justify-between gap-4 py-3">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-ash tabular-nums">
                        {quantity} x {formatPrice(item.price)}
                      </p>
                    </div>
                    <p className="font-bold tabular-nums">{formatPrice(item.price * quantity)}</p>
                  </li>
                ))}
              </ul>
              {customer.instructions.trim() && (
                <p className="border-t border-line py-3 text-sm break-words whitespace-pre-line text-ash">
                  {customer.instructions.trim()}
                </p>
              )}
              <p className="mt-auto flex items-baseline justify-between border-t border-forest/40 pt-4 text-lg">
                Subtotal
                <span className="text-2xl font-bold text-forest tabular-nums">{formatPrice(total)}</span>
              </p>
              <button type="submit" disabled={lines.length === 0} className="btn btn-ember mt-5 w-full disabled:opacity-50">
                <MessageCircle size={20} aria-hidden />
                Send order on WhatsApp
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
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-semibold text-[#a3230f]">
          {error}
        </p>
      )}
    </div>
  );
}

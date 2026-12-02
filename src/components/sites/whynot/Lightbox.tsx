"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { bookSpreads, makeoverImages, type LightboxImage } from "./data";

type SetName = "gallery" | "book";
type OpenState = { set: SetName; index: number } | null;

const sets: Record<SetName, LightboxImage[]> = { gallery: makeoverImages, book: bookSpreads };
const LightboxContext = createContext<(set: SetName, index: number) => void>(() => {});

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState<OpenState>(null);
  const show = useCallback((set: SetName, index: number) => setOpen({ set, index }), []);
  const close = useCallback(() => setOpen(null), []);
  return (
    <LightboxContext.Provider value={show}>
      {children}
      {open && (
        <Lightbox
          images={sets[open.set]}
          index={open.index}
          onClose={close}
          onIndex={(index) => setOpen({ ...open, index })}
        />
      )}
    </LightboxContext.Provider>
  );
}

export function ZoomButton({
  set,
  index = 0,
  label,
  className = "",
  children,
}: {
  set: SetName;
  index?: number;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const show = useContext(LightboxContext);
  return (
    <button type="button" onClick={() => show(set, index)} className={className} aria-label={label}>
      {children}
    </button>
  );
}

function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (!d.open) d.showModal();
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    d.addEventListener("cancel", onCancel);
    return () => d.removeEventListener("cancel", onCancel);
  }, [onClose]);

  const multi = images.length > 1;
  const go = (step: number) => onIndex((index + step + images.length) % images.length);
  const img = images[index];
  const closeOnBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Enlarged image"
      className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/85"
      onClick={closeOnBackdrop}
      onKeyDown={(e) => {
        if (!multi) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (!multi || touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex h-full w-full items-center justify-center p-4" onClick={closeOnBackdrop}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt={img.alt} className="max-h-[90vh] max-w-full rounded-xl object-contain" />
      </div>
      <button type="button" onClick={onClose} className="btn-light absolute top-4 right-4" aria-label="Close">
        Close
      </button>
      {multi && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className="btn-light absolute top-1/2 left-4"
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="btn-light absolute top-1/2 right-4"
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}
    </dialog>
  );
}

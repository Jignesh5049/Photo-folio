"use client";

import { useLayoutEffect, RefObject } from "react";

/** Native modal dialogs make all content outside the top layer inert. */
export function useModalFocusTrap(
  isOpen: boolean,
  dialogRef: RefObject<HTMLDialogElement | null>,
  initialFocusRef?: RefObject<HTMLElement | null>
) {

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const opener = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const lenis = window.__lenis;
    const wasScrolling = Boolean(lenis && !lenis.isStopped);

    dialog.showModal();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (wasScrolling) lenis?.stop();
    (initialFocusRef?.current ?? dialog.querySelector<HTMLElement>("button:not([disabled])"))?.focus({
      preventScroll: true,
    });

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      if (wasScrolling && window.__lenis === lenis) lenis?.start();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isOpen, dialogRef, initialFocusRef]);
}

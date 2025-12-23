"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "lg";
};

export default function Modal({
  open,
  onClose,
  children,
  size = "sm",
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className={`bg-white rounded-xl shadow-lg w-full
        ${size === "sm" ? "max-w-md" : "max-w-3xl"}`}
      >
        {children}
      </div>
    </div>
  );
}

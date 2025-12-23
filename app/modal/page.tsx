"use client";

import { useState } from "react";
import Modal from "@/components/ui/modal";
import { ModalHeader } from "@/components/ui/modal-header";
import { ModalFooter } from "@/components/ui/modal-footer";

export default function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Open Modal
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalHeader
          title="Confirm action?"
          description="This action can lead to this circumstance."
          onClose={() => setOpen(false)}
        />

        <div className="p-4 text-sm text-gray-600">
          Are you sure you want to continue?
        </div>

        <ModalFooter
          onCancel={() => setOpen(false)}
          onConfirm={() => setOpen(false)}
        />
      </Modal>
    </>
  );
}

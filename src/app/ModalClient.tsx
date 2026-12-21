"use client"

import Modal from "@/components/ui/Modal";

export default function ModalClient() {
  return (
    <Modal title="Example Modal" open={false} onClose={() => {}}>
      <p>This is an example modal content.</p>
    </Modal>
  );
}

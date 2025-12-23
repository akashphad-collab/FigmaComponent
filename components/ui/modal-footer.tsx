type ModalFooterProps = {
    onCancel: () => void;
    onConfirm: () => void;
  };
  
  export function ModalFooter({
    onCancel,
    onConfirm,
  }: ModalFooterProps) {
    return (
      <div className="flex justify-end gap-2 p-4 border-t">
        <button
          onClick={onCancel}
          className="px-4 py-2 border rounded-md"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 bg-black text-white rounded-md"
        >
          Save
        </button>
      </div>
    );
  }
  
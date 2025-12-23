import { X } from "lucide-react";

type ModalHeaderProps = {
  title: string;
  description?: string;
  onClose: () => void;
};

export function ModalHeader({
  title,
  description,
  onClose,
}: ModalHeaderProps) {
  return (
    <div className="flex items-start justify-between p-4 border-b">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-gray-500">{description}</p>
        )}
      </div>
      <button onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  );
}

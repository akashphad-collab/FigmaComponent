import { cn } from "@/lib/utils";

type CardVariant = "default" | "hover" | "selected" | "muted";

interface CardProps {
  title: string;
  description?: string;
  variant?: CardVariant;
  className?: string;
  children?: React.ReactNode;
}

export default function Card({
  title,
  description,
  variant = "default",
  className,
  children,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-5 transition",
        "min-h-[140px]",
        variant === "default" && "border-gray-200",
        variant === "hover" && "border-gray-200 hover:shadow-md",
        variant === "selected" &&
          "border-blue-500 ring-2 ring-blue-500/30",
        variant === "muted" && "bg-gray-100 border-gray-200",
        className
      )}
    >
      <h3 className="text-base font-semibold">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      )}

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

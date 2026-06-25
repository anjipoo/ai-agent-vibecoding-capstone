import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function Textarea({ label, className, id, ...props }: TextareaProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label htmlFor={inputId} className="block space-y-2 text-sm">
      <span className="font-medium text-zinc-700 dark:text-zinc-200">{label}</span>
      <textarea
        id={inputId}
        className={cn(
          "min-h-32 w-full rounded-lg border border-border bg-surface px-3 py-2 outline-none ring-accent focus:ring-2",
          className,
        )}
        {...props}
      />
    </label>
  );
}

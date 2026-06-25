import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, className, id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label htmlFor={inputId} className="block space-y-2 text-sm">
      <span className="font-medium text-zinc-700 dark:text-zinc-200">{label}</span>
      <input
        id={inputId}
        className={cn(
          "w-full rounded-lg border border-border bg-surface px-3 py-2 outline-none ring-accent focus:ring-2",
          className,
        )}
        {...props}
      />
    </label>
  );
}

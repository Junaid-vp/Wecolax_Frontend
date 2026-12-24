"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface CustomSelectOption {
  value: string;
  label: string;
}

export function CustomSelect({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Select option",
  ariaLabel,
  className,
}: {
  id?: string;
  value: string;
  onValueChange: (val: string) => void;
  options: CustomSelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}) {
  const selectedLabel =
    options.find((opt) => opt.value === value)?.label ?? placeholder;

  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (next !== null && next !== undefined) {
          onValueChange(String(next));
        }
      }}
    >
      <SelectTrigger
        id={id}
        aria-label={ariaLabel}
        className={cn(
          "h-9 w-full rounded-xl border-input bg-background px-3 text-sm cursor-pointer",
          className
        )}
      >
        <SelectValue>{selectedLabel}</SelectValue>
      </SelectTrigger>
      <SelectContent align="start" className="rounded-xl">
        {options.map((opt) => (
          <SelectItem
            key={opt.value}
            value={opt.value}
            className="rounded-lg cursor-pointer"
          >
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

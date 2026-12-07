"use client";

import { Command } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SlashCommandId, SlashCommandItem } from "./slash-commands";

export function SlashCommandMenu({
  commands,
  query,
  onSelect,
}: {
  commands: SlashCommandItem[];
  query: string;
  onSelect: (id: SlashCommandId) => void;
}) {
  const normalized = query.trim().toLowerCase();
  const filtered = commands.filter(
    (c) =>
      c.command.startsWith(normalized) ||
      c.label.toLowerCase().includes(normalized.replace(/^\//, ""))
  );

  if (filtered.length === 0) return null;

  return (
    <div
      role="listbox"
      aria-label="Project slash commands"
      className="rounded-2xl border border-border bg-popover/95 backdrop-blur-md shadow-xl p-1.5 space-y-1 max-h-60 overflow-y-auto"
    >
      <div className="px-2.5 py-1 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
        <Command className="w-3 h-3" />
        <span>WeColax Workflow Commands</span>
      </div>
      {filtered.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className={cn(
            "w-full text-left px-3 py-2 rounded-xl flex flex-col gap-0.5 transition-colors cursor-pointer",
            item.enabled
              ? "hover:bg-muted text-foreground"
              : "opacity-60 hover:bg-muted/40 text-muted-foreground"
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold">{item.command}</span>
            <span className="text-[11px] font-medium">
              {item.enabled ? item.label : "Locked"}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            {item.enabled ? item.description : item.disabledReason}
          </p>
        </button>
      ))}
    </div>
  );
}

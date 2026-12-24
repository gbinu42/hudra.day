"use client";

import { Check, ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface TextChoice {
  id: string;
  title: string;
  detail?: string;
  on: boolean;
}

const buttonClass = (on: boolean) =>
  cn(
    "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary",
    on
      ? "border-primary/30 bg-primary/10 text-primary"
      : "border-gray-200 bg-white text-gray-600 hover:text-primary",
  );

/** What can be shown in one language: a list to tick, or a plain switch when there is only one text */
export default function TextMenu({
  name,
  choices,
  onChange,
}: {
  name: string;
  choices: TextChoice[];
  /** The texts to show or to hide */
  onChange: (ids: string[], on: boolean) => void;
}) {
  if (!choices.length) return null;
  const count = choices.filter((c) => c.on).length;
  if (choices.length === 1) {
    const [{ id, title, detail, on }] = choices;
    return (
      <button
        type="button"
        aria-pressed={on}
        title={[title, detail].filter(Boolean).join(": ")}
        onClick={() => onChange([id], !on)}
        className={buttonClass(on)}
      >
        {on && <Check className="h-4 w-4" aria-hidden />}
        {name}
      </button>
    );
  }
  const all = count === choices.length;
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`${name}: ${count} of ${choices.length} shown`}
        className={cn(buttonClass(count > 0), "group max-sm:px-2.5 sm:pe-2")}
      >
        {name}
        {count > 0 && (
          <span className="min-w-5 rounded-full bg-white px-1.5 text-center text-xs leading-5 tabular-nums">
            {count}
          </span>
        )}
        <ChevronDown
          className="h-4 w-4 opacity-60 transition-transform max-sm:hidden group-data-[state=open]:rotate-180"
          aria-hidden
        />
      </PopoverTrigger>
      <PopoverContent
        collisionPadding={12}
        aria-label={name}
        className="w-80 max-w-[calc(100vw-1.5rem)] rounded-xl border-gray-200 bg-white p-1.5"
      >
        <div className="flex items-center justify-between px-2.5 pb-1 pt-1.5 text-sm text-muted-foreground">
          {name}
          <button
            type="button"
            onClick={() =>
              onChange(
                choices.map((c) => c.id),
                !all,
              )
            }
            className="rounded text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {all ? "Hide all" : "Show all"}
          </button>
        </div>
        {choices.map(({ id, title, detail, on }) => (
          <label
            key={id}
            className="flex cursor-pointer items-start gap-3 rounded-lg px-2.5 py-2 hover:bg-gray-50"
          >
            <Checkbox
              checked={on}
              onCheckedChange={(v) => onChange([id], v === true)}
              className="mt-0.5"
            />
            <span className="text-sm leading-tight text-foreground">
              {title}
              {detail && (
                <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                  {detail}
                </span>
              )}
            </span>
          </label>
        ))}
      </PopoverContent>
    </Popover>
  );
}

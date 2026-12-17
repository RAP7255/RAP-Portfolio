"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/data/site";

const helpText = [
  "home     → back to the portfolio",
  "work     → jump to selected work",
  "contact  → email Rajvardhan",
  "whoami   → identify yourself",
  "flag     → ???",
].join("\n");

type Entry = { input: string; output: string };

export function NotFoundTerminal() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [log, setLog] = useState<Entry[]>([
    { input: "help", output: helpText },
  ]);

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;

    let output = "";

    switch (command) {
      case "help":
        output = helpText;
        break;
      case "home":
      case "cd ~":
      case "cd /":
        output = "→ navigating home…";
        router.push("/");
        break;
      case "work":
      case "projects":
        output = "→ opening selected work…";
        router.push("/#work");
        break;
      case "contact":
      case "email":
        output = `→ opening mail client for ${profile.email}…`;
        window.location.href = `mailto:${profile.email}`;
        break;
      case "whoami":
        output = "a curious visitor · lost in the mesh";
        break;
      case "flag":
        output = "flag{routing_is_hard}";
        break;
      case "sudo":
      case "sudo su":
        output = "nice try. permissions: denied.";
        break;
      case "clear":
        setLog([]);
        setValue("");
        return;
      default:
        output = `command not found: ${command} — type "help"`;
    }

    setLog((entries) => [...entries, { input: raw, output }]);
    setValue("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(value);
  };

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-border-strong bg-panel/70 shadow-xl">
      <div className="flex items-center gap-2 border-b border-border bg-panel-2/50 px-3.5 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-border-strong" />
          <span className="size-2 rounded-full bg-border-strong" />
          <span className="size-2 rounded-full bg-accent/60" />
        </span>
        <span className="ml-1 font-mono text-[10px] text-muted">
          404 — /bin/sh
        </span>
      </div>

      <div className="max-h-56 overflow-y-auto p-4 font-mono text-[12px] leading-relaxed">
        {log.map((entry, index) => (
          <div key={`${entry.input}-${index}`} className="mb-2 last:mb-0">
            <p className="text-fg">
              <span className="mr-2 text-accent">$</span>
              {entry.input}
            </p>
            {entry.output && (
              <p className="whitespace-pre-line pl-4 text-muted">
                {entry.output}
              </p>
            )}
          </div>
        ))}

        <form onSubmit={onSubmit} className="mt-2 flex items-center gap-2">
          <label htmlFor="notfound-command" className="text-accent">
            $
          </label>
          <input
            id="notfound-command"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder='type "help"'
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-fg outline-none placeholder:text-muted/60"
          />
        </form>
      </div>
    </div>
  );
}

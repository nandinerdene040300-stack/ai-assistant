"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { type SubmitEvent, useEffect, useRef, useState } from "react";
import { ArrowUp, Image as ImageIcon, LoaderCircle, MessageSquare } from "lucide-react";
import { useWorkspaceContext } from "@/app/generate-image/_components/workspace/WorkspaceProvider";

type PromptInputProps = {
  mode: "chat" | "image";
  pending: boolean;
  compact?: boolean;
  send: (prompt: string) => Promise<boolean>;
};

export const PromptInput = ({ mode }: PromptInputProps) => {
  const { pending, send } = useWorkspaceContext();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;
  const instant = false;

  useEffect(() => {
    if (!pending) textareaRef.current?.focus();
  }, [pending]);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = prompt.trim();
    if (value && (await send(value))) setPrompt("");
  };

  return (
    <div className={`mx-auto w-full max-w-3xl shrink-0`}>
      <form className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4" onSubmit={submit}>
        <Textarea
          ref={textareaRef}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          placeholder={mode === "image" ? "Describe the image you want to create..." : "Ask anything..."}
          value={prompt}
          maxLength={8000}
          disabled={pending}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
            event.preventDefault();
            if (!pending && prompt.trim()) event.currentTarget.form?.requestSubmit();
          }}
        />
        <div className="flex items-center justify-between gap-3 px-1 pt-2">
          <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-400">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />
            <span className="hidden sm:inline">{mode === "image" ? "Image generation · Enter to send, Shift + Enter for a new line" : "AI Assistant"}</span>
          </div>
          <Button type="submit" className="rounded-xl bg-teal-300 px-4 font-semibold text-teal-950 hover:bg-teal-200" disabled={pending || !prompt.trim()}>
            {pending ? <LoaderCircle className="motion-safe:animate-spin" size={17} /> : <ArrowUp size={18} />}
            <span>{mode === "image" ? "Generate" : "Send"}</span>
          </Button>
        </div>
      </form>
      <p className="mt-2 px-2 text-center text-xs text-zinc-500 sm:hidden">Enter to send</p>
    </div>
  );
};

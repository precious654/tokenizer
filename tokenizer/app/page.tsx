"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { tokenizeText } from "@/actions/tokenizer";

interface responseData {
  words: string[];
  no_of_words: number;
  characters: number;
  original_text: string;
}

export default function Home() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState<responseData | null>(null);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = await tokenizeText(text);
    setSubmitted(data);
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col gap-6 px-6 py-24">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Tokenizer
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="text-input" className="sr-only">
            Text to tokenize
          </label>
          <input
            id="text-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter some text…"
            className="h-12 flex-1 rounded-lg border border-black/10 bg-white px-4 text-black outline-none focus:border-black/40 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white/40"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="h-12 rounded-lg bg-foreground px-6 font-medium text-background transition-colors hover:bg-[#383838] disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-[#ccc]"
          >
            Submit
          </button>
        </form>

        {submitted !== null && (
          <div className="rounded-lg bg-black/4 px-4 py-3 text-zinc-700 dark:bg-white/6 dark:text-zinc-300">
            <p>
              You entered:{" "}
              <span className="font-medium">{submitted.original_text}</span>
            </p>
            <br />
            <p>
              The number of tokens are:{" "}
              <span className="font-medium">{submitted.no_of_words}</span>
            </p>
            <br />
            <p>
              The number of characters are:{" "}
              <span className="font-medium">{submitted.characters}</span>
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

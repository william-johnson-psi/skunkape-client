"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { searchWikipedia, wikipediaUrl, type WikipediaResult } from "./client";
import Message from "../foundation/Message";

export default function WikiSearch() {
  const router = useRouter();
  const criteria = useSearchParams().get("criteria") ?? "";
  const [text, setText] = useState(criteria);
  const [results, setResults] = useState<WikipediaResult[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!criteria) return;
    const load = async () => {
      setError("");
      try {
        setResults(await searchWikipedia(criteria));
      } catch {
        setError("Could not search Wikipedia.");
      }
    };
    load();
  }, [criteria]);

  const submit = () => {
    if (!text.trim()) {
      setError("Search box is empty.");
      return;
    }
    router.push(`/wikisearch?criteria=${encodeURIComponent(text.trim())}`);
  };

  return (
    <>
      <form onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate className="mb-6">
        <label htmlFor="criteria" className="block font-medium mb-1">Search Wikipedia</label>
        <div className="flex gap-2">
          <input
            id="criteria"
            type="text"
            value={text}
            placeholder="e.g. Skunk ape"
            onChange={(e) => setText(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <button type="submit" className="border rounded px-3 py-2 font-medium">Search</button>
        </div>
      </form>

      <Message text={error} />

      {criteria && (
        <>
          <h2 className="text-xl font-bold mt-8 mb-3">Wikipedia pages</h2>
          {results.length === 0 ? (
            <p>No pages found.</p>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={r.pageid} className="border-b py-2">
                  <a href={wikipediaUrl(r.pageid)} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                    {r.title} ↗
                  </a>
                  <p className="text-sm">{r.snippet}…</p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}

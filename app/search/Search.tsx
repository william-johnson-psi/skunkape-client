"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { searchArticles, type Article } from "../articles/client";
import RecentArticles from "../articles/RecentArticles";
import { searchUsers, ROLE_LABELS, type User } from "../(account)/client";
import Message from "../foundation/Message";

export default function Search() {
  const router = useRouter();
  const criteria = useSearchParams().get("criteria") ?? "";
  const [text, setText] = useState(criteria);
  const [articles, setArticles] = useState<Article[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!criteria) return;
    const load = async () => {
      setError("");
      try {
        setArticles(await searchArticles(criteria));
        setUsers(await searchUsers(criteria));
      } catch {
        setError("Could not search. Try again.");
      }
    };
    load();
  }, [criteria]);

  const submit = () => {
    if (!text.trim()) {
      setError("Type something to search.");
      return;
    }
    router.push(`/search?criteria=${encodeURIComponent(text.trim())}`);
  };

  return (
    <>
      <form onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate className="mb-6">
        <label htmlFor="criteria" className="block font-medium mb-1">Search articles and users</label>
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
          <h2 className="text-xl font-bold mt-8 mb-3">Articles</h2>
          {articles.length === 0 ? (
            <p>No articles found.</p>
          ) : (
            <RecentArticles articles={articles} />
          )}

          <h2 className="text-xl font-bold mt-8 mb-3">Users</h2>
          {users.length === 0 ? (
            <p>No users found.</p>
          ) : (
            <ul>
              {users.map((u) => (
                <li key={u._id} className="border-b py-2">
                  <Link href={`/profile/${u._id}`} className="underline font-medium">{u.username}</Link>
                  <p className="text-sm">
                    {ROLE_LABELS[u.role]}
                    {u.role === "Researcher" && u.credentials && ` · ${u.credentials}`}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}

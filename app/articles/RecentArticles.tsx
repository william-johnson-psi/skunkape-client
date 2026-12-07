import Link from "next/link";
import type { Article } from "./client";

export default function RecentArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return <p>No articles yet.</p>;
  return (
    <ul>
      {articles.map((a) => (
        <li key={a._id} className="border-b py-2">
          <Link href={`/details/${a._id}`} className="underline font-medium">{a.title}</Link>
          {a.author && (
            <p className="text-sm">
              by <Link href={`/profile/${a.author._id}`} className="underline">{a.author.username}</Link>
            </p>
          )}
          {a.imageUrl && (
            <img src={a.imageUrl} alt={a.title} className="mt-2 max-h-64 max-w-full rounded" />
          )}
          {a.snippet && <p className="text-sm">{a.snippet}</p>}
        </li>
      ))}
    </ul>
  );
}

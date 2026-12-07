"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "../../../foundation/NavBar";
import { findUserById, profile, ROLE_LABELS, type User } from "../../client";
import { findSightingsByUser, type Sighting } from "../../../sightings/client";
import { findBookmarksByUser, findArticlesByAuthor, type Article, type Bookmark } from "../../../articles/client";
import Message from "../../../foundation/Message";
import { formatDate } from "../../../foundation/formatDate";

export default function OtherProfilePage() {
  const params = useParams();
  const id = String(params.id);
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const me = await profile();
      if (me?._id === id) {
        router.push("/profile");
        return;
      }
      try {
        const found = await findUserById(id);
        setUser(found);
        if (found) {
          setSightings(await findSightingsByUser(found._id));
          setBookmarks(await findBookmarksByUser(found._id));
          setArticles(await findArticlesByAuthor(found._id));
        }
      } catch {
        setError("Could not load this profile.");
      }
      setLoading(false);
    };
    load();
  }, [id, router]);

  return (
    <div>
      <NavBar />
      <div className="max-w-md mx-auto px-6 py-8">
        <Message text={error} />
        {!loading && !user && !error && <p>User not found.</p>}

        {user && (
          <>
            <h1 className="text-2xl font-bold">{user.username}</h1>
            <p className="mt-1">{ROLE_LABELS[user.role]}</p>
            {user.role === "Researcher" && user.credentials && <p className="text-sm mt-1">Credentials: {user.credentials}</p>}
            {user.role === "Admin" && user.adminSince && <p className="text-sm mt-1">Admin since {formatDate(user.adminSince)}</p>}

            <h2 className="text-xl font-bold mt-8 mb-3">Sightings</h2>
            {sightings.length === 0 ? (
              <p>No sightings yet.</p>
            ) : (
              <ul>
                {sightings.map((s) => (
                  <li key={s._id} className="border-b py-2">
                    <p className="font-medium">{s.title}</p>
                    <p className="text-sm">{formatDate(s.date)}{s.location && ` · ${s.location}`}</p>
                  </li>
                ))}
              </ul>
            )}

            <h2 className="text-xl font-bold mt-8 mb-3">Articles</h2>
            {articles.length === 0 ? (
              <p>No articles yet.</p>
            ) : (
              <ul>
                {articles.map((a) => (
                  <li key={a._id} className="border-b py-2">
                    <Link href={`/details/${a._id}`} className="underline">{a.title}</Link>
                  </li>
                ))}
              </ul>
            )}

            <h2 className="text-xl font-bold mt-8 mb-3">Bookmarks</h2>
            {bookmarks.length === 0 ? (
              <p>No bookmarks yet.</p>
            ) : (
              <ul>
                {bookmarks.filter((b) => b.article).map((b) => (
                  <li key={b._id} className="border-b py-2">
                    <Link href={`/details/${b.article._id}`} className="underline">{b.article.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

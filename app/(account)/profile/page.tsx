"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "../../foundation/NavBar";
import Field from "../../foundation/Field";
import PasswordField from "../../foundation/PasswordField";
import Message from "../../foundation/Message";
import { formatDate } from "../../foundation/formatDate";
import { profile, updateProfile, ROLE_LABELS, type User } from "../client";
import { findSightingsByUser, type Sighting } from "../../sightings/client";
import { findBookmarksByUser, findArticlesByAuthor, type Article, type Bookmark } from "../../articles/client";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [password, setPassword] = useState("");
  const [credentials, setCredentials] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      const me = await profile();
      if (!me) {
        router.push("/login");
        return;
      }
      setUser(me);
      setCredentials(me.credentials ?? "");
      setSightings(await findSightingsByUser(me._id));
      setBookmarks(await findBookmarksByUser(me._id));
      setArticles(await findArticlesByAuthor(me._id));
    };
    load();
  }, [router]);

  const save = async () => {
    setError("");
    setMessage("");
    const isResearcher = user?.role === "Researcher";
    if (isResearcher && !credentials.trim()) {
      setError("Enter your credentials.");
      return;
    }
    try {
      setUser(await updateProfile({
        password: password || undefined,
        credentials: isResearcher ? credentials : undefined,
      }));
      setPassword("");
      setMessage("Saved!");
    } catch {
      setError("Could not save your changes.");
    }
  };

  if (!user) {
    return <NavBar />;
  }

  return (
    <div>
      <NavBar />
      <div className="max-w-md mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>
        <Message text={error} />
        <Message text={message} success />

        <form onSubmit={(event) => { event.preventDefault(); save(); }} noValidate>
          <Field id="username" label="Username" value={user.username} placeholder="Username" disabled />
          <Field id="role" label="Role" value={ROLE_LABELS[user.role]} placeholder="Role" disabled />
          {user.role === "Admin" && user.adminSince && (
            <Field id="adminSince" label="Admin since" value={formatDate(user.adminSince)} placeholder="Admin since" disabled />
          )}
          {user.role === "Researcher" && (
            <Field id="credentials" label="Credentials" value={credentials} placeholder="e.g. PhD, Cryptozoology" onChange={setCredentials} />
          )}
          <PasswordField id="password" label="New password" value={password} placeholder="Leave blank to keep your current password" onChange={setPassword} />
          <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Save</button>
        </form>

        <h2 className="text-xl font-bold mt-8 mb-3">My sightings</h2>
        {sightings.length === 0 && <p>No sightings yet.</p>}
        <ul>
          {sightings.map((sighting) => (
            <li key={sighting._id} className="border-b py-2">
              <p className="font-medium">{sighting.title}</p>
              <p className="text-sm">
                {formatDate(sighting.date)}
                {sighting.location && ` - ${sighting.location}`}
              </p>
            </li>
          ))}
        </ul>

        <h2 className="text-xl font-bold mt-8 mb-3">My articles</h2>
        {articles.length === 0 && <p>No articles yet.</p>}
        <ul>
          {articles.map((a) => (
            <li key={a._id} className="border-b py-2">
              <Link href={`/details/${a._id}`} className="underline">{a.title}</Link>
            </li>
          ))}
        </ul>

        <h2 className="text-xl font-bold mt-8 mb-3">My bookmarks</h2>
        {bookmarks.length === 0 && <p>No bookmarks yet.</p>}
        <ul>
          {bookmarks.map((b) => (
            <li key={b._id} className="border-b py-2">
              <Link href={`/details/${b.article._id}`} className="underline">{b.article.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

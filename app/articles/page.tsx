"use client";

import { useEffect, useState } from "react";
import NavBar from "../foundation/NavBar";
import RecentArticles from "./RecentArticles";
import { createArticle, findRecentArticles, imageUrlError, type Article } from "./client";
import { profile, type User } from "../(account)/client";
import Field from "../foundation/Field";
import Message from "../foundation/Message";

export default function ArticlesPage() {
  const [user, setUser] = useState<User | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [title, setTitle] = useState("");
  const [snippet, setSnippet] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [titleError, setTitleError] = useState("");
  const [imageError, setImageError] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setUser(await profile());
      try {
        setArticles(await findRecentArticles());
      } catch {
        setError("Could not load articles.");
      }
    };
    load();
  }, []);

  const submit = async () => {
    setError("");
    const badTitle = !title.trim() ? "Enter a title." : "";
    const badImage = imageUrlError(imageUrl);
    setTitleError(badTitle);
    setImageError(badImage);
    if (badTitle || badImage) return;
    try {
      const article = await createArticle({ title, snippet, imageUrl });
      setArticles([article, ...articles]);
      setTitle("");
      setSnippet("");
      setImageUrl("");
    } catch {
      setError("Could not create the article.");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Articles</h1>
        <Message text={error} />

        {user && (
          <form onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate className="mb-8">
            <h2 className="text-xl font-bold mb-3">Write an article</h2>
            <Field id="title" label="Title" value={title} placeholder="e.g. Skunk ape tracks found near Ochopee" onChange={setTitle} error={titleError} />
            <Field id="snippet" label="Summary" value={snippet} placeholder="A short summary of the article" onChange={setSnippet} rows={3} />
            <Field id="imageUrl" label="Image link (optional)" value={imageUrl} placeholder="https://example.com/skunk-ape.jpg" onChange={setImageUrl} error={imageError} />
            <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Create article</button>
          </form>
        )}

        <h2 className="text-xl font-bold mb-3">Recent articles</h2>
        <RecentArticles articles={articles} />
      </div>
    </div>
  );
}

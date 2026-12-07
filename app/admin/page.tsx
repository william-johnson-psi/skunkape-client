"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "../foundation/NavBar";
import Field from "../foundation/Field";
import PasswordField from "../foundation/PasswordField";
import Message from "../foundation/Message";
import { profile, findAllUsers, updateUserAsAdmin, deleteUser, ROLE_LABELS, type User } from "../(account)/client";
import { findAllArticles, updateArticle, deleteArticle, imageUrlError, type Article } from "../articles/client";

export default function AdminPage() {
  const router = useRouter();
  const [me, setMe] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [password, setPassword] = useState("");
  const [credentials, setCredentials] = useState("");
  const [userError, setUserError] = useState("");

  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [title, setTitle] = useState("");
  const [snippet, setSnippet] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [titleError, setTitleError] = useState("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    const load = async () => {
      const user = await profile();
      if (!user) {
        router.push("/login");
        return;
      }
      setMe(user);
      if (user.role !== "Admin") return;
      try {
        setUsers(await findAllUsers());
        setArticles(await findAllArticles());
      } catch {
        setError("Could not load users and articles.");
      }
    };
    load();
  }, [router]);

  const showMessage = (text: string) => {
    setError("");
    setMessage(text);
  };

  const showError = (text: string) => {
    setMessage("");
    setError(text);
  };

  const editUser = (user: User) => {
    setEditingUser(user);
    setPassword("");
    setCredentials(user.credentials ?? "");
    setUserError("");
  };

  const saveUser = async () => {
    if (!editingUser) return;
    const isResearcher = editingUser.role === "Researcher";
    if (isResearcher && !credentials.trim()) {
      setUserError("Enter their credentials.");
      return;
    }
    try {
      const saved = await updateUserAsAdmin(editingUser._id, {
        password: password || undefined,
        credentials: isResearcher ? credentials : undefined,
      });
      setUsers(users.map((u) => (u._id === saved._id ? saved : u)));
      setEditingUser(null);
      showMessage(`Updated ${saved.username}`);
    } catch {
      setUserError("Could not save the user.");
    }
  };

  const removeUser = async (user: User) => {
    try {
      await deleteUser(user._id);
      setUsers(users.filter((u) => u._id !== user._id));
      showMessage(`${user.username} was deleted`);
    } catch {
      showError("Could not delete the user.");
    }
  };

  const editArticle = (article: Article) => {
    setEditingArticle(article);
    setTitle(article.title);
    setSnippet(article.snippet ?? "");
    setImageUrl(article.imageUrl ?? "");
    setTitleError("");
    setImageError("");
  };

  const saveArticle = async () => {
    if (!editingArticle) return;
    const badTitle = title.trim() ? "" : "Enter a title.";
    const badImage = imageUrlError(imageUrl);
    setTitleError(badTitle);
    setImageError(badImage);
    if (badTitle || badImage) return;
    try {
      const saved = await updateArticle(editingArticle._id, { title, snippet, imageUrl });
      setArticles(articles.map((a) => (a._id === saved._id ? saved : a)));
      setEditingArticle(null);
      showMessage(`Saved "${saved.title}".`);
    } catch {
      setTitleError("Could not save the article.");
    }
  };

  const removeArticle = async (article: Article) => {
    try {
      await deleteArticle(article._id);
      setArticles(articles.filter((a) => a._id !== article._id));
      showMessage(`Removed "${article.title}"`);
    } catch {
      showError("Could not delete the article.");
    }
  };

  const buttons = (
    <div className="flex gap-2">
      <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Save</button>
      <button
        type="button"
        onClick={() => {
          setEditingUser(null);
          setEditingArticle(null);
        }}
        className="w-full border rounded px-3 py-2"
      >
        Cancel
      </button>
    </div>
  );

  if (me && me.role !== "Admin") {
    return (
      <div>
        <NavBar />
        <div className="max-w-2xl mx-auto px-6 py-8">
          <h1 className="text-2xl font-bold mb-4">Admin</h1>
          <p>You need to be an admin to see this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Admin</h1>
        <Message text={error} />
        <Message text={message} success />

        <h2 className="text-xl font-bold mb-3">Users</h2>
        {users.length === 0 && <p>No users yet.</p>}
        <ul>
          {users.map((u) => (
            <li key={u._id} className="border-b py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Link href={`/profile/${u._id}`} className="underline font-medium">{u.username}</Link>
                  <p className="text-sm">
                    {ROLE_LABELS[u.role]}
                    {u.role === "Researcher" && u.credentials && ` · ${u.credentials}`}
                  </p>
                </div>
                {editingUser?._id !== u._id && (
                  <div className="flex gap-2">
                    <button type="button" onClick={() => editUser(u)} className="border rounded px-3 py-2">Edit</button>
                    {u._id !== me?._id && (
                      <button type="button" onClick={() => removeUser(u)} className="border border-red-600 text-red-600 rounded px-3 py-2">Delete</button>
                    )}
                  </div>
                )}
              </div>

              {editingUser?._id === u._id && (
                <form onSubmit={(event) => { event.preventDefault(); saveUser(); }} noValidate className="mt-3">
                  {userError && <p className="text-red-600 text-sm mb-2">{userError}</p>}
                  {u.role === "Researcher" && (
                    <Field id="credentials" label="Credentials" value={credentials} placeholder="e.g. PhD, Cryptozoology" onChange={setCredentials} />
                  )}
                  <PasswordField id="password" label="New password" value={password} placeholder="Leave blank to keep their current password" onChange={setPassword} />
                  {buttons}
                </form>
              )}
            </li>
          ))}
        </ul>

        <h2 className="text-xl font-bold mt-10 mb-3">Articles</h2>
        {articles.length === 0 && <p>No articles.</p>}
        <ul>
          {articles.map((a) => (
            <li key={a._id} className="border-b py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Link href={`/details/${a._id}`} className="underline font-medium">{a.title}</Link>
                  {a.author && <p className="text-sm">by {a.author.username}</p>}
                </div>
                {editingArticle?._id !== a._id && (
                  <div className="flex gap-2">
                    <button type="button" onClick={() => editArticle(a)} className="border rounded px-3 py-2">Edit</button>
                    <button type="button" onClick={() => removeArticle(a)} className="border border-red-600 text-red-600 rounded px-3 py-2">Delete</button>
                  </div>
                )}
              </div>

              {editingArticle?._id === a._id && (
                <form onSubmit={(event) => { event.preventDefault(); saveArticle(); }} noValidate className="mt-3">
                  <Field id="title" label="Title" value={title} placeholder="Article title" onChange={setTitle} error={titleError} />
                  <Field id="snippet" label="Summary" value={snippet} placeholder="A short summary of the article" onChange={setSnippet} rows={3} />
                  <Field id="imageUrl" label="Image link (optional)" value={imageUrl} placeholder="https://example.com/skunk-ape.jpg" onChange={setImageUrl} error={imageError} />
                  {buttons}
                </form>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

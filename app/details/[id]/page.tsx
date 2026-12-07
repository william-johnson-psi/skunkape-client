"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "../../foundation/NavBar";
import {
  findArticleById,
  updateArticle,
  imageUrlError,
  findBookmarksByArticle,
  bookmarkArticle,
  findCommentsByArticle,
  createComment,
  type Article,
  type ArticleBookmark,
  type Comment,
} from "../../articles/client";
import { profile, type User } from "../../(account)/client";
import Field from "../../foundation/Field";
import Message from "../../foundation/Message";
import { formatDate } from "../../foundation/formatDate";

export default function DetailsPage() {
  const params = useParams();
  const id = String(params.id);
  const router = useRouter();
  const [article, setArticle] = useState<Article | null>(null);
  const [bookmarks, setBookmarks] = useState<ArticleBookmark[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [snippet, setSnippet] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [titleError, setTitleError] = useState("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    const load = async () => {
      setUser(await profile());
      try {
        setArticle(await findArticleById(id));
        setBookmarks(await findBookmarksByArticle(id));
        setComments(await findCommentsByArticle(id));
      } catch {
        setError("Could not load the article.");
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const isAuthor = !!user && !!article?.author && article.author._id === user._id;
  const isBookmarked = !!user && bookmarks.some((b) => b.user?._id === user._id);

  const bookmark = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setError("");
    try {
      await bookmarkArticle(id);
      setBookmarks(await findBookmarksByArticle(id));
    } catch {
      setError("Could not bookmark the article.");
    }
  };

  const postComment = async () => {
    if (!commentText.trim()) {
      setCommentError("Comment is empty.");
      return;
    }
    try {
      const created = await createComment(id, commentText);
      setComments([...comments, created]);
      setCommentText("");
      setCommentError("");
    } catch {
      setCommentError("Could not post the comment.");
    }
  };

  const startEditing = () => {
    if (!article) return;
    setTitle(article.title);
    setSnippet(article.snippet ?? "");
    setImageUrl(article.imageUrl ?? "");
    setTitleError("");
    setImageError("");
    setError("");
    setEditing(true);
  };

  const save = async () => {
    setError("");
    const badTitle = title.trim() ? "" : "Enter a title.";
    const badImage = imageUrlError(imageUrl);
    setTitleError(badTitle);
    setImageError(badImage);
    if (badTitle || badImage) return;
    try {
      setArticle(await updateArticle(id, { title, snippet, imageUrl }));
      setEditing(false);
    } catch {
      setError("Could not save the article.");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <Link href="/articles" className="underline">← Back to articles</Link>

        <div className="mt-4">
          <Message text={error} />
        </div>
        {!loading && !article && !error && <p className="mt-4">This article doesn&apos;t exist.</p>}

        {article && editing && (
          <form onSubmit={(event) => { event.preventDefault(); save(); }} noValidate className="mt-4">
            <h1 className="text-2xl font-bold mb-6">Edit article</h1>
            <Field id="title" label="Title" value={title} placeholder="e.g. Skunk ape tracks found near Ochopee" onChange={setTitle} error={titleError} />
            <Field id="snippet" label="Summary" value={snippet} placeholder="A short summary of the article" onChange={setSnippet} rows={5} />
            <Field id="imageUrl" label="Image link (optional)" value={imageUrl} placeholder="https://example.com/skunk-ape.jpg" onChange={setImageUrl} error={imageError} />
            <div className="flex gap-2">
              <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Save</button>
              <button type="button" onClick={() => setEditing(false)} className="w-full border rounded px-3 py-2">Cancel</button>
            </div>
          </form>
        )}

        {article && !editing && (
          <div className="mt-4">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl font-bold">{article.title}</h1>
              <div className="flex gap-2">
                {isBookmarked ? (
                  <span className="border rounded px-3 py-2 whitespace-nowrap opacity-60">Bookmarked</span>
                ) : (
                  <button type="button" onClick={bookmark} className="border rounded px-3 py-2 whitespace-nowrap">Bookmark</button>
                )}
                {isAuthor && (
                  <button type="button" onClick={startEditing} className="border rounded px-3 py-2 whitespace-nowrap">Edit</button>
                )}
              </div>
            </div>
            {article.author && (
              <p className="text-sm mt-1">
                by <Link href={`/profile/${article.author._id}`} className="underline">{article.author.username}</Link>
              </p>
            )}
            {article.imageUrl && (
              <img src={article.imageUrl} alt={article.title} className="mt-4 max-w-full rounded" />
            )}
            {article.snippet && <p className="mt-4 whitespace-pre-line">{article.snippet}</p>}

            <h2 className="text-xl font-bold mt-8 mb-3">Bookmarked by</h2>
            {bookmarks.length === 0 ? (
              <p>No bookmarks yet.</p>
            ) : (
              <ul>
                {bookmarks.filter((b) => b.user).map((b) => (
                  <li key={b._id} className="border-b py-2">
                    <Link href={`/profile/${b.user._id}`} className="underline">{b.user.username}</Link>
                  </li>
                ))}
              </ul>
            )}

            <h2 className="text-xl font-bold mt-8 mb-3">Comments</h2>
            {comments.length === 0 ? (
              <p>No comments yet, be the first!</p>
            ) : (
              <ul>
                {comments.map((c) => (
                  <li key={c._id} className="border-b py-2">
                    <p className="text-sm">
                      {c.author ? (
                        <Link href={`/profile/${c.author._id}`} className="underline">{c.author.username}</Link>
                      ) : (
                        "Deleted user"
                      )}
                      {` · ${formatDate(c.date)}`}
                    </p>
                    <p className="whitespace-pre-line">{c.text}</p>
                  </li>
                ))}
              </ul>
            )}

            {user ? (
              <form onSubmit={(event) => { event.preventDefault(); postComment(); }} noValidate className="mt-4">
                <Field id="comment" label="Add a comment" value={commentText} placeholder="Share what you think about this article" onChange={setCommentText} error={commentError} rows={3} />
                <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Post comment</button>
              </form>
            ) : (
              <p className="mt-4">
                <Link href="/login" className="underline">Log in</Link> to comment.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

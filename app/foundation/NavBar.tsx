"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import WebsiteTitle from "./WebsiteTitle";
import { profile, signout, ROLE_LABELS, type User } from "../(account)/client";

export default function NavBar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    profile().then(setUser);
  }, []);

  const handleSignout = async () => {
    await signout();
    setUser(null);
    router.push("/");
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b">
      <div className="flex items-center gap-6">
        <WebsiteTitle />
        <Link href="/">Home</Link>
        <Link href="/search">Search</Link>
        <Link href="/wikisearch">WikiSearch</Link>
        <Link href="/articles">Articles</Link>
        <Link href="/profile">Profile</Link>
        {user?.role === "Admin" && <Link href="/admin">Admin</Link>}
      </div>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link href="/profile" className="text-right">
              <span className="font-medium">{user.username}</span>
              <span className="block text-sm">{ROLE_LABELS[user.role]}</span>
            </Link>
            <button type="button" onClick={handleSignout} className="border rounded px-3 py-2">Signout</button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "../../foundation/NavBar";
import Field from "../../foundation/Field";
import PasswordField from "../../foundation/PasswordField";
import Message from "../../foundation/Message";
import { signin } from "../client";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");

  const submit = async () => {
    setLoginError("");
    const found = {
      username: username.trim() ? "" : "Enter your username.",
      password: password ? "" : "Enter your password.",
    };
    setErrors(found);
    if (found.username || found.password) return;
    try {
      await signin({ username, password });
      router.push("/profile");
    } catch {
      setLoginError("Wrong username or password, try again.");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-md mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Login</h1>
        <Message text={loginError} />
        <form onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate>
          <Field id="username" label="Username" value={username} placeholder="username" onChange={setUsername} error={errors.username} />
          <PasswordField id="password" label="Password" value={password} placeholder="password" onChange={setPassword} error={errors.password} />
          <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Login</button>
        </form>
        <p className="mt-4">
          Don&apos;t have an account? <Link href="/register" className="underline">Signup</Link>
        </p>
      </div>
    </div>
  );
}

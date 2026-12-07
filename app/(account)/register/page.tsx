"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "../../foundation/NavBar";
import Field from "../../foundation/Field";
import PasswordField from "../../foundation/PasswordField";
import Message from "../../foundation/Message";
import { signup, ROLE_LABELS, type Role } from "../client";

const ROLES: Role[] = ["Enthusiast", "Researcher", "Admin"];

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("Enthusiast");
  const [credentials, setCredentials] = useState("");
  const [errors, setErrors] = useState({ username: "", password: "", credentials: "" });
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    const found = {
      username: username.trim() ? "" : "Username can't be blank.",
      password: password ? "" : "You need a password.",
      credentials: role === "Researcher" && !credentials.trim() ? "Enter your credentials." : "",
    };
    setErrors(found);
    if (found.username || found.password || found.credentials) {
      return;
    }
    try {
      await signup({ username, password, role, credentials });
      router.push("/profile");
    } catch {
      setError("Could not sign up. That username may already be taken.");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-md mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Signup</h1>
        <Message text={error} />
        <form onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate>
          <Field id="username" label="Username" value={username} placeholder="Choose a username" onChange={setUsername} error={errors.username} />
          <PasswordField id="password" label="Password" value={password} placeholder="Choose a password" onChange={setPassword} error={errors.password} />

          <fieldset className="mb-4">
            <legend className="font-medium mb-1">Role</legend>
            {ROLES.map((option) => (
              <label key={option} className="flex items-center gap-2 py-1 cursor-pointer">
                <input type="radio" name="role" value={option} checked={role === option} onChange={() => setRole(option)} />
                {ROLE_LABELS[option]}
              </label>
            ))}
          </fieldset>

          {role === "Researcher" && (
            <Field id="credentials" label="Credentials" value={credentials} placeholder="e.g. PhD, Cryptozoology" onChange={setCredentials} error={errors.credentials} />
          )}

          <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Signup</button>
        </form>
        <p className="mt-4">
          Already have an account? <Link href="/login" className="underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

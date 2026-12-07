"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSighting, findRecentSightings, type Sighting } from "./client";
import { profile, type User } from "../(account)/client";
import Field from "../foundation/Field";
import Message from "../foundation/Message";
import { formatDate } from "../foundation/formatDate";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function RecentSightings() {
  const [user, setUser] = useState<User | null>(null);
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(today);
  const [errors, setErrors] = useState({ title: "", date: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setUser(await profile());
      try {
        setSightings(await findRecentSightings());
      } catch {
        setError("Could not load sightings.");
      }
    };
    load();
  }, []);

  const submit = async () => {
    setError("");
    let dateError = "";
    if (!date) dateError = "When did you see it?";
    else if (date > today()) dateError = "That date hasn't happened yet.";
    const found = { title: title.trim() ? "" : "Enter a title.", date: dateError };
    setErrors(found);
    if (found.title || found.date) return;
    try {
      const sighting = await createSighting({ title, description, location, date: `${date}T12:00:00` });
      setSightings([sighting, ...sightings]);
      setTitle("");
      setDescription("");
      setLocation("");
      setDate(today());
    } catch {
      setError("Could not post the sighting.");
    }
  };

  return (
    <div>
      <Message text={error} />

      {user && (
        <form onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate className="mb-8">
          <h2 className="text-xl font-bold mb-3">Post a sighting</h2>
          <Field id="title" label="Title" value={title} placeholder="e.g. Tall figure crossing Loop Road" onChange={setTitle} error={errors.title} />
          <Field id="location" label="Location" value={location} placeholder="e.g. Big Cypress, Florida" onChange={setLocation} />
          <Field id="date" label="Date" type="date" value={date} max={today()} placeholder="Date of the sighting" onChange={setDate} error={errors.date} />
          <Field id="description" label="Description" value={description} placeholder="What did you see, hear or smell?" onChange={setDescription} rows={3} />
          <button type="submit" className="w-full border rounded px-3 py-2 font-medium">Post sighting</button>
        </form>
      )}

      <h2 className="text-xl font-bold mb-3">Recent sightings</h2>
      {sightings.length === 0 ? (
        <p>No sightings yet.</p>
      ) : (
        <ul>
          {sightings.map((s) => (
            <li key={s._id} className="border-b py-2">
              <p className="font-medium">{s.title}</p>
              <p className="text-sm">
                {formatDate(s.date)}
                {s.location && ` · ${s.location}`}
                {s.author && (
                  <>
                    {" - posted by "}
                    <Link href={`/profile/${s.author._id}`} className="underline">{s.author.username}</Link>
                  </>
                )}
              </p>
              {s.description && <p className="text-sm mt-1">{s.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

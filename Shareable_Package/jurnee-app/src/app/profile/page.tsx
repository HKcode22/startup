"use client";

import { useMemo, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";

const categories = ["all", "Resume", "Cover Letter", "Other"] as const;

type Category = (typeof categories)[number];

export default function ProfilePage() {
  const { profile, updateProfile, uploadFile } = useAppState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [pending, setPending] = useState(false);

  const initials = profile.fullName
    .split(" ")
    .map((chunk) => chunk[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const files = useMemo(() => {
    return profile.files.filter((file) => {
      const matchesName = file.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || file.category === category;
      return matchesName && matchesCategory;
    });
  }, [profile.files, search, category]);

  const handleUpload = async (file: File) => {
    setPending(true);
    try {
      await uploadFile(file);
    } catch (error) {
      console.error(error);
      alert("Unable to upload file right now.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-6 md:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--j-gold)] text-2xl font-semibold text-black">
              {initials}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold">{profile.fullName}</h1>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-[var(--text-muted)]">
                <span>{profile.email}</span>
                <span className="text-[var(--text-muted)]">{profile.phone}</span>
              </div>
            </div>
            <button
              type="button"
              className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
              onClick={() => {
                const fullName = prompt("Update full name", profile.fullName);
                const email = prompt("Update email", profile.email);
                const phone = prompt("Update phone", profile.phone);
                updateProfile({ fullName: fullName || profile.fullName, email: email || profile.email, phone: phone || profile.phone });
              }}
            >
              Edit
            </button>
          </div>
        </div>
        <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
            Looking For
          </p>
          <h2 className="mt-2 text-xl font-semibold">{profile.lookingFor}</h2>
          <button
            type="button"
            className="mt-4 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
            onClick={() => {
              const role = prompt("Starred role", profile.lookingFor);
              if (role) updateProfile({ lookingFor: role });
            }}
          >
            Update starred role
          </button>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
              Files
            </p>
            <h2 className="text-2xl font-semibold">Library</h2>
          </div>
          <div className="ml-auto flex flex-wrap gap-3 text-sm">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name"
              className="rounded-full bg-black/10 px-4 py-2 focus:outline-none"
            />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as Category)}
              className="rounded-full bg-black/10 px-4 py-2"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full bg-[var(--j-gold)] px-4 py-2 text-sm font-semibold text-black"
              onClick={() => fileInputRef.current?.click()}
              disabled={pending}
            >
              <Upload className="h-4 w-4" />
              {pending ? "Uploading..." : "Upload file"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) handleUpload(file);
              }}
            />
          </div>
        </div>

        {profile.files.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-soft)] p-8 text-center">
            <p className="mb-4 text-lg font-semibold">
              You haven’t uploaded any files.
            </p>
            <button
              type="button"
              className="rounded-full bg-[var(--j-turquoise-strong)] px-6 py-3 font-semibold text-black"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload file
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex h-48 flex-col justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--workspace-surface)] p-4"
              >
                <div className="flex-1 rounded-xl bg-black/5 p-4 text-sm text-[var(--text-muted)]">
                  {file.tags.join(", ")}
                </div>
                <div>
                  <p className="text-sm font-semibold">{file.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{file.category}</p>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-soft)] text-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              +
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

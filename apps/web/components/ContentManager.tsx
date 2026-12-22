"use client";
import { useEffect, useState } from "react";
import {
  contentKinds,
  contentLabels,
  contentDetailsSchema,
  type ContentEntry,
  type ContentPage,
} from "@pv/shared";
import { AdminNavigation } from "./AdminNavigation";
import { api } from "../lib/payments";
import Link from "next/link";
const emptyDetails = () =>
  contentDetailsSchema.parse({ body: "Draft content" });
export function ContentManager() {
  const [kind, setKind] =
      useState<(typeof contentKinds)[number]>("announcement"),
    [data, setData] = useState<ContentPage | null>(null),
    [page, setPage] = useState(1);
  const [editing, setEditing] = useState<ContentEntry | null>(null),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function load(selected = kind, requestedPage = page) {
    setBusy(true);
    try {
      setData(
        await api<ContentPage>(
          `/api/admin/content?kind=${selected}&page=${requestedPage}`,
        ),
      );
    } catch (e) {
      setData(null);
      setMessage((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void load(kind, page);
  }, [kind, page]);
  const current = editing || {
    id: "",
    kind,
    title: "",
    published: false,
    createdAt: "",
    details: { ...emptyDetails(), body: "" },
  };
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Administration
      </p>
      <h1>Publish website content</h1>
      <AdminNavigation />
      <p>
        Manage approved pages, media and public directories. Save drafts before
        publication. Uncheck Published to remove an entry from the public
        website.
      </p>
      <p role="status">{message}</p>
      {!data && (
        <Link className="underline" href="/admin">
          Sign in to administration
        </Link>
      )}
      <label className="field max-w-xl">
        Content area
        <select
          value={kind}
          disabled={busy}
          onChange={(e) => {
            setKind(e.target.value as typeof kind);
            setPage(1);
            setEditing(null);
            setData(null);
            setMessage("");
          }}
        >
          {contentKinds.map((k) => (
            <option value={k} key={k}>
              {contentLabels[k]}
            </option>
          ))}
        </select>
      </label>
      <div className="grid items-start gap-7 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
          <h3>{contentLabels[kind]}</h3>
          <button
            type="button"
            className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
            disabled={busy}
            onClick={() => {
              setEditing(null);
              setMessage("");
            }}
          >
            New entry
          </button>
          {data?.items.map((entry) => (
            <button
              type="button"
              key={entry.id}
              className="rounded-xl border border-[#273866]/15 p-3 text-left"
              disabled={busy}
              onClick={() => {
                setEditing(entry);
                setMessage("");
              }}
            >
              <strong>{entry.title}</strong>
              <span className="block text-xs">
                {entry.published ? "Published" : "Draft"}
              </span>
            </button>
          ))}
          {data && !data.items.length && <p>No entries yet.</p>}
          {data && (
            <div className="flex flex-wrap gap-3">
              <button
                className="underline"
                disabled={page === 1 || busy}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span>Page {page}</span>
              <button
                className="underline"
                disabled={page * data.pageSize >= data.total || busy}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
        <form
          key={`${current.id}-${kind}`}
          className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setMessage("");
            const f = new FormData(e.currentTarget);
            const details = {
              body: String(f.get("body") || ""),
              summary: String(f.get("summary") || ""),
              imageUrl: String(f.get("imageUrl") || ""),
              linkUrl: String(f.get("linkUrl") || ""),
              date: String(f.get("date") || ""),
              country: String(f.get("country") || ""),
              state: String(f.get("state") || ""),
              district: String(f.get("district") || ""),
              role: String(f.get("role") || ""),
              memberReference: String(f.get("memberReference") || ""),
              tag: String(f.get("tag") || ""),
              publicationConsent: f.has("publicationConsent"),
            };
            try {
              const response = await fetch(
                `/api/admin/content${current.id ? `/${current.id}` : ""}`,
                {
                  method: current.id ? "PATCH" : "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    kind,
                    title: f.get("title"),
                    published: f.has("published"),
                    details,
                  }),
                },
              );
              if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(
                  error.error || "Unable to save. Sign in or check the entry.",
                );
              }
              const saved: ContentEntry = await response.json();
              setEditing(saved);
              await load(kind, page);
              setMessage(
                saved.published
                  ? "Published. This entry is now visible on its website page."
                  : "Draft saved. It is not visible publicly.",
              );
            } catch (error) {
              setMessage((error as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <h3>{current.id ? "Edit entry" : "Create entry"}</h3>
          <label className="field">
            Title / public name
            <input
              name="title"
              defaultValue={current.title}
              minLength={2}
              maxLength={180}
              required
            />
          </label>
          <label className="field">
            Short summary
            <input
              name="summary"
              defaultValue={current.details.summary}
              maxLength={300}
            />
          </label>
          <label className="field">
            Approved content
            <textarea
              name="body"
              defaultValue={current.details.body}
              required
              maxLength={6000}
              rows={7}
            />
          </label>
          <div className="grid gap-x-4 sm:grid-cols-2">
            {(
              [
                ["role", "Role / designation"],
                ["country", "Country"],
                ["state", "State / region"],
                ["district", "District / city"],
                ["memberReference", "Public member reference"],
                ["tag", "Policy / topic tag"],
              ] as const
            ).map(([key, label]) => (
              <label className="field" key={key}>
                {label}
                <input
                  name={key}
                  defaultValue={current.details[key]}
                  maxLength={key === "country" ? 80 : key === "tag" ? 60 : 100}
                />
              </label>
            ))}
          </div>
          <p className="text-xs">
            Policy tags: membership, governance, suspension, leadership-duties,
            terms or privacy. Use members for member announcements, and
            transparency or impact for the corresponding publications. Use only
            approved public contact details in the content above.
          </p>
          <label className="field">
            Event / publication date
            <input
              type="date"
              name="date"
              defaultValue={current.details.date}
            />
          </label>
          <label className="field">
            Image URL (HTTPS or /images/...)
            <input
              name="imageUrl"
              defaultValue={current.details.imageUrl}
              maxLength={1500}
            />
          </label>
          <label className="field">
            Resource / download URL (HTTPS or /downloads/...)
            <input
              name="linkUrl"
              defaultValue={current.details.linkUrl}
              maxLength={1500}
            />
          </label>
          <label className="my-4 flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="publicationConsent"
              defaultChecked={current.details.publicationConsent}
            />
            <span>
              I confirm permission to publish the people, image and personal
              details in this entry.
            </span>
          </label>
          <label className="my-4 flex items-start gap-3">
            <input
              type="checkbox"
              name="published"
              defaultChecked={current.published}
            />
            <span>Published on the website</span>
          </label>
          <button
            className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
            disabled={busy}
          >
            {busy ? "Saving..." : "Save entry"}
          </button>
        </form>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useState } from "react";
import { type ContentPage, type contentKinds } from "@pv/shared";
type Kind = (typeof contentKinds)[number];
export function PublishedContent({
  kind,
  empty,
  directory = false,
  tag,
}: {
  kind: Kind;
  empty: string;
  directory?: boolean;
  tag?: string;
}) {
  const [data, setData] = useState<ContentPage | null>(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
      search: "",
      country: "",
      state: "",
    }),
    [page, setPage] = useState(1);
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      const query = new URLSearchParams({
        kind,
        page: String(page),
        ...filters,
        ...(tag ? { tag } : {}),
      });
      try {
        const response = await fetch(`/api/content?${query}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok)
          throw new Error(
            "Published information could not be loaded. Please try again later or contact us.",
          );
        const result: ContentPage = await response.json();
        if (!controller.signal.aborted) setData(result);
      } catch (e) {
        if (!controller.signal.aborted) {
          setData(null);
          setError((e as Error).message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [kind, page, filters, tag]);
  return (
    <div className="grid gap-5">
      <form
        className={`grid gap-4 ${directory ? "sm:grid-cols-3" : ""}`}
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="field !m-0">
          {directory
            ? "Find by name, role, reference or place"
            : "Search published information"}
          <input
            type="search"
            value={filters.search}
            maxLength={100}
            onChange={(e) => {
              setPage(1);
              setFilters({ ...filters, search: e.target.value });
            }}
          />
        </label>
        {directory && (
          <>
            <label className="field !m-0">
              Country
              <input
                value={filters.country}
                placeholder="e.g. India"
                maxLength={80}
                onChange={(e) => {
                  setPage(1);
                  setFilters({ ...filters, country: e.target.value });
                }}
              />
            </label>
            <label className="field !m-0">
              State / region
              <input
                value={filters.state}
                placeholder="e.g. Telangana"
                maxLength={100}
                onChange={(e) => {
                  setPage(1);
                  setFilters({ ...filters, state: e.target.value });
                }}
              />
            </label>
          </>
        )}
      </form>
      {loading ? (
        <p role="status">Loading published information...</p>
      ) : error ? (
        <p
          role="status"
          className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
        >
          {error}
        </p>
      ) : !data?.items.length ? (
        <p className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
          {filters.search || filters.country || filters.state
            ? "No published entries match your search."
            : empty}
        </p>
      ) : (
        <>
          <p className="text-sm text-[#616b80]">
            {data.total} published {data.total === 1 ? "entry" : "entries"}
          </p>
          <div className="grid items-start gap-5 md:grid-cols-2">
            {data.items.map((entry) => (
              <article
                className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
                key={entry.id}
              >
                {entry.details.imageUrl && (
                  <img
                    src={entry.details.imageUrl}
                    alt={entry.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[3/2] w-full rounded-xl object-cover"
                  />
                )}
                {entry.details.role && (
                  <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
                    {entry.details.role}
                  </p>
                )}
                <h3>{entry.title}</h3>
                {entry.details.date && (
                  <p className="text-sm">
                    <time dateTime={entry.details.date}>
                      {entry.details.date}
                    </time>
                  </p>
                )}
                {(entry.details.country ||
                  entry.details.state ||
                  entry.details.district) && (
                  <p className="text-sm">
                    {[
                      entry.details.district,
                      entry.details.state,
                      entry.details.country,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                )}
                {entry.details.memberReference && (
                  <p className="break-all font-mono text-xs">
                    Reference: {entry.details.memberReference}
                  </p>
                )}
                {entry.details.summary && (
                  <p className="font-semibold">{entry.details.summary}</p>
                )}
                <p className="whitespace-pre-line break-words">
                  {entry.details.body}
                </p>
                {entry.details.linkUrl && (
                  <a
                    className="font-semibold underline"
                    href={entry.details.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {["publication", "book", "archive"].includes(kind)
                      ? "Open resource / download"
                      : "More information"}
                  </a>
                )}
              </article>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button
              className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <span>
              Page {page} of{" "}
              {Math.max(1, Math.ceil(data.total / data.pageSize))}
            </span>
            <button
              className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
              disabled={page * data.pageSize >= data.total}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

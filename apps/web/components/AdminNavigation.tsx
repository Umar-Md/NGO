import Link from "next/link";
export function AdminNavigation() {
  return (
    <nav className="flex flex-wrap gap-3" aria-label="Administration">
      <Link
        className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
        href="/admin/content"
      >
        Website publishing
      </Link>
      <Link
        className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
        href="/admin"
      >
        Requests / Sign in
      </Link>
      <Link
        className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
        href="/admin/members"
      >
        Members
      </Link>
      <Link
        className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
        href="/admin/membership-contributions"
      >
        Membership contributions
      </Link>
      <Link
        className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
        href="/admin/member-donations"
      >
        Member donations
      </Link>
      <Link
        className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
        href="/admin/guest-donors"
      >
        Guest donors
      </Link>
    </nav>
  );
}

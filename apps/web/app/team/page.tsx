export const metadata = { title: "Leadership and governance" };
import { leadershipGroups } from "../../content/organization";
import { PublishedContent } from "../../components/PublishedContent";
import Link from "next/link";
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <h1>Leadership and governance</h1>
      <p>
        The organisational framework covers strategic leadership, expert
        guidance and territorial coordination. Named appointments and delegated
        responsibilities are published when approved.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {leadershipGroups.map((group) => (
          <section
            className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
            key={group.title}
          >
            <h3>{group.title}</h3>
            <ul className="mt-4 grid gap-2">
              {group.roles.map((role) => (
                <li className="border-t border-[#273866]/10 pt-2" key={role}>
                  {role}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h2>Published leadership & advisory profiles</h2>
      <PublishedContent
        kind="leadership"
        directory
        empty="Leadership and advisory profiles will appear here after their details and publication permissions are approved."
      />
      <h2>Governance and operational structure</h2>
      <p>
        Guidance requests follow a documented receive, register, review,
        counsel, refer, follow-up and close process. Administrative roles do not
        create statutory enforcement powers.
      </p>
      <PublishedContent
        kind="policy"
        tag="governance"
        empty="Approved governance documents have not yet been published."
      />
      <h2>Powers, duties and delegation</h2>
      <PublishedContent
        kind="policy"
        tag="leadership-duties"
        empty="Approved role descriptions and delegated duties will be published here. The website does not assign powers to any office holder."
      />
      <h2>Suspension and termination policy</h2>
      <PublishedContent
        kind="policy"
        tag="suspension"
        empty="The organisation's approved suspension and termination policy has not yet been published. Contact PV-HRO for policy enquiries."
      />
      <div className="flex flex-wrap gap-3">
        <Link
          className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          href="/members"
        >
          Find a representative
        </Link>
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/membership/policy"
        >
          Membership authentication
        </Link>
      </div>
    </article>
  );
}

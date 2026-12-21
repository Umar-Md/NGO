import { AdminRecords } from "../../../components/AdminRecords";
export default function Page() {
  return (
    <AdminRecords
      title="Member donations"
      endpoint="/api/admin/contributions/members"
    />
  );
}

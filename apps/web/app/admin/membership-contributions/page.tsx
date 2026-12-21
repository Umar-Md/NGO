import { AdminRecords } from "../../../components/AdminRecords";
export default function Page() {
  return (
    <AdminRecords
      title="Membership contributions"
      endpoint="/api/admin/contributions/membership"
    />
  );
}

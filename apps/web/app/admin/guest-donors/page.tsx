import { AdminRecords } from "../../../components/AdminRecords";
export default function Page() {
  return (
    <AdminRecords
      title="Guest donors"
      endpoint="/api/admin/contributions/guests"
    />
  );
}

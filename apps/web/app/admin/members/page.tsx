import { AdminRecords } from "../../../components/AdminRecords";
export default function Page() {
  return <AdminRecords title="Members" endpoint="/api/admin/members" members />;
}

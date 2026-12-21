export type ReceiptData = {
  id: string;
  amount: number;
  kind: string;
  paidAt: string;
  paymentId: string;
  testMode?: boolean;
  details: {
    fullName: string;
    email: string;
    phone: string;
    occupation: string;
    message?: string;
  };
};
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c]!,
  );
export const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount / 100);
export const date = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
export function wrapLine(value: string, length = 53): string[] {
  return Array.from({ length: Math.ceil(value.length / length) }, (_, i) =>
    value.slice(i * length, (i + 1) * length),
  );
}
export function downloadSvg(
  filename: string,
  title: string,
  lines: string[],
  certificate = false,
) {
  const width = certificate ? 1000 : 600,
    height = 260 + lines.length * 48;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#fffefa"/><rect x="16" y="16" width="${width - 32}" height="${height - 32}" fill="none" stroke="#c9a227" stroke-width="3"/><text x="40" y="68" fill="#14562b" font-family="Georgia,serif" font-size="24">PEOPLE'S VOICE HRO</text><text x="40" y="112" fill="#14562b" font-family="Georgia,serif" font-size="26">${escape(title)}</text><path d="M40 142 H${width - 40}" stroke="#c9a227" stroke-dasharray="5 5"/>${lines.map((line, i) => `<text x="40" y="${190 + i * 48}" fill="#183629" font-family="monospace" font-size="${certificate ? 19 : 15}">${escape(line)}</text>`).join("")}<text x="40" y="${height - 35}" fill="#647168" font-family="monospace" font-size="12">Awareness. Dignity. Empowerment.</text></svg>`;
  const url = URL.createObjectURL(
    new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename + ".svg";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function downloadReceipt(r: ReceiptData) {
  downloadSvg(
    `PV-receipt-${r.id}`,
    r.testMode ? "TEST PAYMENT RECEIPT" : "CONTRIBUTION RECEIPT",
    [
      `Receipt: ${r.id}`,
      `Date: ${date(r.paidAt)}`,
      ...wrapLine(`Received from: ${r.details.fullName}`),
      ...wrapLine(`Email: ${r.details.email}`),
      `Purpose: ${r.kind === "MEMBERSHIP" ? "Membership contribution" : "Voluntary donation"}`,
      `Amount received: INR ${(r.amount / 100).toLocaleString("en-IN")}`,
      ...wrapLine(`Payment: ${r.paymentId}`),
      "Status: Captured / paid",
      "Thank you for standing with our communities.",
      "Payment acknowledgement; no tax exemption claimed.",
    ],
  );
}

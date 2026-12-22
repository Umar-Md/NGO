"use client";
import {
  date,
  money,
  downloadReceipt,
  type ReceiptData,
} from "../lib/documents";
export function Receipt({ receipt: r }: { receipt: ReceiptData }) {
  return (
    <section
      className="receipt-section grid gap-5"
      aria-label="Your contribution receipt"
    >
      <div className="printer" aria-hidden="true">
        <span>PV-HRO / RECEIPT STATION</span>
        <div className="printer-slot" />
        <span className="printer-light" />
      </div>
      <div className="receipt-feed">
        <article className="thermal-receipt print-document">
          <p className="text-center text-2xl font-bold">PV-HRO</p>
          <p className="text-center text-xs">
            PEOPLE&apos;S VOICE
            <br />
            HUMAN RIGHTS ORGANIZATION
          </p>
          <div className="receipt-rule" />
          <p className="text-center font-bold">
            {r.testMode ? "TEST PAYMENT RECEIPT" : "CONTRIBUTION RECEIPT"}
          </p>
          <dl className="grid gap-3 text-sm">
            <div>
              <dt>Receipt no.</dt>
              <dd className="break-all">{r.id}</dd>
            </div>
            <div>
              <dt>Issued</dt>
              <dd>{date(r.paidAt)}</dd>
            </div>
            <div>
              <dt>Received from</dt>
              <dd className="break-words">{r.details.fullName}</dd>
            </div>
            <div>
              <dt>Purpose</dt>
              <dd>
                {r.kind === "MEMBERSHIP"
                  ? "Membership contribution"
                  : "Voluntary donation"}
              </dd>
            </div>
          </dl>
          <div className="receipt-rule" />
          <p className="flex justify-between gap-3 font-bold">
            TOTAL RECEIVED <span>{money(r.amount)}</span>
          </p>
          <p className="text-xs">PAID / RAZORPAY</p>
          <p className="break-all text-xs">{r.paymentId}</p>
          <div className="receipt-rule" />
          <p className="text-center text-sm">
            Thank you for making a difference.
            <br />
            Every contribution carries a voice.
          </p>
          <div className="receipt-barcode" aria-hidden="true" />
          <p className="text-center text-[10px]">
            Payment acknowledgement.
            <br />
            No tax exemption is claimed by this receipt.
          </p>
        </article>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          onClick={() => downloadReceipt(r)}
        >
          Download receipt
        </button>
        <button
          type="button"
          className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          onClick={() => window.print()}
        >
          Print / Save as PDF
        </button>
      </div>
    </section>
  );
}

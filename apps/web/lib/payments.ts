export type CheckoutOrder = {
  id: string;
  accessToken: string;
  orderId: string;
  amount: number;
  key: string;
};
type Result = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};
type Options = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (result: Result) => void;
  modal: { ondismiss: () => void };
};
declare global {
  interface Window {
    Razorpay?: new (options: Options) => {
      open(): void;
      on(event: string, handler: () => void): void;
    };
  }
}
let loading: Promise<void> | undefined;
async function loadCheckout() {
  if (window.Razorpay) return;
  if (!loading)
    loading = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        loading = undefined;
        reject(new Error("Unable to load secure checkout. Please try again."));
      };
      document.head.appendChild(script);
    });
  await loading;
}
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function api<T>(path: string, data?: unknown): Promise<T> {
  const response = await fetch(
    path,
    data === undefined
      ? { cache: "no-store" }
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
  );
  if (!response.ok) {
    const message = await response.json().catch(() => ({}));
    throw new ApiError(
      message.error ||
        (response.status === 401
          ? "Please sign in to continue."
          : response.status === 429
            ? "Too many attempts. Please wait before trying again."
            : "Unable to complete your request. Please try again."),
      response.status,
    );
  }
  return response.status === 204 ? (undefined as T) : response.json();
}
export async function checkout(
  order: CheckoutOrder,
  details: { fullName: string; email: string; phone: string },
) {
  await loadCheckout();
  if (!window.Razorpay) throw new Error("Secure checkout is unavailable.");
  return new Promise<void>((resolve, reject) => {
    const modal = new window.Razorpay!({
      key: order.key,
      amount: order.amount,
      currency: "INR",
      name: "People's Voice HRO",
      order_id: order.orderId,
      prefill: {
        name: details.fullName,
        email: details.email,
        contact: details.phone,
      },
      theme: { color: "#14562b" },
      handler: async (result) => {
        try {
          const verified = await api<{ status: string }>(
            "/api/contributions/verify",
            { id: order.id, accessToken: order.accessToken, ...result },
          );
          if (verified.status !== "PAID")
            throw new Error(
              "Payment is awaiting capture. Check payment status shortly; please do not pay again.",
            );
          resolve();
        } catch (error) {
          reject(error);
        }
      },
      modal: {
        ondismiss: () =>
          reject(
            new Error(
              "Checkout closed. If you were charged, check payment status before trying again.",
            ),
          ),
      },
    });
    modal.on("payment.failed", () =>
      reject(
        new Error("Payment could not be completed. You can retry checkout."),
      ),
    );
    modal.open();
  });
}

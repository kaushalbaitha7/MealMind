
import { useEffect, useState } from "react";
import {
  Clock,
  ShieldCheck,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../services/api";

const PAYMENT_DURATION = 7 * 60;
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

interface CartItem {
  price: number;
  quantity: number;
  [key: string]: unknown;
}

interface PaymentResponse {
  message: string;
  orderId: string;
  status: string;
}

const PaymentPage = () => {
  const navigate = useNavigate();

  const [seconds, setSeconds] = useState(PAYMENT_DURATION);
  const [transactionId, setTransactionId] = useState("");
  const [proof, setProof] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (submitted || seconds <= 0) return;

    const timer = window.setInterval(() => {
      setSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [submitted, seconds]);

  const formatTime = (value: number) => {
    const minutes = Math.floor(value / 60);
    const remaining = value % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  };

  const cart: CartItem[] = (() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("mealmind_cart") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  })();

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const handleProofChange = (file: File | null) => {
    setError("");

    if (!file) {
      setProof(null);
      return;
    }

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a PNG, JPG or WEBP image.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Screenshot must be 2 MB or smaller.");
      return;
    }

    setProof(file);
  };

  const readProof = async (): Promise<string | null> => {
    if (!proof) return null;

    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const result = reader.result;

        if (typeof result !== "string") {
          reject(new Error("Unable to read screenshot."));
          return;
        }

        resolve(result.split(",")[1] || null);
      };

      reader.onerror = () => reject(
        new Error("Unable to read screenshot.")
      );

      reader.readAsDataURL(proof);
    });
  };

  const submitPayment = async () => {
    setError("");

    if (seconds <= 0) {
      setError("Payment window expired. Please contact the admin.");
      return;
    }

    if (total <= 0 || cart.length === 0) {
      setError("Your cart is empty. Please add a meal first.");
      navigate("/menu");
      return;
    }

    if (!transactionId.trim()) {
      setError("Please enter your UPI transaction reference.");
      return;
    }

    if (transactionId.trim().length > 100) {
      setError("Transaction reference is too long.");
      return;
    }

    try {
      setSubmitting(true);

      const screenshotData = await readProof();

      const result = await apiRequest<PaymentResponse>(
        "/api/payments/submit",
        {
          method: "POST",
          body: JSON.stringify({
            amount: total,
            transactionId: transactionId.trim(),
            items: cart,
            screenshotData,
            screenshotType: proof?.type || null,
          }),
        }
      );

      setOrderId(result.orderId);
      localStorage.removeItem("mealmind_cart");
      setSubmitted(true);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Payment submission failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-2xl">

        <p className="text-sm font-bold tracking-widest text-[#91A47F]">
          SECURE CHECKOUT
        </p>

        <h1 className="mt-3 text-4xl font-black text-[#34483B]">
          Complete payment
        </h1>

        {submitted ? (
          <div className="mt-10 rounded-3xl bg-white p-9 text-center shadow-sm">

            <CheckCircle
              size={55}
              className="mx-auto text-[#60765B]"
            />

            <h2 className="mt-5 text-2xl font-black text-[#34483B]">
              Payment submitted!
            </h2>

            <p className="mt-3 text-[#819080]">
              Your payment details have been saved. The admin
              must verify receipt of funds before confirming payment.
            </p>

            <div className="mt-5 rounded-xl bg-[#E6EBDD] p-4">
              <p className="text-xs font-bold text-[#718071]">
                YOUR ORDER ID
              </p>
              <p className="mt-1 break-all font-black text-[#34483B]">
                {orderId}
              </p>
            </div>

            <p className="mt-4 text-sm font-bold text-[#60765B]">
              Status: Pending verification
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-7 rounded-full bg-[#34483B] px-7 py-4 font-bold text-white"
            >
              Return home
            </button>
          </div>
        ) : (
          <div className="mt-9 rounded-3xl bg-white p-7 shadow-sm md:p-9">

            {/* Total */}
            <div className="rounded-2xl bg-[#E6EBDD] p-5 text-center">
              <p className="text-sm font-bold text-[#718071]">
                TOTAL TO PAY
              </p>

              <p className="mt-2 text-4xl font-black text-[#34483B]">
                ₹{total.toFixed(2)}
              </p>
            </div>

            {/* QR Code */}
            <div className="mt-7 text-center">
              <h2 className="text-xl font-black text-[#34483B]">
                Scan and pay using UPI
              </h2>

              <div className="mx-auto mt-5 flex h-64 w-64 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#A8B89A] bg-[#F7F5ED] p-3">
                <img
                  src="/payment-qr.png"
                  alt="Official MealMind UPI payment QR code"
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mt-4 text-sm text-[#819080]">
                Scan the official MealMind QR code and pay the exact amount.
              </p>
            </div>

            {/* Timer */}
            <div className="mt-8 rounded-2xl bg-[#F2D9C8] p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-bold text-[#34483B]">
                  <Clock size={19} />
                  Payment time
                </span>

                <span className="text-2xl font-black text-[#34483B]">
                  {formatTime(seconds)}
                </span>
              </div>

              {seconds === 0 && (
                <p className="mt-2 text-sm font-bold text-red-700">
                  Payment window expired. Contact the admin for assistance.
                </p>
              )}
            </div>

            {/* Transaction ID */}
            <div className="mt-7">
              <label className="text-sm font-bold text-[#34483B]">
                UPI transaction ID / UTR
              </label>

              <input
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="Enter your transaction reference"
                maxLength={100}
                className="mt-3 w-full rounded-xl bg-[#F2F3EC] p-4 outline-none focus:ring-2 focus:ring-[#A8B89A]"
              />
            </div>

            {/* Screenshot */}
            <div className="mt-5">
              <label className="text-sm font-bold text-[#34483B]">
                Payment screenshot (optional)
              </label>

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) =>
                  handleProofChange(e.target.files?.[0] || null)
                }
                className="mt-3 w-full rounded-xl bg-[#F2F3EC] p-4 text-sm"
              />

              {proof && (
                <p className="mt-2 text-xs text-[#60765B]">
                  Selected: {proof.name}
                </p>
              )}

              <p className="mt-1 text-xs text-[#819080]">
                PNG, JPG or WEBP. Maximum 2 MB.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              disabled={seconds === 0 || submitting}
              onClick={submitPayment}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#34483B] py-4 font-bold text-white transition hover:bg-[#506A55] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <ShieldCheck size={19} />
                  Submit for verification
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-[#819080]">
              Never share your UPI PIN or banking password.
              Payment is confirmed only after the admin verifies receipt of funds.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
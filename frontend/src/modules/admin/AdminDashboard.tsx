
import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  ShieldCheck,
  Image as ImageIcon,
  Loader2,
  Eye,
} from "lucide-react";
import { apiRequest } from "../../services/api";

interface Payment {
  _id?: { $oid?: string } | string;
  orderId: string;
  userId?: { $oid?: string } | string;
  amount: number;
  transactionId: string;
  status: string;
  submittedAt: string;
  verifiedAt?: string;
  adminNote?: string;
  items?: unknown[];
  screenshotData?: string;
  screenshotType?: string;
}

type Filter = "ALL" | "PENDING_VERIFICATION" | "APPROVED" | "REJECTED";

const getId = (payment: Payment) => {
  if (typeof payment._id === "string") return payment._id;
  return payment._id?.$oid || "";
};

const AdminDashboard = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("PENDING_VERIFICATION");
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [adminNote, setAdminNote] = useState("");

  const loadPayments = useCallback(async () => {
    try {
      setError("");

      const response = await apiRequest<{ payments: Payment[] }>(
        "/api/admin/payments"
      );

      setPayments(response.payments || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load payments."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPayments();
  }, [loadPayments]);

  const pending = payments.filter(
    (p) => p.status === "PENDING_VERIFICATION"
  ).length;

  const approved = payments.filter(
    (p) => p.status === "APPROVED"
  ).length;

  const rejected = payments.filter(
    (p) => p.status === "REJECTED"
  ).length;

  const filteredPayments = payments.filter((payment) => {
    return filter === "ALL" || payment.status === filter;
  });

  const updatePayment = async (
    payment: Payment,
    action: "verify" | "reject"
  ) => {
    const id = getId(payment);

    if (!id) {
      setError("Payment ID is missing.");
      return;
    }

    const confirmation = window.confirm(
      action === "verify"
        ? `Approve payment ${payment.orderId}? Verify the funds in your UPI account first.`
        : `Reject payment ${payment.orderId}?`
    );

    if (!confirmation) return;

    try {
      setActionId(id);
      setError("");

      await apiRequest(
        `/api/admin/payments/${action}`,
        {
          method: "POST",
          body: JSON.stringify({
            paymentId: id,
            note: adminNote.trim(),
          }),
        }
      );

      setSelectedPayment(null);
      setAdminNote("");

      await loadPayments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update payment."
      );
    } finally {
      setActionId("");
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "—";

    const parsed = new Date(date);

    return Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleString();
  };

  const statusStyle = (status: string) => {
    if (status === "APPROVED") {
      return "bg-green-100 text-green-800";
    }

    if (status === "REJECTED") {
      return "bg-red-100 text-red-800";
    }

    return "bg-orange-100 text-orange-800";
  };

  return (
    <div className="min-h-screen bg-[#F7F5ED]">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-[#91A47F]">
            MEALMIND ADMINISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-black text-[#34483B]">
            Payment Verification
          </h1>

          <p className="mt-2 text-sm text-[#819080]">
            Review customer payment submissions and verify transactions.
          </p>
        </div>

        <button
          onClick={() => {
            setLoading(true);
            loadPayments();
          }}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-[#34483B] px-5 py-3 text-sm font-bold text-white hover:bg-[#506A55] disabled:opacity-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-[#34483B]/10 bg-white p-5">
          <Clock className="text-orange-500" size={25} />
          <p className="mt-4 text-sm text-[#819080]">
            Pending Payments
          </p>
          <h2 className="mt-1 text-3xl font-black text-[#34483B]">
            {pending}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#34483B]/10 bg-white p-5">
          <CheckCircle className="text-green-600" size={25} />
          <p className="mt-4 text-sm text-[#819080]">
            Approved Payments
          </p>
          <h2 className="mt-1 text-3xl font-black text-[#34483B]">
            {approved}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#34483B]/10 bg-white p-5">
          <XCircle className="text-red-500" size={25} />
          <p className="mt-4 text-sm text-[#819080]">
            Rejected Payments
          </p>
          <h2 className="mt-1 text-3xl font-black text-[#34483B]">
            {rejected}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#34483B]/10 bg-white p-5">
          <ShieldCheck className="text-[#60765B]" size={25} />
          <p className="mt-4 text-sm text-[#819080]">
            Total Submissions
          </p>
          <h2 className="mt-1 text-3xl font-black text-[#34483B]">
            {payments.length}
          </h2>
        </div>

      </div>

      {/* Payments */}
      <div className="mt-9 rounded-2xl border border-[#34483B]/10 bg-white p-5 md:p-7">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-[#34483B]">
              Payment Records
            </h2>
            <p className="mt-1 text-sm text-[#819080]">
              All customer payment submissions from MongoDB.
            </p>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            className="rounded-xl border border-[#34483B]/10 bg-[#F7F5ED] px-4 py-3 text-sm font-semibold text-[#34483B] outline-none"
          >
            <option value="PENDING_VERIFICATION">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="ALL">All Payments</option>
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[#60765B]" size={32} />
          </div>
        ) : filteredPayments.length === 0 ? (
          <div className="py-16 text-center">
            <ImageIcon className="mx-auto text-[#A8B89A]" size={40} />
            <p className="mt-4 font-bold text-[#34483B]">
              No payment records found
            </p>
            <p className="mt-2 text-sm text-[#819080]">
              Customer submissions will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredPayments.map((payment) => {
              const id = getId(payment);

              return (
                <div
                  key={id || payment.orderId}
                  className="rounded-2xl border border-[#34483B]/10 bg-[#FDFCF8] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">

                    <div>
                      <p className="text-xs font-bold uppercase text-[#91A47F]">
                        ORDER ID
                      </p>

                      <p className="mt-1 break-all font-black text-[#34483B]">
                        {payment.orderId}
                      </p>

                      <p className="mt-3 text-sm text-[#819080]">
                        UTR: <span className="font-bold text-[#34483B]">
                          {payment.transactionId}
                        </span>
                      </p>

                      <p className="mt-1 text-sm text-[#819080]">
                        Submitted: {formatDate(payment.submittedAt)}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-black text-[#34483B]">
                        ₹{Number(payment.amount).toFixed(2)}
                      </p>

                      <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${statusStyle(payment.status)}`}>
                        {payment.status.replaceAll("_", " ")}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">

                    <button
                      onClick={() => setSelectedPayment(payment)}
                      className="flex items-center gap-2 rounded-xl border border-[#34483B]/15 px-4 py-2.5 text-sm font-bold text-[#34483B] hover:bg-[#E6EBDD]"
                    >
                      <Eye size={16} />
                      View Details
                    </button>

                    {payment.status === "PENDING_VERIFICATION" && (
                      <>
                        <button
                          onClick={() => updatePayment(payment, "verify")}
                          disabled={actionId === id}
                          className="flex items-center gap-2 rounded-xl bg-[#34483B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#506A55] disabled:opacity-50"
                        >
                          {actionId === id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <CheckCircle size={16} />
                          )}
                          Approve
                        </button>

                        <button
                          onClick={() => updatePayment(payment, "reject")}
                          disabled={actionId === id}
                          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl md:p-8">

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#91A47F]">
                  PAYMENT DETAILS
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#34483B]">
                  {selectedPayment.orderId}
                </h2>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-full bg-[#F2F3EC] px-3 py-2 text-sm font-bold text-[#34483B]"
              >
                Close
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F7F5ED] p-4">
                <p className="text-xs text-[#819080]">Amount</p>
                <p className="mt-1 text-xl font-black text-[#34483B]">
                  ₹{Number(selectedPayment.amount).toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F5ED] p-4">
                <p className="text-xs text-[#819080]">Status</p>
                <p className="mt-1 text-sm font-black text-[#34483B]">
                  {selectedPayment.status.replaceAll("_", " ")}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <p className="break-all text-[#819080]">
                Transaction ID: <strong className="text-[#34483B]">
                  {selectedPayment.transactionId}
                </strong>
              </p>

              <p className="text-[#819080]">
                Submitted: <strong className="text-[#34483B]">
                  {formatDate(selectedPayment.submittedAt)}
                </strong>
              </p>

              <p className="text-[#819080]">
                Verified: <strong className="text-[#34483B]">
                  {formatDate(selectedPayment.verifiedAt)}
                </strong>
              </p>

              {selectedPayment.adminNote && (
                <p className="text-[#819080]">
                  Admin note: <strong className="text-[#34483B]">
                    {selectedPayment.adminNote}
                  </strong>
                </p>
              )}
            </div>

            {/* Screenshot */}
            <div className="mt-6">
              <h3 className="mb-3 font-bold text-[#34483B]">
                Payment Screenshot
              </h3>

              {selectedPayment.screenshotData && selectedPayment.screenshotType ? (
                <img
                  src={`data:${selectedPayment.screenshotType};base64,${selectedPayment.screenshotData}`}
                  alt="Customer payment proof"
                  className="max-h-80 w-full rounded-xl border border-[#34483B]/10 bg-[#F7F5ED] object-contain"
                />
              ) : (
                <div className="rounded-xl bg-[#F7F5ED] p-8 text-center text-sm text-[#819080]">
                  No screenshot uploaded.
                </div>
              )}
            </div>

            {/* Order Items */}
            {selectedPayment.items && selectedPayment.items.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-2 font-bold text-[#34483B]">
                  Order Items
                </h3>

                <pre className="max-h-40 overflow-auto rounded-xl bg-[#F7F5ED] p-3 text-xs text-[#34483B]">
                  {JSON.stringify(selectedPayment.items, null, 2)}
                </pre>
              </div>
            )}

            {/* Admin Note */}
            {selectedPayment.status === "PENDING_VERIFICATION" && (
              <>
                <div className="mt-6">
                  <label className="text-sm font-bold text-[#34483B]">
                    Admin note (optional)
                  </label>

                  <textarea
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    placeholder="Enter verification note..."
                    maxLength={500}
                    className="mt-2 w-full rounded-xl bg-[#F2F3EC] p-4 text-sm outline-none focus:ring-2 focus:ring-[#A8B89A]"
                    rows={3}
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => updatePayment(selectedPayment, "verify")}
                    disabled={actionId === getId(selectedPayment)}
                    className="flex-1 rounded-xl bg-[#34483B] py-3 font-bold text-white disabled:opacity-50"
                  >
                    Approve Payment
                  </button>

                  <button
                    onClick={() => updatePayment(selectedPayment, "reject")}
                    disabled={actionId === getId(selectedPayment)}
                    className="flex-1 rounded-xl bg-red-50 py-3 font-bold text-red-700 disabled:opacity-50"
                  >
                    Reject Payment
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
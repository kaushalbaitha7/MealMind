
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Utensils,
} from "lucide-react";

import { apiRequest } from "../../services/api";

interface OrderItem {
  name?: string;
  quantity?: number;
  price?: number;
}

interface Order {
  _id?: string;
  orderId?: string;

  amount?: number;
  totalAmount?: number;

  transactionId?: string;
  utr?: string;

  status?: string;
  paymentStatus?: string;

  submittedAt?: string;
  verifiedAt?: string;

  adminNote?: string;
  items?: OrderItem[];
}

interface OrdersResponse {
  orders: Order[];
}

const MyOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // LOAD CUSTOMER ORDERS
  const loadOrders = useCallback(async (manual = false) => {
    try {
      if (manual) {
        setRefreshing(true);
      }

      setError("");

      const response = await apiRequest<OrdersResponse>(
        "/api/orders/my"
      );

      setOrders(response.orders || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your orders."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // AUTOMATIC REFRESH EVERY 15 SECONDS
  useEffect(() => {
    loadOrders();

    const interval = window.setInterval(() => {
      loadOrders();
    }, 15000);

    return () => window.clearInterval(interval);
  }, [loadOrders]);

  // GET PAYMENT STATUS
  const getStatus = (order: Order) => {
    return (
      order.paymentStatus ||
      order.status ||
      "PENDING_VERIFICATION"
    ).toUpperCase();
  };

  // STATUS MESSAGE
  const getStatusDetails = (status: string) => {
    if (status === "APPROVED") {
      return {
        label: "Payment Approved",
        message:
          "Your payment has been verified successfully. Your order can now proceed to the kitchen for preparation.",
        icon: <CheckCircle className="h-6 w-6" />,
        color: "border-green-200 bg-green-50 text-green-700",
      };
    }

    if (status === "REJECTED") {
      return {
        label: "Payment Rejected",
        message:
          "Your payment could not be verified. Please contact the administrator for assistance.",
        icon: <XCircle className="h-6 w-6" />,
        color: "border-red-200 bg-red-50 text-red-700",
      };
    }

    return {
      label: "Awaiting Verification",
      message:
        "Your payment details have been submitted. Please wait while the administrator verifies your payment.",
      icon: <Clock className="h-6 w-6" />,
      color: "border-amber-200 bg-amber-50 text-amber-700",
    };
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            My Orders
          </h1>

          <p className="mt-2 text-slate-500">
            Track your orders and payment verification status.
          </p>
        </div>

        <button
          onClick={() => loadOrders(true)}
          disabled={refreshing}
          className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-[#6B8F71]" />

          <p className="mt-3 text-slate-500">
            Loading your orders...
          </p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          <p className="font-semibold">
            Unable to load orders
          </p>

          <p className="mt-1 text-sm">
            {error}
          </p>

          <button
            onClick={() => loadOrders(true)}
            className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
          >
            Try Again
          </button>
        </div>
      )}

      {/* EMPTY ORDERS */}
      {!loading && !error && orders.length === 0 && (
        <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-slate-300" />

          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            No orders yet
          </h2>

          <p className="mt-2 text-slate-500">
            Your orders and payment updates will appear here.
          </p>

          <Link
            to="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#6B8F71] px-5 py-3 font-medium text-white transition hover:bg-[#55775C]"
          >
            <Utensils className="h-4 w-4" />
            Explore Menu
          </Link>
        </div>
      )}

      {/* ORDER LIST */}
      {!loading && !error && orders.length > 0 && (
        <div className="space-y-5">
          {orders.map((order, index) => {
            const status = getStatus(order);
            const details = getStatusDetails(status);

            const orderNumber =
              order.orderId ||
              order._id ||
              String(index + 1);

            const amount =
              order.amount ?? order.totalAmount ?? 0;

            const transactionId =
              order.transactionId || order.utr || "Not available";

            return (
              <div
                key={order._id || order.orderId || index}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                {/* ORDER HEADER */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-slate-800">
                      Order #{orderNumber}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {order.submittedAt
                        ? new Date(order.submittedAt).toLocaleString()
                        : "Submission date unavailable"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${details.color}`}
                  >
                    {details.label}
                  </span>
                </div>

                {/* PAYMENT NOTIFICATION */}
                <div
                  className={`mt-5 flex gap-3 rounded-xl border p-4 ${details.color}`}
                >
                  <div className="shrink-0">
                    {details.icon}
                  </div>

                  <div>
                    <p className="font-semibold">
                      {details.label}
                    </p>

                    <p className="mt-1 text-sm">
                      {details.message}
                    </p>

                    {order.adminNote && (
                      <p className="mt-2 text-sm">
                        Admin note: {order.adminNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* PAYMENT DETAILS */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">
                      Amount
                    </p>

                    <p className="mt-1 font-semibold text-slate-800">
                      ₹{Number(amount).toFixed(2)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">
                      Transaction ID / UTR
                    </p>

                    <p className="mt-1 break-all font-semibold text-slate-800">
                      {transactionId}
                    </p>
                  </div>
                </div>

                {/* ORDERED ITEMS */}
                {order.items && order.items.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-3 font-semibold text-slate-700">
                      Ordered Items
                    </p>

                    <div className="space-y-2">
                      {order.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex justify-between gap-3 text-sm text-slate-600"
                        >
                          <span>
                            {item.name || "Food item"}
                          </span>

                          <span>
                            Qty: {item.quantity || 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* VERIFICATION DATE */}
                {order.verifiedAt && (
                  <p className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    Verified on:{" "}
                    {new Date(order.verifiedAt).toLocaleString()}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;

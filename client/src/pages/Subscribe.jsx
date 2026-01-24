import { useEffect, useState } from "react";
import {
  getPlans,
  createOrder,
  verifyPayment,
} from "../services/subscription.api";

export default function Subscribe() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    getPlans()
      .then(setPlans)
      .finally(() => setLoading(false));
  }, []);

  const handleSubscribe = async (planKey) => {
    try {
      setPaying(true);

      // 1️⃣ Create Razorpay order (backend)
      const order = await createOrder(planKey);

      // 2️⃣ Open Razorpay checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: order.amount,
        currency: "INR",
        name: "HMQ",
        description: `Subscription – ${planKey}`,
        order_id: order.razorpayOrderId,
        handler: async (response) => {
          // 3️⃣ Verify payment (backend)
          await verifyPayment({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });

          // 4️⃣ Redirect to dashboard
          window.location.href = "/dashboard";
        },
        theme: { color: "#667eea" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err.message || "Payment failed");
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return <p>Loading plans…</p>;
  }

  return (
    <div className="auth-container fade-in">
      <h1>Choose a Plan</h1>
      <p>Select a subscription to continue</p>

      <div style={{ marginTop: "1.5rem" }}>
        {plans.map((plan) => (
          <div
            key={plan.key}
            style={{
              border: "1px solid #e2e8f0",
              padding: "1rem",
              borderRadius: "10px",
              marginBottom: "1rem",
            }}
          >
            <h2>{plan.name}</h2>
            <p>₹{plan.price} / year</p>
            <p>Staff limit: {plan.maxStaff}</p>
            <p>
              {plan.multiBranch
                ? "Multi-branch supported"
                : "Single branch only"}
            </p>

            <button
              className="btn btn-primary"
              disabled={paying}
              onClick={() => handleSubscribe(plan.key)}
            >
              {paying ? "Processing…" : "Subscribe"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

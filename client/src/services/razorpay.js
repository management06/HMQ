export const openRazorpayCheckout = ({
  orderId,
  amount,
  plan,
  user,
  onSuccess,
}) => {
  const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount,
    currency: "INR",
    name: "HMQ",
    description: `${plan.name} Plan`,
    order_id: orderId,

    prefill: {
      name: user.name,
      email: user.email,
    },

    handler: onSuccess,

    theme: {
      color: "#667eea",
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

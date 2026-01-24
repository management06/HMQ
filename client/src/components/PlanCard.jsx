export default function PlanCard({ plan, onSelect }) {
  return (
    <div className="plan-card">
      <h2>{plan.name}</h2>
      <p className="price">₹{plan.price}/month</p>

      <ul>
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <button
        className="btn btn-primary"
        onClick={() => onSelect(plan)}
      >
        Choose {plan.name}
      </button>
    </div>
  );
}

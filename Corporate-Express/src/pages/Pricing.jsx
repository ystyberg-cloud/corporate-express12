export default function Pricing() {
  const plans = [
    { name: "LLC", price: "$125 + state fees" },
    { name: "C-Corp", price: "$125 + state fees" },
    { name: "S-Corp", price: "$149 + state fees" },
    { name: "DBA", price: "$50 + state fees" },
    { name: "LLC + Albani Express Publishing", price: "$750 total" },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy mb-6">Pricing</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {plans.map(plan => (
          <div key={plan.name} className="p-6 border rounded-xl shadow-sm bg-white">
            <h3 className="font-semibold text-xl">{plan.name}</h3>
            <p className="mt-2 text-brand-teal font-bold">{plan.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

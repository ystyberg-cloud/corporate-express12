export default function Services() {
  const services = ["LLC", "C-Corp", "S-Corp", "Partnership", "DBA", "LLC Publishing"]
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy mb-6">Our Services</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(s => (
          <li key={s} className="p-6 border rounded-xl shadow-sm bg-white">
            <h3 className="font-semibold text-lg">{s}</h3>
            <p className="text-sm text-brand-gray mt-2">Professional formation service for {s} entities.</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

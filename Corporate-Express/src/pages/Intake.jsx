export default function Intake() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy mb-6">Business Intake Form</h2>
      <form action="https://formspree.io/f/xwpnkapw" method="POST" className="space-y-4">
        <input type="text" name="businessName" placeholder="Business Name" required className="w-full border p-2 rounded"/>
        <input type="text" name="ownerName" placeholder="Owner's Name" required className="w-full border p-2 rounded"/>
        <input type="email" name="email" placeholder="Email" required className="w-full border p-2 rounded"/>
        <input type="tel" name="phone" placeholder="Phone Number" required className="w-full border p-2 rounded"/>
        <textarea name="details" placeholder="Business Details" className="w-full border p-2 rounded"/>
        <button type="submit" className="bg-brand-teal text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  )
}

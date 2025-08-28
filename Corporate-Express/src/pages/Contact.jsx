export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy mb-6">Contact Us</h2>
      <form action="https://formspree.io/f/xwpnkapw" method="POST" className="space-y-4">
        <input type="text" name="name" placeholder="Your Name" required className="w-full border p-2 rounded"/>
        <input type="email" name="email" placeholder="Your Email" required className="w-full border p-2 rounded"/>
        <textarea name="message" placeholder="Your Message" required className="w-full border p-2 rounded"/>
        <button type="submit" className="bg-brand-teal text-white px-4 py-2 rounded">Send</button>
      </form>
    </div>
  )
}

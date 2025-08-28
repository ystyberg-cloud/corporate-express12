
export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="text-lg font-semibold">Corporate Express</h3>
          <p className="text-sm opacity-90 mt-2">Your Fast Track To Incorporation — Start Your Success Now</p>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li>1563 61st Street Brooklyn NY 11219</li>
            <li><a href="mailto:info@corp-xpress.com" className="underline">info@corp-xpress.com</a></li>
            <li><a href="tel:19173703545" className="underline">917-370-3545</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Links</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li><a className="underline" href="/services">Services</a></li>
            <li><a className="underline" href="/pricing">Pricing</a></li>
            <li><a className="underline" href="/blog">Blog</a></li>
            <li><a className="underline" href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="bg-black/20">
        <div className="max-w-6xl mx-auto px-4 py-3 text-xs opacity-80">
          © {new Date().getFullYear()} Corporate Express. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

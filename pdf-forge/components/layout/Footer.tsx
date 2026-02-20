import Link from "next/link";

const toolLinks = [
  { href: "/compress-pdf", label: "Compress PDF" },
  { href: "/split-pdf", label: "Split PDF" },
  { href: "/esign-pdf", label: "eSign PDF" },
  { href: "/convert-pdf", label: "Convert PDF" },
];

const footerLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t-3 border-neo-black bg-neo-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Link href="/" className="font-heading text-2xl font-black tracking-tight">
              PDF<span className="text-neo-yellow">Forge</span>
            </Link>
            <p className="mt-4 text-neo-black font-medium max-w-sm">
              Free PDF tools that respect your privacy. No signup required. 
              Process your files locally when possible.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Tools</h3>
            <ul className="space-y-2">
              {toolLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-medium text-neo-black hover:text-neo-cyan transition-colors underline underline-offset-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-medium text-neo-black hover:text-neo-cyan transition-colors underline underline-offset-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t-3 border-neo-black">
          <p className="text-center font-bold text-neo-black">
            © {new Date().getFullYear()} PDFForge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

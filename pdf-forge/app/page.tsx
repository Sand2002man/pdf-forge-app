import { FileArchive, Scissors, PenTool, RefreshCw } from "lucide-react";
import ToolCard from "@/components/layout/ToolCard";

const tools = [
  {
    icon: FileArchive,
    title: "Compress PDF",
    description: "Reduce PDF file size while maintaining quality. Perfect for email attachments and web uploads.",
    href: "/compress-pdf",
    variant: "yellow" as const,
  },
  {
    icon: Scissors,
    title: "Split PDF",
    description: "Extract specific pages or split a PDF into multiple files. Select pages easily.",
    href: "/split-pdf",
    variant: "cyan" as const,
  },
  {
    icon: PenTool,
    title: "eSign PDF",
    description: "Add signatures, initials, or text to your PDFs. Fill out forms electronically.",
    href: "/esign-pdf",
    variant: "pink" as const,
  },
  {
    icon: RefreshCw,
    title: "Convert PDF",
    description: "Convert PDFs to Word, Excel, PowerPoint, and more. Or convert files to PDF.",
    href: "/convert-pdf",
    variant: "white" as const,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-neo-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-6xl font-black text-neo-black mb-6 leading-tight">
            Free PDF Tools.<br />
            <span className="text-neo-yellow">No Signup Required.</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-neo-black font-medium max-w-2xl mx-auto">
            All your PDF needs in one place. Compress, split, eSign, and convert 
            files securely. Your privacy matters — we don&apos;t store your documents.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 px-4 bg-neo-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-white text-center mb-12">
            Choose Your Tool
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool) => (
              <ToolCard
                key={tool.href}
                icon={tool.icon}
                title={tool.title}
                description={tool.description}
                href={tool.href}
                variant={tool.variant}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-neo-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-black text-center mb-12">
            Why PDFForge?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-3 border-neo-black p-6 bg-neo-yellow shadow-neo">
              <h3 className="font-heading text-xl font-black mb-2">Fast</h3>
              <p className="font-body font-medium">
                Process your files in seconds. No waiting around.
              </p>
            </div>
            <div className="border-3 border-neo-black p-6 bg-neo-cyan shadow-neo">
              <h3 className="font-heading text-xl font-black mb-2">Secure</h3>
              <p className="font-body font-medium">
                Your files are processed locally. We don&apos;t store them.
              </p>
            </div>
            <div className="border-3 border-neo-black p-6 bg-neo-pink shadow-neo">
              <h3 className="font-heading text-xl font-black mb-2">Free</h3>
              <p className="font-body font-medium">
                No hidden fees. No subscriptions. Totally free forever.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

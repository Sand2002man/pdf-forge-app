"use client";

import {
  Upload,
  PenTool,
  MousePointer,
  Download,
  Shield,
  FileCheck,
  Clock,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import ESignTool from "@/components/esign/ESignTool";

const howItWorksSteps = [
  {
    icon: Upload,
    title: "Upload Your PDF",
    description: "Drag and drop your PDF file or click to browse and select the document you want to sign.",
  },
  {
    icon: PenTool,
    title: "Create Your Signature",
    description: "Draw, type, or upload your signature. Choose from multiple handwriting fonts for typed signatures.",
  },
  {
    icon: MousePointer,
    title: "Place on Document",
    description: "Drag your signature to the desired location. Resize and position it exactly where you need it.",
  },
  {
    icon: Download,
    title: "Download Signed PDF",
    description: "Apply your signatures and download your legally signed PDF document instantly.",
  },
];

const features = [
  {
    icon: Shield,
    title: "Legally Binding",
    description: "Create legally valid electronic signatures that are recognized in most jurisdictions worldwide.",
  },
  {
    icon: FileCheck,
    title: "Multiple Signatures",
    description: "Add multiple signatures, initials, dates, and text fields anywhere on your document.",
  },
  {
    icon: Clock,
    title: "No Registration",
    description: "Sign PDFs instantly without creating an account. Your privacy is our priority.",
  },
];

const faqs = [
  {
    question: "Are electronic signatures legally binding?",
    answer: "Yes, electronic signatures are legally binding in most countries, including the United States (ESIGN Act), European Union (eIDAS), and many others. Our tool creates signatures that comply with these legal frameworks.",
  },
  {
    question: "Is my document secure?",
    answer: "Absolutely! All processing happens entirely in your browser. Your PDF never leaves your device - we don't upload files to any server. This ensures maximum privacy and security.",
  },
  {
    question: "What signature methods are supported?",
    answer: "We support three signature methods: Draw - use your mouse or touch screen to draw your signature; Type - choose from 6+ handwriting fonts to create a typed signature; Upload - upload an image of your signature (PNG/JPG).",
  },
  {
    question: "Can I sign multiple pages?",
    answer: "Yes! You can navigate through all pages of your PDF and place signatures on any page. You can also add multiple signatures to the same document.",
  },
  {
    question: "What file formats are supported?",
    answer: "We support PDF files for signing. For uploaded signatures, we accept PNG, JPG, and WebP image formats up to 5MB.",
  },
  {
    question: "Can I resize and move signatures?",
    answer: "Yes! Once you add a signature to your document, you can drag it to reposition and use the resize handle to adjust its size. Click on a signature to select it and access these controls.",
  },
  {
    question: "Is there a file size limit?",
    answer: "We recommend PDFs under 10MB for best performance, though the tool can handle files up to 100MB. Larger files may take longer to process.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-3 border-neo-black bg-neo-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-heading font-bold text-neo-black pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-neo-black flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-neo-black flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="p-4 pt-0 border-t-3 border-neo-black">
          <p className="font-body text-neo-black/80">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function ESignPDFPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-neo-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-neo-black mb-6 leading-tight">
            Sign PDF Documents<br />
            <span className="text-neo-pink">Online Free</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-neo-black/80 max-w-2xl mx-auto">
            Add electronic signatures to your PDFs instantly. Draw, type, or upload your signature
            and place it anywhere on your document. No signup required.
          </p>
        </div>
      </section>

      {/* Tool Section */}
      <section className="py-12 px-4 bg-neo-gray/30">
        <div className="max-w-6xl mx-auto">
          <ESignTool />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-neo-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-black text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorksSteps.map((step, index) => (
              <div
                key={index}
                className="border-3 border-neo-black bg-neo-white p-6 shadow-neo hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neo-lg transition-all duration-200"
              >
                <div className="w-14 h-14 border-3 border-neo-black bg-neo-pink flex items-center justify-center mb-4 shadow-neo">
                  <step.icon className="w-7 h-7 text-neo-black" />
                </div>
                <h3 className="font-heading font-bold text-xl text-neo-black mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-neo-black/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Use Section */}
      <section className="py-16 px-4 bg-neo-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-white text-center mb-12">
            Why Use PDFForge eSign?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="border-3 border-neo-white bg-neo-white p-6 shadow-neo"
              >
                <div className="w-14 h-14 border-3 border-neo-black bg-neo-cyan flex items-center justify-center mb-4 shadow-neo">
                  <feature.icon className="w-7 h-7 text-neo-black" />
                </div>
                <h3 className="font-heading font-bold text-xl text-neo-black mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-neo-black/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-neo-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-black text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

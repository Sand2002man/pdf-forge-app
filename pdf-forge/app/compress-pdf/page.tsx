"use client";

import { Upload, Settings, Download, Shield, Zap, Clock, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import CompressTool from "@/components/compress/CompressTool";

const howItWorksSteps = [
  {
    icon: Upload,
    title: "Upload Your PDF",
    description: "Drag and drop your PDF file or click to browse and select.",
  },
  {
    icon: Settings,
    title: "Choose Compression",
    description: "Select your preferred compression level or set a custom target size.",
  },
  {
    icon: Download,
    title: "Download Result",
    description: "Get your compressed PDF instantly with reduced file size.",
  },
];

const features = [
  {
    icon: Shield,
    title: "Secure Processing",
    description: "Your files never leave your device. All compression happens locally in your browser.",
  },
  {
    icon: Zap,
    title: "Fast Results",
    description: "Compress PDFs in seconds. No waiting for uploads to remote servers.",
  },
  {
    icon: Clock,
    title: "Available 24/7",
    description: "Access our tools anytime, anywhere. No registration required.",
  },
];

const faqs = [
  {
    question: "How does PDF compression work?",
    answer: "PDF compression reduces file size by removing unnecessary data and optimizing how information is stored. Our tool uses advanced compression algorithms to minimize file size while preserving document quality as much as possible.",
  },
  {
    question: "Is there a file size limit?",
    answer: "For client-side compression, we recommend files under 10MB for best performance. However, our tool can handle files up to 100MB. Larger files may take longer to process.",
  },
  {
    question: "Will the compressed PDF lose quality?",
    answer: "The amount of quality loss depends on the compression level you choose. 'Low' compression maintains the highest quality with minimal size reduction. 'High' compression achieves the smallest file size but may result in noticeable quality differences, especially for images.",
  },
  {
    question: "Are my files secure?",
    answer: "Yes! All compression happens entirely in your browser using JavaScript. Your files are never uploaded to any server, ensuring complete privacy and security.",
  },
  {
    question: "Can I customize the compression level?",
    answer: "Yes! Choose from Low, Medium, or High compression presets, or use the Custom option to specify your exact target file size.",
  },
  {
    question: "Do I need to install any software?",
    answer: "No. Our PDF compression tool works entirely in your web browser. No installation or registration is required.",
  },
  {
    question: "What happens to my file after compression?",
    answer: "Your compressed PDF is generated instantly and downloaded directly to your device. We don't store any files on our servers.",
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

export default function CompressPDFPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-neo-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-neo-black mb-6 leading-tight">
            Compress PDF Files<br />
            <span className="text-neo-yellow">Online for Free</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-neo-black/80 max-w-2xl mx-auto">
            Reduce PDF file size while maintaining quality. Perfect for email attachments, 
            web uploads, and storage optimization. Fast, secure, and completely free.
          </p>
        </div>
      </section>

      {/* Tool Section */}
      <section className="py-12 px-4 bg-neo-gray/30">
        <div className="max-w-2xl mx-auto">
          <CompressTool />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-neo-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-black text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorksSteps.map((step, index) => (
              <div
                key={index}
                className="border-3 border-neo-black bg-neo-white p-6 shadow-neo hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neo-lg transition-all duration-200"
              >
                <div className="w-14 h-14 border-3 border-neo-black bg-neo-yellow flex items-center justify-center mb-4 shadow-neo">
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
            Why Use PDFForge?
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

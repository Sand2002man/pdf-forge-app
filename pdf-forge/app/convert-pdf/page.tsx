'use client';

import {
  Upload,
  Settings,
  Download,
  Shield,
  Zap,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  FileText,
  Image,
  FileIcon,
  ArrowRight,
} from 'lucide-react';
import { useState } from 'react';
import ConvertTool from '@/components/convert/ConvertTool';

const howItWorksSteps = [
  {
    icon: Upload,
    title: 'Upload Your File',
    description: 'Drag and drop or click to upload a PDF, JPG, PNG, or DOCX file.',
  },
  {
    icon: Settings,
    title: 'Select Conversion',
    description: 'Choose your target format and configure quality, DPI, and page settings.',
  },
  {
    icon: RefreshCw,
    title: 'Convert',
    description: 'Click convert and watch the progress as your file is transformed.',
  },
  {
    icon: Download,
    title: 'Download Result',
    description: 'Download your converted file instantly. Multiple pages come as a ZIP.',
  },
];

const features = [
  {
    icon: Shield,
    title: '100% Private',
    description:
      'PDF↔Image conversions happen entirely in your browser. Your files never leave your device.',
  },
  {
    icon: Zap,
    title: 'Fast & Free',
    description: 'Client-side processing means instant results with no upload wait times.',
  },
  {
    icon: RefreshCw,
    title: 'Multiple Formats',
    description: 'Convert between PDF, JPG, PNG, and DOCX. Supports batch image-to-PDF.',
  },
];

const supportedConversions = [
  {
    from: { icon: FileText, label: 'PDF', color: 'bg-neo-pink' },
    to: { icon: Image, label: 'JPG', color: 'bg-neo-cyan' },
    description: 'Convert each PDF page to a high-quality JPG image',
  },
  {
    from: { icon: FileText, label: 'PDF', color: 'bg-neo-pink' },
    to: { icon: Image, label: 'PNG', color: 'bg-neo-green' },
    description: 'Convert each PDF page to PNG with transparency support',
  },
  {
    from: { icon: Image, label: 'JPG', color: 'bg-neo-cyan' },
    to: { icon: FileText, label: 'PDF', color: 'bg-neo-pink' },
    description: 'Combine multiple JPG images into a single PDF file',
  },
  {
    from: { icon: Image, label: 'PNG', color: 'bg-neo-green' },
    to: { icon: FileText, label: 'PDF', color: 'bg-neo-pink' },
    description: 'Combine multiple PNG images into a single PDF file',
  },
  {
    from: { icon: FileText, label: 'PDF', color: 'bg-neo-pink' },
    to: { icon: FileIcon, label: 'DOCX', color: 'bg-neo-yellow' },
    description: 'Convert PDF to editable Word document (Beta)',
    beta: true,
  },
  {
    from: { icon: FileIcon, label: 'DOCX', color: 'bg-neo-yellow' },
    to: { icon: FileText, label: 'PDF', color: 'bg-neo-pink' },
    description: 'Convert Word document to PDF (Beta)',
    beta: true,
  },
];

const faqs = [
  {
    question: 'How do I convert a PDF to JPG?',
    answer:
      'Upload your PDF file, select "PDF to JPG" conversion, choose your quality and DPI settings, then click Convert. Each page of your PDF will be converted to a separate JPG image. If your PDF has multiple pages, they will be packaged into a ZIP file for download.',
  },
  {
    question: 'Can I convert multiple images to one PDF?',
    answer:
      'Yes! Upload multiple JPG or PNG files and select "JPG to PDF" or "PNG to PDF". You can reorder the images by dragging them before converting. Choose your page size (A4, Letter, or match original image size) and download the combined PDF.',
  },
  {
    question: 'What DPI should I use for PDF to image conversion?',
    answer:
      '72 DPI is suitable for screen viewing, 150 DPI provides a good balance of quality and file size, and 300 DPI is recommended for printing. Higher DPI produces larger, higher-quality images but takes longer to convert.',
  },
  {
    question: 'What is the difference between JPG and PNG output?',
    answer:
      'JPG uses lossy compression, producing smaller files suitable for photos. PNG uses lossless compression and supports transparency, making it ideal for documents with sharp text, diagrams, or when you need perfect pixel accuracy.',
  },
  {
    question: 'Can I convert only specific pages of a PDF?',
    answer:
      'Yes! When converting PDF to images, use the "Page Range" option and enter the pages you want (e.g., "1-3, 5, 7-10"). Only those pages will be converted and included in the download.',
  },
  {
    question: 'Why is DOCX conversion marked as Beta?',
    answer:
      'DOCX conversions (PDF to Word and Word to PDF) require server-side processing with specialized tools like LibreOffice to accurately handle fonts, styles, and complex layouts. This feature is planned for a future update.',
  },
  {
    question: 'Are my files private and secure?',
    answer:
      'Absolutely. PDF to image and image to PDF conversions happen entirely in your web browser using JavaScript — your files are never sent to any server. DOCX conversions would require server processing, which is why they are not yet available.',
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

export default function ConvertPDFPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-neo-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-neo-black mb-6 leading-tight">
            Convert PDF Files<br />
            <span className="text-neo-yellow">Online for Free</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-neo-black/80 max-w-2xl mx-auto">
            Convert PDF to JPG or PNG images, combine images into PDF, and more.
            Fast, secure, and completely free — all processing in your browser.
          </p>
        </div>
      </section>

      {/* Tool Section */}
      <section className="py-12 px-4 bg-neo-gray/30">
        <div className="max-w-3xl mx-auto">
          <ConvertTool />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-neo-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-black text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {howItWorksSteps.map((step, index) => (
              <div
                key={index}
                className="border-3 border-neo-black bg-neo-white p-6 shadow-neo hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neo-lg transition-all duration-200"
              >
                <div className="w-14 h-14 border-3 border-neo-black bg-neo-yellow flex items-center justify-center mb-4 shadow-neo">
                  <step.icon className="w-7 h-7 text-neo-black" />
                </div>
                <h3 className="font-heading font-bold text-lg text-neo-black mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-neo-black/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Conversions Section */}
      <section className="py-16 px-4 bg-neo-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-white text-center mb-12">
            Supported Conversions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {supportedConversions.map((conv, index) => (
              <div
                key={index}
                className="border-3 border-neo-white bg-neo-white p-5 shadow-neo"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-10 h-10 border-3 border-neo-black ${conv.from.color} flex items-center justify-center shadow-neo-active`}
                  >
                    <conv.from.icon className="w-5 h-5 text-neo-black" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neo-black flex-shrink-0" />
                  <div
                    className={`w-10 h-10 border-3 border-neo-black ${conv.to.color} flex items-center justify-center shadow-neo-active`}
                  >
                    <conv.to.icon className="w-5 h-5 text-neo-black" />
                  </div>
                  <span className="font-heading font-black text-neo-black">
                    {conv.from.label} → {conv.to.label}
                  </span>
                  {conv.beta && (
                    <span className="text-xs font-bold border-2 border-neo-black bg-neo-pink px-1.5 py-0.5 uppercase ml-auto">
                      Beta
                    </span>
                  )}
                </div>
                <p className="font-body text-sm text-neo-black/70">{conv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Use Section */}
      <section className="py-16 px-4 bg-neo-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-black text-neo-black text-center mb-12">
            Why Use PDFForge?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="border-3 border-neo-black bg-neo-white p-6 shadow-neo hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neo-lg transition-all duration-200"
              >
                <div className="w-14 h-14 border-3 border-neo-black bg-neo-cyan flex items-center justify-center mb-4 shadow-neo">
                  <feature.icon className="w-7 h-7 text-neo-black" />
                </div>
                <h3 className="font-heading font-bold text-xl text-neo-black mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-neo-black/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-neo-gray/30">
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

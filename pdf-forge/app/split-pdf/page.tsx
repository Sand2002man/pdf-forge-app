'use client';

import { useState } from 'react';
import { Upload, MousePointerClick, Download, Shield, Zap, Scissors, ChevronDown, ChevronUp } from 'lucide-react';
import SplitTool from '@/components/split/SplitTool';

const howItWorksSteps = [
  {
    icon: Upload,
    title: 'Upload Your PDF',
    description: 'Drag and drop your PDF file or click to browse and select from your device.',
  },
  {
    icon: MousePointerClick,
    title: 'Select Pages',
    description: 'Click individual page thumbnails or enter a range like "1-5, 8, 10-12".',
  },
  {
    icon: Download,
    title: 'Download Result',
    description: 'Get your split PDF instantly. Download as a single file or a ZIP archive.',
  },
];

const features = [
  {
    icon: Shield,
    title: '100% Private',
    description: 'All processing happens in your browser. Your files never leave your device.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Client-side processing means instant results with no upload wait times.',
  },
  {
    icon: Scissors,
    title: 'Flexible Splitting',
    description: 'Extract selected pages, split by range, split every N pages, or separate all pages.',
  },
];

const faqs = [
  {
    question: 'How do I split a PDF into separate pages?',
    answer:
      'Upload your PDF, then choose "Extract All Pages Separately" mode. Click "Split PDF" and each page will become its own PDF file, downloadable as a ZIP archive.',
  },
  {
    question: 'Can I extract specific pages from a PDF?',
    answer:
      'Yes! After uploading, click the page thumbnails you want to keep and choose "Extract Selected Pages". You can also use the "Split by Page Range" mode and enter a range like "1-3, 7, 10-12".',
  },
  {
    question: 'What is the page range format?',
    answer:
      'Use commas to separate page numbers and hyphens for ranges. For example: "1-5, 8, 10-12" extracts pages 1 through 5, page 8, and pages 10 through 12.',
  },
  {
    question: 'How do I split a PDF into equal parts?',
    answer:
      'Use the "Split Every N Pages" mode. Enter the number of pages per part and PDFForge will divide the document into equal chunks and package them in a ZIP file.',
  },
  {
    question: 'Is there a file size limit?',
    answer:
      'For best performance, we recommend PDFs under 10MB. However, the tool can handle files up to 100MB. Generating thumbnails for very large PDFs may take a moment.',
  },
  {
    question: 'Are my PDF files secure?',
    answer:
      'Absolutely. All splitting and extraction happens entirely in your web browser using JavaScript. Your files are never sent to any server, ensuring complete privacy.',
  },
  {
    question: 'Do I need to create an account?',
    answer:
      'No account or registration is required. PDFForge is completely free and works directly in your browser with no sign-up needed.',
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

export default function SplitPDFPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-neo-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-neo-black mb-6 leading-tight">
            Split &amp; Extract PDF<br />
            <span className="text-neo-yellow">Pages Online Free</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-neo-black/80 max-w-2xl mx-auto">
            Extract specific pages, split by custom ranges, or separate every page — all directly
            in your browser. No uploads, no sign-ups, completely free.
          </p>
        </div>
      </section>

      {/* Tool Section */}
      <section className="py-12 px-4 bg-neo-gray/30">
        <div className="max-w-5xl mx-auto">
          <SplitTool />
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
                <p className="font-body text-neo-black/70">{step.description}</p>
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
              <div key={index} className="border-3 border-neo-white bg-neo-white p-6 shadow-neo">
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

import Link from "next/link";
import { LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";

interface ToolCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  variant?: "yellow" | "cyan" | "pink" | "white";
}

export default function ToolCard({
  icon: Icon,
  title,
  description,
  href,
  variant = "white",
}: ToolCardProps) {
  const variantClasses = {
    yellow: "bg-neo-yellow",
    cyan: "bg-neo-cyan",
    pink: "bg-neo-pink",
    white: "bg-neo-white",
  };

  return (
    <div
      className={`${variantClasses[variant]} border-3 border-neo-black shadow-neo p-6 transition-all duration-200 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neo-lg flex flex-col h-full`}
    >
      <div className="mb-4">
        <div className="inline-flex items-center justify-center w-14 h-14 border-3 border-neo-black bg-neo-white">
          <Icon size={28} strokeWidth={2.5} />
        </div>
      </div>
      
      <h3 className="font-heading text-xl font-black mb-2">{title}</h3>
      
      <p className="font-body font-medium text-neo-black mb-6 flex-1">
        {description}
      </p>
      
      <Link href={href} className="mt-auto">
        <Button variant={variant === "white" ? "primary" : "outline"} size="md" className="w-full">
          Use Tool
        </Button>
      </Link>
    </div>
  );
}

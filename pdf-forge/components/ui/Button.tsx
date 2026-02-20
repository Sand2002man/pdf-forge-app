import { cn } from "@/lib/utils/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const baseStyles = "font-bold uppercase tracking-wide border-3 border-neo-black transition-all duration-100 active:shadow-neo-active";
  
  const variants = {
    primary: "bg-neo-yellow shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg",
    secondary: "bg-neo-cyan shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg",
    outline: "bg-neo-white shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

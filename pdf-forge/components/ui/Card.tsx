import { cn } from "@/lib/utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "yellow" | "cyan" | "pink";
}

export default function Card({
  className,
  variant = "default",
  children,
  ...props
}: CardProps) {
  const variants = {
    default: "bg-neo-white",
    yellow: "bg-neo-yellow",
    cyan: "bg-neo-cyan",
    pink: "bg-neo-pink",
  };

  return (
    <div
      className={cn(
        "border-3 border-neo-black shadow-neo p-6 transition-all duration-200 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neo-lg",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

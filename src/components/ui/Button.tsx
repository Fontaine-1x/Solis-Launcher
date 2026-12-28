import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary: "border border-white/40 bg-accent/90 enabled:hover:bg-bright/90",
  secondary: "border border-white/50 bg-panel/60 enabled:hover:bg-raised/60",
  light: "justify-between! bg-white text-panel enabled:hover:bg-white/90",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  icon?: boolean;
}

const Button = ({ variant = "primary", icon, className = "", ...props }: ButtonProps) => (
  <button
    className={`flex h-9 shrink-0 items-center justify-center gap-2 rounded-md text-sm font-bold transition-colors disabled:opacity-50 ${icon ? "w-9" : "px-4"} ${variants[variant]} ${className}`}
    {...props}
  />
);

export default Button;

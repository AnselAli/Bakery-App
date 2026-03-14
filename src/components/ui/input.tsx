import { InputHTMLAttributes, forwardRef } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = "", ...props }, ref) => (
    <input
      ref={ref}
      className={`w-full px-4 py-3 rounded-lg border border-[#F5EDE4] bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A574] placeholder:text-gray-400 ${className}`}
      {...props}
    />
  )
);
Input.displayName = "Input";
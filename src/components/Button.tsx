import React from "react";
import { cn } from "../libs/utils";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function Button({ children, onClick, className }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded bg-black px-10 py-4 text-lg font-medium text-white ring-2 ring-black transition hover:bg-white hover:text-black hover:ring-black",
        className,
      )}
    >
      {children}
    </button>
  );
}

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({
  children,
  variant = "primary",
  style,
  ...props
}: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <button
      {...props}
      style={{
        minHeight: 44,
        borderRadius: 8,
        border: `1px solid ${isPrimary ? "#256f5b" : "#d8d8d1"}`,
        background: isPrimary ? "#256f5b" : "#ffffff",
        color: isPrimary ? "#ffffff" : "#171717",
        cursor: "pointer",
        font: "inherit",
        fontWeight: 700,
        padding: "0 16px",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

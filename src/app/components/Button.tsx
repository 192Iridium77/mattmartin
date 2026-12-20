import React from "react";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export const Button = ({ href, children, onClick }: ButtonProps) => {
  const baseStyles =
    "bg-crimson text-parchment uppercase px-5 py-2.5 font-medium tracking-wider border border-ochre/40 hover:bg-crimson-bright hover:border-ochre transition-all opacity-0 group-hover:opacity-100";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseStyles}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseStyles}>
      {children}
    </button>
  );
};

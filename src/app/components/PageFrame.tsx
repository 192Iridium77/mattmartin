import React from "react";
import ContentBackground from "./ContentBackground";

export default function PageFrame({
  children,
  className = "",
  fluid = false,
}: {
  children: React.ReactNode;
  className?: string;
  fluid?: boolean;
}) {
  return (
    <ContentBackground>
      <div
        className={`${fluid ? "w-full" : "container"} pt-14 md:pt-22 ${className}`.trim()}
      >
        {children}
      </div>
    </ContentBackground>
  );
}

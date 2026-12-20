import React from "react";

export default function ContentBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="content-bg-panel relative flex flex-1 flex-col">
      <div className="content-bg-layer" aria-hidden />
      <div className="content-bg-inner relative z-10 flex flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}

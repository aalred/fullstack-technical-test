import React from "react";

interface TitleHomeProps {
  children: React.ReactNode;
}

export default function TitleMain({ children }: TitleHomeProps) {
  return (
    <h1 className="text-4xl font-extrabold text-center text-gray-800">
      <span className="block">{children}</span>
    </h1>
  );
}

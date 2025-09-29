import React from "react";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "primary" | "secondary";
}

const Button: React.FC<ButtonProps> = ({ text, onClick, type = "primary" }) => {
  const baseStyle = "px-6 py-3 rounded-lg font-bold text-lg transition-colors duration-300 cursor-pointer";
  const primaryStyle = "bg-cyan-400 hover:bg-cyan-500 text-gray-900";
  const secondaryStyle = "bg-fuchsia-600 hover:bg-fuchsia-700 text-white";

  return (
    <button
      className={`${baseStyle} ${type === "primary" ? primaryStyle : secondaryStyle}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;

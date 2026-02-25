import React from "react";

const Tooltip = ({ text, position = "top", children }) => {
  const positionClasses = {
    top: "bottom-full mb-2",
    bottom: "top-full mt-2",
    left: "right-full mr-2",
    right: "left-full ml-2",
  };

  const arrowPositionClasses = {
    top: "top-full left-1/2 transform -translate-x-1/2 border-t-gray-800",
    bottom: "bottom-full left-1/2 transform -translate-x-1/2 border-b-gray-800",
    left: "left-full top-1/2 transform -translate-y-1/2 border-l-gray-800",
    right: "right-full top-1/2 transform -translate-y-1/2 border-r-gray-800",
  };

  const arrowBorderClasses = {
    top: "border-l-8 border-r-8 border-t-8 border-transparent",
    bottom: "border-l-8 border-r-8 border-b-8 border-transparent",
    left: "border-t-8 border-b-8 border-l-8 border-transparent",
    right: "border-t-8 border-b-8 border-r-8 border-transparent",
  };

  return (
    <div className="relative flex items-center group">
      <div
        className={`absolute hidden group-hover:block whitespace-nowrap bg-gray-800 text-white text-sm px-3 py-2 rounded-lg shadow-lg ${positionClasses[position]}`}
      >
        {text}
        
        <div
          className={`absolute w-0 h-0 ${arrowBorderClasses[position]} ${arrowPositionClasses[position]}`}
        ></div>
      </div>
      {children}
    </div>
  );
};

export default Tooltip;

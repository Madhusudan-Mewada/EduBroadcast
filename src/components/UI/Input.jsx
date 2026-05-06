import React, { forwardRef } from "react";

export const Input = forwardRef(({ label, error, className = "", wrapperClassName = "", icon: Icon, ...props }, ref) => {
  return (
    <div className={`mb-4 ${wrapperClassName}`}>
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-4 w-4 text-gray-400" />
          </div>
        )}
        <input
          ref={ref}
          className={`w-full ${Icon ? "pl-9" : "px-3"} py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 text-sm transition-colors ${
            error
              ? "border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500"
              : "border-gray-300 dark:border-gray-600 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800"
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});

Input.displayName = "Input";

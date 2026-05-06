import React, { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

export const Select = forwardRef(({ label, error, options, className = "", wrapperClassName = "", icon: Icon, ...props }, ref) => {
  return (
    <div className={`mb-4 ${wrapperClassName}`}>
      {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        )}
        <select
          ref={ref}
          className={`w-full appearance-none rounded-lg shadow-sm focus:outline-none focus:ring-2 text-sm transition-colors ${
            Icon ? "pl-9 pr-8" : "px-3"
          } py-2 border ${
            error
              ? "border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500"
              : "border-gray-300 dark:border-gray-600 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800"
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});

Select.displayName = "Select";

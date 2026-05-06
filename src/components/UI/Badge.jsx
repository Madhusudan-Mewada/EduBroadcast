import React from "react";

export const Badge = ({ status }) => {
  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
    active: "bg-blue-100 text-blue-800",
    expired: "bg-gray-100 text-gray-800",
    scheduled: "bg-purple-100 text-purple-800",
  };

  const currentStyle = statusStyles[status?.toLowerCase()] || "bg-gray-100 text-gray-800";

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${currentStyle}`}>
      {status}
    </span>
  );
};

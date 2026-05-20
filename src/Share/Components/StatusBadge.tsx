import React from "react";


export const StatusBadge = ({ status }: any) => (
  <span className={`rounded-full px-3 py-1 text-sm font-medium ${status === 'Approved' ? 'bg-green-100 text-green-700' : status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
    {status}
  </span>
);

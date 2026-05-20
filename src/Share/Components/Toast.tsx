import React from "react";
export const Toast = ({ message }: any) => (
  <div className="fixed right-4 top-4 rounded-xl bg-green-500 px-4 py-3 text-white shadow-lg">
    {message}
  </div>
);
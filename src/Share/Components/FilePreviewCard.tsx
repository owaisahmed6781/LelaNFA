import React from "react";

export const FilePreviewCard = ({ fileName }: any) => (
  <div className="rounded-xl border border-gray-200 p-4 shadow-sm">
    <p className="font-medium">{fileName}</p>
  </div>
);
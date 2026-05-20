import React from "react";

export const TagsInput = ({ tags }: any) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((tag: string) => (
      <span key={tag} className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
        {tag}
      </span>
    ))}
  </div>
);
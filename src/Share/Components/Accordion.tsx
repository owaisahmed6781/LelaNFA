import React from "react";

export const Accordion = ({ title, children }: any) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="rounded-xl border border-gray-200">
      <button className="flex w-full justify-between p-4" onClick={() => setOpen(!open)}>
        {title}
        <span>{open ? '-' : '+'}</span>
      </button>
      {open && <div className="border-t p-4">{children}</div>}
    </div>
  );
};
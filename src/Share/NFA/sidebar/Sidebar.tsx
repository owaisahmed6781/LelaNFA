

import * as React from "react";
import { NavLink } from "react-router-dom";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps";

type MenuItem = {
  label: string;
  path: string;
  count?: number;
};

type MenuSection = {
  title?: string;
  items: MenuItem[];
};

const menuData: MenuSection[] = [
  {
    items: [{ label: "Home", path: "/home" }],
  },
  {
    items: [{ label: "New NFA", path: "/new-nfa" }],
  },
  {
    items: [{ label: "My Inbox", path: "/my-inbox", }],
  },
  {
    items: [{ label: "Approver's Detailed View", path: "/approver-detailed" }],
  },
  {
    items: [{ label: "Approved/Rejected by Me", path: "/approver-rejected" }],
  },
  {
    title: "Admin Section",
    items: [
      { label: "Detail View", path: "/detail-view" },
      { label: "Masters", path: "/masters" },
    ],
  },
  {
    title: "Reports",
    items: [
      { label: "Function Wise Status Report", path: "/function-wise-report" },
      { label: "Approver Wise Pendency Report", path: "/approver-wise-report" },
      { label: "Aging Report", path: "/ageing-report" },
      { label: "Day Wise Aging Report", path: "/day-wise-ageing-report" },
      { label: "Generic Report", path: "/generic-report" },
    ],
  },
];

const Sidebar: React.FC<INfaProps> = ({ context, sp }) => {
  return (
    <div className="w-[190px] min-h-screen border   text-[11px] font-sans   px-1 ">
      <div className="bg-[#4a4a4a] text-white px-3 py-2 text-[10px] font-semibold  tracking-wide">
        Approval Notes
      </div>

      {menuData.map((section, sectionIndex) => (
        <div key={sectionIndex}>
          {section.title && (
            <div className="bg-[#4a4a4a] text-white px-3 py-2 text-[10px] font-semibold">
              {section.title}
            </div>
          )}

          <div>
            {section.items.map((item, itemIndex) =>
              item.path ? (
                <NavLink
                  key={itemIndex}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-gray-300 px-2 py-1.5 text-black cursor-pointer ${
                      isActive ? "bg-blue-100 font-semibold" : "bg-white hover:bg-gray-100"
                    }`
                  }
                >
                  <span className="leading-tight">{item.label}</span>

                  {item.count !== undefined && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#3b82f6] px-1 text-[9px] font-bold text-white">
                      {item.count}
                    </span>
                  )}
                </NavLink>
              ) : (
                <div
                  key={itemIndex}
                  className="flex items-center justify-between border-b border-gray-300 bg-white px-2 py-1.5 text-black cursor-pointer hover:bg-gray-100"
                >
                  <span className="leading-tight">{item.label}</span>

                  {item.count !== undefined && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#3b82f6] px-1 text-[9px] font-bold text-white">
                      {item.count}
                    </span>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;




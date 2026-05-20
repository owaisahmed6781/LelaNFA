

import * as React from "react";
import logo from "../../../webparts/nfa/assets/Leelalogo-black(1).svg";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps";

const Header: React.FC<INfaProps> = ({ context, sp }) => {
  const userName = context?.pageContext?.user?.displayName || "Current User";
  const userEmail = context?.pageContext?.user?.email || "";

  const userImage = userEmail
    ? `${context.pageContext.web.absoluteUrl}/_layouts/15/userphoto.aspx?size=L&accountname=${encodeURIComponent(
        userEmail
      )}`
    : "";

  return (
    <header className="w-full h-[58px] bg-[#d3d5d8] border-b border-[#bfc3c8] flex items-center box-border px-3 overflow-hidden gap-3">
      <div className="flex flex-1 min-w-0 items-center gap-[14px]">
        <div className="flex flex-none items-center ml-10">
          <img
            src={logo}
            alt="Leela logo"
            className="h-[50px] w-auto block object-contain"
          />
        </div>

        <div className="flex flex-1 min-w-0 items-center ml-[60px]">
          <h1 className="m-0 text-[15px] font-semibold text-[#1f1f1f] whitespace-nowrap overflow-hidden text-ellipsis">
            NFA: Note for Approval
          </h1>
        </div>
      </div>

      <div className="flex flex-none min-w-0 items-center gap-[10px]">
        <div
          className="flex flex-col items-end min-w-0 max-w-[180px]"
          title={userName}
        >
          <span className="w-full text-right whitespace-nowrap overflow-hidden text-ellipsis text-[12px] font-semibold text-white leading-[1.2]">
            {userName}
          </span>
          <span className="w-full text-right whitespace-nowrap overflow-hidden text-ellipsis text-[10px] text-[#f5f5f5] leading-[1.2]">
            {userEmail}
          </span>
        </div>

        <div
          className="w-[34px] h-[34px] flex-none rounded-full overflow-hidden border border-white bg-white flex items-center justify-center"
          title={userName}
        >
          {userImage ? (
            <img
              src={userImage}
              alt={userName}
              className="w-full h-full object-cover block"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <span className="text-[11px] font-semibold text-[#666666]">
              {userName.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
import * as React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-gray-100 border-t border-gray-300 text-center text-[12px] text-gray-600 py-2">
      © {new Date().getFullYear()} NFA Portal | All Rights Reserved
    </div>
  );
};

export default Footer;
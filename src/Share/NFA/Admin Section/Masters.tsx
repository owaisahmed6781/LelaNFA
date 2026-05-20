// import * as React from "react";
// import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
// import {  ChevronUp,  } from "lucide-react";
// const Masters: React.FC<INfaProps> = ({ sp, context }) => {
//     return (
//         <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2  overflow-y-hidden ">

//             <div className="flex items-center justify-between border-b bg-gray-100 border-gray-300  px-3 py-1">
//                 <h2 className="text-[14px] font-bold text-[#222] flex items-center justify-center "> All Masters </h2>

//                 <div className="flex items-center text-black font-bold">


//                     <button type="button" className="hover:opacity-70">
//                         <ChevronUp size={14} strokeWidth={3} className="font-bold" />
//                     </button>
//                 </div>
//             </div>
//         </div>
//     )
// }
// export default Masters;




import React, { useState } from "react";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import { ChevronUp, ChevronDown, Search } from "lucide-react";
import { SearchInput } from "../../Components/SearchInput";
type MasterRow = {
    master: string;
    url: string;
};

const mastersData: MasterRow[] = [
    { master: "Approver Master", url: "/sites/NFA-CORP/SitePages/ApproverMaster.aspx" },
    { master: "Entity Master", url: "/sites/NFA-CORP/SitePages/EntityMaster.aspx" },
    { master: "Function Master", url: "/sites/NFA-CORP/SitePages/FunctionMaster.aspx" },
    { master: "Project Master", url: "/sites/NFA-CORP/SitePages/Projectmaster.aspx" },
    { master: "Project Entity Mapping", url: "/sites/NFA-CORP/SitePages/ProjectSubEntityMapping.aspx" },
    { master: "DOA Master", url: "/sites/NFA-CORP/sitepages/DOAMaster.aspx" },
    { master: "Head/Sub-Head", url: "/sites/NFA-CORP/sitepages/HeadSubMaster.aspx" },
];

const Masters: React.FC <INfaProps>= (sp,context) => {
    const [search, setSearch] = useState("");
    const [collapsed, setCollapsed] = useState(false);

    const filtered = mastersData.filter((row) =>
        row.master.toLowerCase().includes(search.toLowerCase()) ||
        row.url.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="bg-white border border-gray-300 rounded text-[12px] font-sans shadow-sm">
            {/* Header */}
            <div className="px-4 py-2">
                <div className=" flex items-center justify-between bg-gray-100 px-3 py-1">

                    <h2 className="text-[14px] font-bold text-[#222] flex items-center justify-center">
                        All Masters
                    </h2>

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="bg-gray-100 text-gray-600 hover:opacity-70 px-2 py-1 rounded"
                    >
                        {collapsed
                            ? <ChevronDown size={14} strokeWidth={3} />
                            : <ChevronUp size={14} strokeWidth={3} />
                        }
                    </button>

                </div>
            </div>
            {/* Body */}
            {!collapsed && (
                <div>
                    {/* Search */}
                    <div className="px-8 py-2">
                        <div className="flex items-center  w-[200px] px-2  bg-white">
                            {/* <Search size={12} className="text-gray-400 mr-1" /> */}
                           
                            <SearchInput
                                type="text"
                                value={search}
                                onChange={(value: string) => {
                                    setSearch(value);
                                    
                                }}
                                className="h-[22px] w-[150px]   px-2 text-[12px] outline-none"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="px-10 pb-8">
                    <table className="w-full border-collapse ">
                        <thead >
                            <tr className="bg-[#2d2d2d] text-white  ">
                                <th className="text-left px-4 py-2 font-semibold w-[40%]">Master</th>
                                <th className="text-left px-4 py-2 font-semibold">URL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((row, index) => (
                                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="px-4 py-2 text-[#222]">{row.master}</td>
                                    <td className="px-4 py-2 text-[#444]">{row.url}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Masters;
// import React, { useMemo, useState } from "react";
// import   {Pagination} from "../../Components/Pagination"
// import { DropdownField } from "../../Components/DropdownField"
// import {SearchInput} from "../../Components/SearchInput"
// import ExportToExcel from "../../Components/ExportToExcel"
// type TableRow = {
//     requestNo: string;
//     functionName: string;
//     contractorName: string;
//     createdOn: string;
//     status: string;
//     approvedRejectBy: string;
//     approvedRejectDate: string;
//     pendingAt: string;
//     pendingFrom: string;
//     level: string | number;
// };

// const tableData: TableRow[] = [
//     {
//         requestNo: "LPHRI/IT/2026/Apr/6035",
//         functionName: "IT",
//         contractorName: "Test data",
//         createdOn: "09/04/2026 1:21 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "09/04/2026 2:17 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "09/04/2026 2:13 AM",
//         level: 4,
//     },
//     {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },
//      {
//         requestNo: "LPHRI/IT/2026/Apr/6036",
//         functionName: "IT",
//         contractorName: "Demo contractor",
//         createdOn: "10/04/2026 9:10 AM",
//         status: "Approved",
//         approvedRejectBy: "NFA CORP",
//         approvedRejectDate: "10/04/2026 10:05 AM",
//         pendingAt: "NFA CORP",
//         pendingFrom: "10/04/2026 9:40 AM",
//         level: 4,
//     },


 
// ];

// const CommonRequestTable = () => {
//     const [entries, setEntries] = useState(10);
//     const [search, setSearch] = useState("");
//     const [page, setPage] = useState(1);

    

//     const filteredData = useMemo(() => {
//         const filtered = tableData.filter((row) =>
//             Object.values(row).some((value) =>
//                 String(value).toLowerCase().includes(search.toLowerCase())
//             )
//         );
//         const start = (page - 1) * entries
//         const end = start + entries
//         return filtered.slice(start, end);
//     }, [search, entries, page]);

//     const totalPages = Math.ceil(
//         tableData.filter((row) =>
//             Object.values(row).some((value) =>
//                 String(value).toLowerCase().includes(search.toLowerCase())
//             )
//         ).length / entries
//     );

//     return (
//         <div className="w-full px-4">
//             <div className="overflow-x-auto overflow-y-hidden ">
//                 <div className="min-w-[1200px]">
//                     {/* Top Controls */}
//                     <div className="mb-2 flex items-center justify-between">

//                         <div className="flex items-center gap-2 text-[13px] text-[#333]">
//                             <span className=" text-[13px] text-black font-semibold">Show</span>
//                             <DropdownField
//                              label=""
//                                 value={String(entries)}
//                                 onChange={(value:string) => setEntries(Number(value))}
//                                    className={`h-[24px] w-[52px] border border-gray-400 bg-white px-1 text-[12px] outline-none`}
//                                 options={[
//                                     { label: "10", value: "10" },
//                                     { label: "25", value: "25" },
//                                     { label: "50", value: "50" },

//                                 ]}
//                             />
//                             <span className="text-[13px] text-black font-semibold ">entries</span>
//                         </div>


//                         <div className="flex flex-col items-end gap-4">
                        
//                             <ExportToExcel
//                                 data={tableData}
//                                 fileName="request-list"
//                                 sheetName="Requests"
//                                 buttonText="Export to Excel"
//                             />
                            

//                             <div className="flex items-center gap-2">
//                                 <label className="text-[13px]  text-black font-semibold ">Search:</label>
//                                 <SearchInput
//                                  type="text"
//                                 value={search}
//                                 onChange={(value:string) => setSearch(value)}
//                                className="h-[22px] w-[150px] border border-black bg-white px-2 text-[12px] outline-none focus:outline-none focus:border-black focus:ring-0"
//                                 />
                              
//                             </div>
//                         </div>
//                     </div>

//                     {/* Table */}
//                     <table className="w-full border-collapse text-left">
//                         <thead>
//                             <tr className="bg-[#3f3f3f] text-white">
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Request No.</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Function</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Contractor Name</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Created On</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Status</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Approved/Reject By</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Approved/Reject Date</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Pending At</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Pending From</th>
//                                 <th className="px-3 py-3 text-[11px] font-semibold">Level</th>
//                             </tr>
//                         </thead>

//                         <tbody className="bg-white ">
//                             {filteredData.map((row, index) => (
//                                 <tr
//                                     key={index}
//                                     className="border  border-[#d9d9d9] text-[11px] text-[#4a4a4a]"
//                                 >
//                                     <td className="px-3 py-4 font-semibold text-[#1a5fb4]">
//                                         {row.requestNo}
//                                     </td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4">{row.functionName}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4">{row.contractorName}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4 leading-4">{row.createdOn}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4">{row.status}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4">{row.approvedRejectBy}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4 leading-4">{row.approvedRejectDate}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4">{row.pendingAt}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4 leading-4">{row.pendingFrom}</td>
//                                     <td className="px-3 border  border-[#d9d9d9] py-4">{row.level}</td>
                                     
//                                 </tr>
//                             ))}

//                             {filteredData.length === 0 && (
//                                 <tr>
//                                     <td
//                                         colSpan={10}
//                                         className="px-3 py-6 text-center text-[12px] text-gray-500"
//                                     >
//                                         No data found
//                                     </td>
//                                 </tr>
//                             )}
                          
//                         </tbody>
//                         <div className="flex justify-center mt-4">
//                            <Pagination
//                             page={page}
//                             total={totalPages}
//                             onChange={(p:number) => setPage(p)}
//                            />
//                            </div>
//                     </table>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default CommonRequestTable;











import React, { useMemo, useState } from "react";

// import { DropdownField } from "../../Components/DropdownField";
// import { Pagination } from "../../Components/Pagination";
// import { SearchInput } from "../../Components/SearchInput";
// import ExportToExcel from "../../Components/ExportToExcel";

export type Column<T> = {
   header: React.ReactNode;
  accessor: keyof T|string;
  className?: string;
  
  render?: (row: T) => React.ReactNode;
};

type CommonTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  fileName?: string;
  sheetName?: string;
  
};

function CommonRequestTable<T extends Record<string, any>>({
  data,
  columns,
  fileName = "table-data",
  sheetName = "Sheet1",
}: CommonTableProps<T>) {
  const [entries, setEntries] = useState(10);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const searchedData = useMemo(() => {
    return data.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [data, search]);

  const filteredData = useMemo(() => {
    const start = (page - 1) * entries;
    return searchedData.slice(start, start + entries);
  }, [searchedData, page, entries]);

  //  const totalentries=searchedData.length;
  // const totalPages = Math.ceil(totalentries / entries);
  //  const start =totalentries===0?0:(page-1)*entries+1;
  //   const end = Math.min(page*entries, totalentries);

  return (
    <div className="w-full px-4">
      <div className="overflow-x-auto overflow-y-hidden">
        <div className="min-w-[1200px]">
          <div className="mb-2 flex items-center justify-between">
            {/* <div className="flex items-center gap-2 text-[13px]">
              <span className="font-semibold text-black">Show</span>

              <DropdownField
                label=""
                value={String(entries)}
                onChange={(value: string) => {
                  setEntries(Number(value));
                  setPage(1);
                }}
                className="h-[24px] w-[52px] border border-gray-400 bg-white px-1 text-[12px] outline-none"
                options={[
                  { label: "10", value: "10" },
                  { label: "25", value: "25" },
                  { label: "50", value: "50" },
                ]}
              />

              <span className="font-semibold text-black">entries</span>
            </div> */}

            <div className="flex flex-col items-end gap-4">
              {/* <ExportToExcel
                data={data}
                fileName={fileName}
                sheetName={sheetName}
                buttonText="Export to Excel"
              /> */}

             {/* <div className="flex items-center gap-2">
                <label className="text-[13px] font-semibold text-black">
                  Search:
                </label>

                 <SearchInput
                  type="text"
                  value={search}
                  onChange={(value: string) => {
                    setSearch(value);
                    setPage(1);
                  }}
                  className="h-[22px] w-[150px] border border-black bg-white px-2 text-[12px] outline-none"
                /> 
              </div>*/}
            </div>
          </div>

          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#3f3f3f] text-white">
                {columns.map((col) => (
                  <th
                    key={String(col.accessor)}
                    className="border border-[#d9d9d9] px-3 py-3 text-[11px] font-semibold"
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="bg-white">
              {filteredData.map((row, index) => (
                <tr
                  key={index}
                  className="text-[11px] text-[#4a4a4a]"
                >
                  {columns.map((col,colIndex) => (
                    <td
                      key={colIndex}
                      // key={String(col.accessor)}
                      className={`border border-[#d9d9d9] px-3 py-4 ${
                        col.className || ""
                      }`}
                    >
                      {/* {row[col.accessor]} */}
                       {col.render
            ? col.render(row)
            : row[col.accessor as keyof typeof row]}
                    </td>
                  ))}
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="border border-[#d9d9d9] px-3 py-6 text-center text-[12px] text-gray-500"
                  >
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
                      {/* <span className="mt-2">
                          Showing {totalPages === 0 ? 0 : start} to {end} of {totalentries} entries
                      </span> */}
                  </table>

          <div className="mt-2 flex justify-center">
            {/* <Pagination
              page={page}
              total={totalPages}
              onChange={(p: number) => setPage(p)}
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommonRequestTable;
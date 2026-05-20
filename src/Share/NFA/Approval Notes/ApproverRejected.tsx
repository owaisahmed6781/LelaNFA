

import React, { useMemo, useState } from "react";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import { ChevronUp, } from "lucide-react";
import { DropdownField } from "../../Components/DropdownField"
import { Pagination } from "../../Components/Pagination";
import { SearchInput } from "../../Components/SearchInput";
import ExportToExcel from "../../Components/ExportToExcel";
import CommonRequestTable, { Column } from "./RequestTable"

// const labelClass =
//     "mb-1 block text-[12px] font-semibold text-black";

type TableRow = {
    UniqID: string;
    FunctionName: string;
    Project: string;
    createdBy: string;
    RequestedOn: string;
    status: string;
    approverFields: string | number;
    approvedRejectBy: string;
    approvedRejectDate: string;

};

const columns: Column<TableRow>[] = [
    { header: "Request No", accessor: "UniqID", className: "font-semibold text-[#1a5fb4]" },

    { header: "Function", accessor: "FunctionName" },
    { header: "Project", accessor: "Project" },
    { header: "Created By", accessor: "createdBy" },
    { header: "Created On", accessor: "RequestedOn" },
    { header: "Status ", accessor: "status" },
    { header: "Level ", accessor: "approverFields" },
    { header: "Approved/Rejected By", accessor: "approvedRejectBy" },
    { header: "Approved/Rejected Date", accessor: "approvedRejectDate" },

];

const ApprovelRejected: React.FC<INfaProps> = ({ context, sp }) => {

    const [tableData, setTableData] = useState<TableRow[]>([])

    const [entries, setEntries] = useState(10);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const searchedData = useMemo(() => {
        return tableData.filter((row) =>
            Object.values(row).some((value) =>
                String(value).toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [tableData, search]);

    const filteredData = useMemo(() => {
        const start = (page - 1) * entries;
        return searchedData.slice(start, start + entries);
    }, [searchedData, page, entries]);

    const totalentries = searchedData.length;
    const totalPages = Math.ceil(totalentries / entries);
    const start = totalentries === 0 ? 0 : (page - 1) * entries + 1;
    const end = Math.min(page * entries, totalentries);






    React.useEffect(() => {
        fechingdata()
    }, [])



    const fechingdata = async () => {

        try {

            const responce = await sp.web.lists.getByTitle("DigitalApprovalNotes")
                .items.select(
                    "*",
                    "Author/Title",
                    "Author/EMail",
                ).expand("Author")()


            const mapping = responce.map((item:any) => ({

                UniqID: item.UniqID||"",
                FunctionName: item.FunctionName||"",
                Project: item.Project||"",
                createdBy: item.Author.Title || "",
                RequestedOn: item.RequestedOn||"",
                status: item.Status||"",
                approverFields: item.ApprovalLevel1?.Title||" ",
               
                approvedRejectBy: item.approvedRejectBy||"",
                approvedRejectDate: item.approvedRejectDate||"",

            }))
            setTableData(mapping)
        }
        catch (error) {
            console.log("Error fetching data", error);

        }


    }






    return (
        <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2  overflow-y-hidden ">
            {/* Header */}
            <div className="flex items-center justify-between border-b bg-gray-100 border-gray-300  px-3 py-1">
                <h2 className="text-[14px] font-bold text-[#222]  ">NFA  Approved/Rejected by MySelf </h2>

                <div className="flex items-center  text-black font-bold">


                    <button type="button" className="hover:opacity-70">
                        <ChevronUp size={14} strokeWidth={3} className="font-bold" />
                    </button>
                </div>
            </div>

            {/* Body */}
            <div className=" mt-3 ">
                <div className="flex flex-wrap   px-[100px]">

                </div>
                <div className="p-4">
                    <div className="flex flex-col items-end gap-4">

                        <ExportToExcel
                            headerColor="#3f3f3f"
                            data={tableData}
                            fileName="Approver_Rejected _Report"
                            sheetName="Approver_Rejected_Report"
                            buttonText="Export to Excel"
                        />



                        <div className="flex items-center justify-between gap-2 w-full">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-black">Show</span>

                                <DropdownField
                                    label=""
                                    value={String(entries)}
                                    onChange={(value: string) => {
                                        setEntries(Number(value));
                                        setPage(1);
                                    }}
                                    className="h-[24px] w-[50px] border border-gray-400 bg-white px-1 text-[12px] outline-none"
                                    options={[
                                        { label: "10", value: "10" },
                                        { label: "25", value: "25" },
                                        { label: "50", value: "50" },
                                    ]}
                                />

                                <span className="font-semibold text-black">entries</span>
                            </div>

                            <div className="flex items-center gap-2">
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
                            </div>
                        </div>
                    </div>
                    <CommonRequestTable
                        data={filteredData}
                        columns={columns}
                        fileName="request-list"
                        sheetName="Requests"

                    />
                    <div className="mt-2 flex justify-between items-center w-full">

                        <span className="mt-2  ">
                            Showing {totalPages === 0 ? 0 : start} to {end} of {totalentries} entries
                        </span>


                        <Pagination
                            page={page}
                            total={totalPages}
                            onChange={(p: number) => setPage(p)}

                        />

                    </div>

                </div>

            </div>
        </div>
    );
};

export default ApprovelRejected;
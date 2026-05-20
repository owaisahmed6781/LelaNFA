

import React, { useMemo, useState } from "react";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import { Plus, Minus, ChevronUp, CalendarDays } from "lucide-react";
import DatePickerField from "../../Components/Dateinput";
import { DropdownField } from "../../Components/DropdownField"
import CommonButton from "../../Components/CommonButton"
import CommonRequestTable, { Column } from "./RequestTable"
import { Pagination } from "../../Components/Pagination";
import { SearchInput } from "../../Components/SearchInput";
import ExportToExcel from "../../Components/ExportToExcel";


const labelClass =
    "mb-1 block text-[12px] font-semibold text-black";

type TableRow = {
    UniqID: string;
    SubjectMatter: string;
    FunctionName: string;
    createdBy: string;
    RequestedOn: string;
    statusOn: string;
    approvedAt: string;

    pendingAt: string;
    pendingFrom: string;
    Project: string;
    ApprovalAmount: string

};

const columns: Column<TableRow>[] = [
    { header: "NFA", accessor: "UniqID", className: "font-semibold text-[#1a5fb4]" },
    { header: "Subject", accessor: "SubjectMatter" },
    { header: "Function", accessor: "FunctionName" },
    { header: "Created By", accessor: "createdBy" },
    { header: "Created On", accessor: "RequestedOn" },
    { header: "Status On", accessor: "statusOn" },
    { header: "Approved At", accessor: "approvedAt" },
    { header: "Pending At", accessor: "pendingAt" },
    { header: "Pending From", accessor: "pendingFrom" },
    { header: "Project", accessor: "Project" },
    { header: "Package Cost", accessor: "ApprovalAmount" },
];

const ApprovelDetailed: React.FC<INfaProps> = ({ context, sp }) => {

    const [tableData, setTableData] = useState<TableRow[]>([])

    const [fromDate, setFromDate] = React.useState<string>("");
    const [toDate, setToDate] = React.useState<string>("");
    const [selectedFunction, setSelectedFunction] = React.useState<string>("");
    const [selectedStatus, setSelectedStatus] = React.useState<string>("");
    const [selectedProject, setSelectedProject] = React.useState<string>("");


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


            const mapping = responce.map((item: any) => ({

                UniqID: item.UniqID || "",
                SubjectMatter: item.SubjectMatter || "",
                FunctionName: item.FunctionName || "",
                createdBy: item.Author.Title || "",
                RequestedOn: item.RequestedOn || "",
                statusOn: item.Status || "",
                approvedAt: item.approvedAt || "",
                pendingAt: item.pendingAt || "",
                pendingFrom: item.pendingFrom || "",
             
                Project: item.Project || "",
                ApprovalAmount: item.ApprovalAmount || "",

             

            }))

            setTableData(mapping)
        }
        catch (error) {
            console.log("Error fetching data", error);

        }


    }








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





    return (
        <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2  overflow-y-hidden ">
            {/* Header */}
            <div className="flex items-center justify-between border-b bg-gray-100 border-gray-300  px-3 py-1">
                <h2 className="text-[14px] font-bold text-[#222]  ">Detailed  view for Approver</h2>

                <div className="flex items-center  text-black font-bold">


                    <button type="button" className="hover:opacity-70">
                        <ChevronUp size={14} strokeWidth={3} className="font-bold" />
                    </button>
                </div>
            </div>

            {/* Body */}
            <div className=" mt-3 ">
                <div className="flex flex-wrap   px-[100px]">

                    <div className="w-full  md:w-[48%]  px-4  ">
                        <label
                            // className="mb-1 block text-[12px] text-[#333]"
                            className={`${labelClass} `}>
                            From Date <span className="text-red-600">*</span>
                        </label>
                        <DatePickerField
                            label=" "
                            value={fromDate}
                            onChange={(value: string) => setFromDate(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"

                        />

                    </div>

                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            To Date <span className="text-red-600">*</span>
                        </label>
                        <DatePickerField
                            label=" "
                            value={toDate}
                            onChange={(value: string) => setToDate(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"


                        />
                    </div>




                    {/* Function */}
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Function<span className="text-red-600">*</span>
                        </label>
                        <DropdownField
                            label=""
                            value={selectedFunction}
                            onChange={(value: string) => setSelectedFunction(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                            options={[
                                { label: "-All-", value: "" },
                                { label: "Finance", value: "Finance" },
                                { label: "HR", value: "HR" },
                                { label: "IT", value: "IT" },
                            ]}
                        />
                    </div>

                    {/* Status */}
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Status<span className="text-red-600">*</span>
                        </label>
                        <DropdownField
                            label=""
                            value={selectedStatus}
                            onChange={(value: string) => setSelectedStatus(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                            options={[
                                { label: "-All-", value: "" },
                                { label: "Pending", value: "Pending" },
                                { label: "Rejected", value: "Rejected" },

                            ]}
                        />
                    </div>

                    {/* Project */}
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Project<span className="text-red-600">*</span>
                        </label>
                        <DropdownField
                            label=""
                            value={selectedProject}
                            onChange={(value: string) => setSelectedProject(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                            options={[
                                { label: "-All-", value: "" },
                                { label: "Project A", value: "ProjectA" },
                                { label: "Project B", value: "ProjectB" },

                            ]}
                        />
                    </div>

                    {/* Search Button */}
                    <div className="w-full md:w-[48%]  pb-8 pr-2 flex justify-end">

                        <CommonButton

                            text="Search..."
                            variant="Search"
                            onClick={() => alert("Search")}
                            className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

                        />

                    </div>

                </div>
                <div className="p-4">

                    <div className="flex flex-col items-end gap-4">

                        <ExportToExcel
                            headerColor="#3f3f3f"
                            data={tableData}
                            fileName="Approver_Detailed_Report"
                            sheetName="Approver_Detailed_Report"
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

export default ApprovelDetailed;


import *as  React  from "react";

import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import { ChevronUp, } from "lucide-react";
import DatePickerField from "../../Components/Dateinput";
import { DropdownField } from "../../Components/DropdownField"
import CommonButton from "../../Components/CommonButton"
import CommonRequestTable, { Column } from "../Approval Notes/RequestTable"
import  { useMemo, useState } from "react";
import { Pagination } from "../../Components/Pagination";
import { SearchInput } from "../../Components/SearchInput";
// import ExportToExcel from "../../Components/ExportToExcel";


const labelClass =
    "mb-1 block text-[12px] font-semibold text-black";

type TableRow = {
    Id: number;
    UniqID: string;
    SubjectMatter: string;
    FunctionName: string;
    createdBy: string;
    RequestedOn: string;
    status: string;
    approvedRejectedon: string;
    level: string | number;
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
    { header: "Status ", accessor: "status" },
    { header: "Approved Rejected On", accessor: "approvedRejectedon" },
    { header: "Pending At", accessor: "pendingAt" },
    { header: "Pending From", accessor: "pendingFrom" },
    { header: "Level", accessor: "approver1" },
    { header: "Project", accessor: "Project" },
    { header: "Package Cost", accessor: "ApprovalAmount" },
];

const DetailView: React.FC<INfaProps> = ({ context, sp }) => {

 const [tableData, setTableData] = useState<TableRow[]>([])

    const [fromDate, setFromDate] = React.useState<string>("");
    const [toDate, setToDate] = React.useState<string>("");
    const [selectedFunction, setSelectedFunction] = React.useState<string>("");
    const [selectedStatus, setSelectedStatus] = React.useState<string>("");
    const [selectedProject, setSelectedProject] = React.useState<string>("");




    // const tableData = [
    //     {
    //         NFA: "LPHRI/IT/2026/Apr/6036",
    //         subject: "Demo Subject",
    //         function: "IT software",
    //         createdBy: "Demo User",
    //         createdOn: "10/04/2026 9:10 AM",
    //         status: "10/04/2026 10:05 AM",
    //         approvedRejectedon: "10/04/2026 10:05 AM",
    //         pendingAt: "NFA CORP",
    //         pendingFrom: "10/04/2026 9:40 AM",
    //         level: "4",
    //         Project: "Demo Project",
    //         PackageCost: "$1000",
    //     },

    //     {
    //         NFA: "LPHRI/IT/2026/Apr/6036",
    //         subject: "Demo Subject",
    //         function: "IT",
    //         createdBy: "Demo User",
    //         createdOn: "10/04/2026 9:10 AM",
    //         status: "10/04/2026 10:05 AM",
    //         approvedRejectedon: "10/04/2026 10:05 AM",
    //         pendingAt: "NFA CORP",
    //         pendingFrom: "10/04/2026 9:40 AM",
    //         level: "4",
    //         Project: "Demo Project",
    //         PackageCost: "$1000",
    //     },
    //     {
    //         NFA: "LPHRI/IT/2026/Apr/6036",
    //         subject: "Demo Subject",
    //         function: "IT",
    //         createdBy: "Demo User",
    //         createdOn: "10/04/2026 9:10 AM",
    //         status: "10/04/2026 10:05 AM",
    //         approvedRejectedon: "10/04/2026 10:05 AM",
    //         pendingAt: "NFA CORP",
    //         pendingFrom: "10/04/2026 9:40 AM",
    //         level: "4",
    //         Project: "Demo Project",
    //         PackageCost: "$1000",
    //     },


    // ]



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
    
    
           "ApprovalLevel1/Title",
        // "ApprovalLevel2/Title",
        // "ApprovalLevel3/Title",
        // "ApprovalLevel4/Title",
        // "ApprovalLevel5/Title",
        // "ApprovalLevel6/Title",
        // "ApprovalLevel7/Title",
        // "ApprovalLevel8/Title",
        // "ApprovalLevel9/Title",
        // "ApprovalLevel10/Title",
        // "ApprovalLevel11/Title",
        // "ApprovalLevel12/Title",
            ).expand(
            
              "Author",
    
             "ApprovalLevel1",
            // "ApprovalLevel2",
            // "ApprovalLevel3",
            // "ApprovalLevel4",
            // "ApprovalLevel5",
            // "ApprovalLevel6",
            // "ApprovalLevel7",
            // "ApprovalLevel8",
            // "ApprovalLevel9",
            // "ApprovalLevel10",
            // "ApprovalLevel11",
            // "ApprovalLevel12",
            )()
    
    
    
    
          const mapping = responce.map((item: any) => ({
            Id: item.Id,
            UniqID: item.UniqID || "",
            SubjectMatter: item.SubjectMatter || "",
            FunctionName: item.FunctionName || "",
            createdBy: item.Author.Title || "",
            status: item.Status||"",
            RequestedOn: item.RequestedOn || "",
            PendingForm: item.PendingForm || "",
            AgingDays: item.AgingDays || "",
            level: item.level || "",
            Project: item.Project || "",
            ApprovalAmount: item.ApprovalAmount || "",
    
          approver1: item.ApprovalLevel1?.Title || "",
    // approver2: item.ApprovalLevel2?.Title || "",
    // approver3: item.ApprovalLevel3?.Title || "",
    // approver4: item.ApprovalLevel4?.Title || "",
    // approver5: item.ApprovalLevel5?.Title || "",
    // approver6: item.ApprovalLevel6?.Title || "",
    // approver7: item.ApprovalLevel7?.Title || "",
    // approver8: item.ApprovalLevel8?.Title || "",
    // approver9: item.ApprovalLevel9?.Title || "",
    // approver10: item.ApprovalLevel10?.Title || "",
    // approver11: item.ApprovalLevel11?.Title || "",
    // approver12: item.ApprovalLevel12?.Title || "",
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
                <h2 className="text-[14px] font-bold text-[#222]  ">Detailed  View </h2>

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

                        {/* <ExportToExcel
                            data={tableData}
                            fileName="Detailed_View_Report"
                            sheetName="Detailed_View_Report"
                            buttonText="Export to Excel"
                        /> */}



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

export default DetailView;
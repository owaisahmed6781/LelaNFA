

import * as React from "react";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps"

import DatePickerField from "../../Components/Dateinput";
import { DropdownField } from "../../Components/DropdownField"
import CommonButton from "../../Components/CommonButton"
import ExportToExcel from "../../Components/ExportToExcel";
import { Column, CommonTable } from "./CommonTable"
import { NumberInput } from "../../Components/NumberInput";




const labelClass =
    "mb-1 block text-[12px] font-semibold text-black";

type TableRow = {
    nfano: string;
    subjectmatter: string;
    function: string;
    project: string;
    contractorvender: string;
    packagecost: string;
    budgetedamount: string;
    status: string;
    createdby: string;
    createdon: string;



};

type CommonTableProps<T> = {
    data: T[];
    columns: Column<T>[];
    fileName?: string;
    sheetName?: string;
};

const columns: Column<TableRow>[] = [
    { header: "NFA No", accessor: "nfano", },
    { header: "Subject/Matter", accessor: "subjectmatter" },
    { header: "Function", accessor: "function" },
    { header: "Project", accessor: "project" },
    { header: "Contractor/Vendor", accessor: "contractorvender" },
    { header: "Package Awarded Cost", accessor: "packagecost" },
    { header: "Budgeted Amount", accessor: "budgetedamount" },
    { header: "Status", accessor: "status" },
    { header: "Created By", accessor: "createdby" },
    { header: "Created On", accessor: "createdon" },
];

const GenericReport: React.FC<INfaProps> = ({ context, sp },) => {


    const [fromDate, setFromDate] = React.useState<string>("");
    const [toDate, setToDate] = React.useState<string>("");
    const [selectedFunction, setSelectedFunction] = React.useState<string>("");
    const [contractor, setContractor] = React.useState<string>("");
    const [project, setProject] = React.useState<string>("");


    const tableData: TableRow[] = [
        {
            nfano: "NFA-001",
            subjectmatter: "Project Approval",
            function: "Admin",
            project: "User",
            contractorvender: "Manager",
            packagecost: "5000",
            budgetedamount: "5000",
            status: "Approved",
            createdby: "John Doe",
            createdon: "2023-01-01",
        },

        {
            nfano: "NFA-001",
            subjectmatter: "Project Approval",
            function: "Admin",
            project: "User",
            contractorvender: "Manager",
            packagecost: "5000",
            budgetedamount: "5000",
            status: "Approved",
            createdby: "John Doe",
            createdon: "2023-01-01",
        },



    ]


    return (
        <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2  overflow-y-hidden ">
            {/* Header */}
            <div className="flex items-center justify-center  px-3 py-1">
                <h2 className="text-[14px] text-[#1a5fb4]  ">NFA Generic Report</h2>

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
                            Function Name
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





                </div>
                <div className="flex  px-[100px] " >
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Project
                        </label>
                        <DropdownField
                            label=""
                            value={project}
                            onChange={(value: string) => setProject(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                            options={[
                                { label: "-All-", value: "" },
                                { label: "Project A", value: "Project A" },
                                { label: "Project B", value: "Project B" },
                                { label: "Project C", value: "Project C" },
                            ]}
                        />
                    </div>
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Contractor/Vender
                        </label>
                        <DropdownField
                            label=""
                            value={contractor}
                            onChange={(value: string) => setContractor(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                            options={[
                                { label: "-All-", value: "" },
                                { label: "Contractor X", value: "Contractor X" },
                                { label: "Vendor Y", value: "Vendor Y" },
                                { label: "Supplier Z", value: "Supplier Z" },
                            ]}
                        />
                    </div>
                </div>
                <div className="flex  px-[100px] " >
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Package Cost From
                        </label>
                        <NumberInput
                            label=""
                            value={project}
                            onChange={(value: string) => setProject(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"

                        />
                    </div>
                    <div className="w-full md:w-[48%] px-4">
                        <label className={`${labelClass} `}>
                            Package Cost To
                        </label>
                        <NumberInput
                            label=""
                            value={project}
                            onChange={(value: string) => setProject(value)}
                            className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"

                        />
                    </div>
                </div>

                <div className="w-full md:w-[48%] gap-4 pb-8 pr-2 flex justify-center mt-4">

                    <CommonButton

                        text="Search"
                        variant="Search"
                        onClick={() => alert("Search")}
                        className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

                    />

                    <CommonButton

                        text="Reset"
                        variant="Reset"
                        onClick={() => alert("Reset")}
                        className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black  "

                    />


                </div>
                <div className=" px-[100px]">
                    <div className=" flex justify-end ">
                        <ExportToExcel
                        headerColor="#2e82b4"
                            data={tableData}
                            fileName="Generic_Report"
                            sheetName="Generic_Report"
                            buttonText="Export to Excel"
                            className=" mb-0 ml-auto"

                        />
                    </div>
                    <CommonTable
                        columns={columns}
                        data={tableData}

                    />

                </div>

            </div>
        </div>
    );
};

export default GenericReport;
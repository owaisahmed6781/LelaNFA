

import * as React from "react";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps"

import DatePickerField from "../../Components/Dateinput";
import { DropdownField } from "../../Components/DropdownField"
import CommonButton from "../../Components/CommonButton"

import {Column, CommonTable} from "./CommonTable"




const labelClass =
    "mb-1 block text-[12px] font-semibold text-black";

type TableRow = {
   approvedName: string;
    noofpendingtasks: string;
    status: string;
   

};

const columns:Column<TableRow>[] = [
  { header: "Approved Name", accessor: "approvedName", headerClassName: " border border-[#b7b7b7] font-semibold  text-center  text-white" },
  { header: "No of Pending Tasks", accessor: "noofpendingtasks", headerClassName: " border border-[#b7b7b7] font-semibold   text-center  text-white" },
  { header: "Status", accessor: "status", headerClassName: " border border-[#b7b7b7] font-semibold   text-center  text-white" },


];

const ApproverReport: React.FC<INfaProps> = ({ context, sp }) => {


    const [fromDate, setFromDate] = React.useState<string>("");
    const [toDate, setToDate] = React.useState<string>("");
    const [selectedFunction, setSelectedFunction] = React.useState<string>("");


    const tableData: TableRow[] = [
        {
            approvedName: "Arsh",
            noofpendingtasks: "Admin",
            status: "User",
        },
        {

            approvedName: "Arsh",
            noofpendingtasks: "Admin",
            status: "User",

        }

    ]


    return (
        <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2  overflow-y-hidden ">
            {/* Header */}
            <div className="flex items-center justify-center  px-3 py-1">
                <h2 className="text-[14px] text-[#1a5fb4]  "> Approver wise pendency report</h2>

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
                            Status<span className="text-red-600">*</span>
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

                <div className="w-full md:w-[55%] gap-4 pb-8   flex justify-center">

                    <CommonButton

                        text="Get Pendency Report"
                        variant="Get Pendency Report"
                        onClick={() => alert("Get Pendency Report")}
                        className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

                    />

                    <CommonButton

                        text="Reset"
                        variant="Reset"
                        onClick={() => alert("Reset")}
                        className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

                    />


                </div>
                <div className=" px-[100px] ">
               
                    <CommonTable
                        columns={columns}
                        data={tableData}
                       
                     
                    />

                </div>

            </div>
        </div>
    );
};

export default ApproverReport;
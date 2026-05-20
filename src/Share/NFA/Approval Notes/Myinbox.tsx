import * as React from "react";
import { useMemo, useState } from "react";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import CommonRequestTable, { Column } from "./RequestTable"
import { Pagination } from "../../Components/Pagination";
import { SearchInput } from "../../Components/SearchInput";
import ExportToExcel from "../../Components/ExportToExcel";
import { DropdownField } from "../../Components/DropdownField"
import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

type TableRow = {
  Id: number;
  UniqID: string;
  SubjectMatter: string;
  FunctionName: string;
  Initiator: string;
  RequestedOn: string;
  PendingForm: string;
  AgingDays: string;

  Project: string;
  ApprovalAmount: string;
  Action?: string;
  level: string | number;
  approver1?: string;
  approver2?: string;
  approver3?: string;
  approver4?: string;
  approver5?: string;
  approver6?: string;
  approver7?: string;
  approver8?: string;
  approver9?: string;
  approver10?: string;
  approver11?: string;
  approver12?: string;




};

const Myinbox: React.FC<INfaProps> = ({ context, sp }) => {

  const columns: Column<TableRow>[] = [

    {
      header: (
        "Pending tasks"
      ),
      accessor: "Pending tasks",
      render: (row: any) => (
        <span
          className="text-[#1a5fb4] underline cursor-pointer font-semibold"
          // className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs cursor-pointer"
          onClick={() => navigate(`/approveInboxView/${row.UniqID}`)}
        >
          {row.UniqID}
        </span>
      ),
    },

    // { header: "Pending tasks", accessor: "UniqID", className: "font-semibold text-[#1a5fb4]" },
    // {


    { header: "Subject", accessor: "SubjectMatter" },
    { header: "Function ", accessor: "FunctionName" },
    { header: "Initiator ", accessor: "Initiator" },
    { header: "Created Date", accessor: "RequestedOn" },
    { header: "Pending Form", accessor: "PendingForm" },
    { header: "Aging (Days)", accessor: "AgingDays" },
    { header: "Level", accessor: "level" },
    // { header: "Level", accessor: "currentApprover" },

    { header: "Project ", accessor: "Project" },

    { header: "Amount ", accessor: "ApprovalAmount" },
    // {
    //   header: (
    //     "Action"
    //   ),
    //   accessor: "Action",
    //   render: (row: any) => (
    //     <button
    //       className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs cursor-pointer"
    //       onClick={() => navigate(`/viewApproveInbox/${row.UniqID}`)}
    //     >
    //       <Eye size={18} />
    //     </button>
    //   ),
    // },
  ];
    const columnsQuery: Column<TableRow>[] = [

    {
      header: (
        "Pending tasks"
      ),
      accessor: "Pending tasks",
      render: (row: any) => (
        <span
          className="text-[#1a5fb4] underline cursor-pointer font-semibold"
          onClick={() => navigate(`/respondQueryView/${row.UniqID}`)}
        >
          {row.UniqID}
        </span>
      ),
    },

    

    { header: "Subject", accessor: "SubjectMatter" },
    { header: "Function ", accessor: "FunctionName" },
    { header: "Query By ", accessor: "Initiator" },
    { header: "Query On", accessor: "RequestedOn" },
    { header: "Pending Form", accessor: "PendingForm" },
    { header: "Aging (Days)", accessor: "AgingDays" },
    { header: "Level", accessor: "level" },
    // { header: "Level", accessor: "currentApprover" },
    { header: "Project ", accessor: "Project" },
    { header: "Amount ", accessor: "ApprovalAmount" },

  ];





  const navigate = useNavigate();
  const [tableData, setTableData] = useState<TableRow[]>([])

  const [approversearch, setApproverSearch] = useState("");
  const [approverPage, setApproverPage] = useState(1);
  const [entries, setEntries] = useState(10);

  const [querysearch, setQuerySearch] = useState("");
  const [queryPage, setQueryPage] = useState(1);
  const [queryentries, setQueryEntries] = useState(10);


  React.useEffect(() => {
    fechingdata()
  }, [])




  

  const fechingdata = async () => {

    try {

      const responce = await sp.web.lists.getByTitle("DigitalApprovalNotes")
        .items.select(
          // "*",

          "Id",
          "UniqID",
          "SubjectMatter",
          "FunctionName",
          "RequestedOn",
                "Project",
          "ApprovalAmount",
            "Status",
          
          // "PendingForm",
          // "AgingDays",
  
          // "CurrentLevel",
          "Author/Title",
          // "Author/EMail",


          "ApprovalLevel1/Title",
          "ApprovalLevel2/Title",
          "ApprovalLevel3/Title",
          "ApprovalLevel4/Title",
          "ApprovalLevel5/Title",
          "ApprovalLevel6/Title",
          "ApprovalLevel7/Title",
          "ApprovalLevel8/Title",
          "ApprovalLevel9/Title",
          "ApprovalLevel10/Title",
          "ApprovalLevel11/Title",
        //  "ApprovalLevel12/Title",
        ).expand(

          "Author",
          "ApprovalLevel1",
          "ApprovalLevel2",
          "ApprovalLevel3",
          "ApprovalLevel4",
          "ApprovalLevel5",
          "ApprovalLevel6",
          "ApprovalLevel7",
          "ApprovalLevel8",
          "ApprovalLevel9",
          "ApprovalLevel10",
          "ApprovalLevel11",
          // "ApprovalLevel12"
        )()


      const mapping = responce.map((item:any) => {

        const approver = [
          item.ApprovalLevel1?.Title,
          item.ApprovalLevel2?.Title,
          item.ApprovalLevel3?.Title,
          item.ApprovalLevel4?.Title,
          item.ApprovalLevel5?.Title,
          item.ApprovalLevel6?.Title,
          item.ApprovalLevel7?.Title,
          item.ApprovalLevel8?.Title,
          item.ApprovalLevel9?.Title,
          item.ApprovalLevel10?.Title,
          item.ApprovalLevel11?.Title,
         item.ApprovalLevel12?.Title,
        ];

        let currentLevel = 0;

        let currentApprover = "";



        for (let i = 0; i < approver.length; i++) {
          if (approver[i] && item.Status === "Pending") {
            currentLevel = 1 + i
            currentApprover = approver[i]
            break;
          }
        }

        return {
          Id: item.Id,
          UniqID: item.UniqID || "",
          SubjectMatter: item.SubjectMatter || "",
          FunctionName: item.FunctionName || "",
          Initiator: item.Author?.Title || "",
          RequestedOn: item.RequestedOn || "",
          PendingForm: item.PendingForm || "",
          AgingDays: item.AgingDays || "",
          level: currentLevel,
          currentApprover: currentApprover,
          Project: item.Project || "",
          ApprovalAmount: item.ApprovalAmount || "",
       



        };
      });


      setTableData(mapping)
    }
    catch (error) {
      console.log("Error fetching data", error);

    }


  }




  const approverinbox = useMemo(() => {
    return tableData.filter((row) =>
      Object.values(row).some((value) =>
        
        String(value).toLowerCase().includes(approversearch.toLowerCase())

      )
    );
  }, [tableData, approversearch,]);



  const approverfiltered = useMemo(() => {
    const start = (approverPage - 1) * entries;
    return approverinbox.slice(start, start + entries);
  }, [approverinbox, approverPage, entries]);



  const totalentries = approverinbox.length;
  const totalPages = Math.ceil(totalentries / entries);
  const start = totalentries === 0 ? 0 : (approverPage - 1) * entries + 1;
  const end = Math.min(approverPage * entries, totalentries);


  const queryinbox = useMemo(() => {
    return tableData.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(querysearch.toLowerCase())

      )
    );
  }, [tableData, querysearch,]);




  const queryfiltered = useMemo(() => {
    const querystart = (queryPage - 1) * queryentries;
    return queryinbox.slice(querystart, querystart + queryentries);
  }, [queryinbox, queryPage, queryentries]);



  const querytotalentries = queryinbox.length;
  const querytotalPages = Math.ceil(querytotalentries / queryentries);
  const querystart = querytotalentries === 0 ? 0 : (queryPage - 1) * queryentries + 1;
  const queryend = Math.min(queryPage * queryentries, querytotalentries);









  return (
    <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2  ">
      {/* Header */}
      <div className="flex items-center justify-center border-b bg-gray-100 border-gray-300  px-3 py-1">
        <h2 className="text-[14px] text-[#1a5fb4]  ">Approver inbox</h2>
      </div>

      {/* Body */}
      <div className=" mt-3 ">
        <div className="p-4">
          <div className="flex flex-col items-end gap-4">

            <ExportToExcel
              headerColor="#3f3f3f"
              data={approverinbox}
              fileName="Approver_inbox"
              sheetName="Approver_inbox"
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
                    setApproverPage(1);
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
                  value={approversearch}
                  onChange={(value: string) => {
                    setApproverSearch(value);
                    setApproverPage(1);
                  }}
                  className="h-[22px] w-[150px] border border-black bg-white px-2 text-[12px] outline-none"
                />
              </div>
            </div>
          </div>

          <CommonRequestTable

            data={approverfiltered}
            columns={columns}
            fileName="Approver_inbox"
            sheetName="Approver_inbox"
          />
          <div className="mt-2 flex justify-between items-center w-full">

            <span className="mt-2  ">
              Showing {totalPages === 0 ? 0 : start} to {end} of {totalentries} entries
            </span>


            <Pagination
              page={approverPage}
              total={totalPages}
              onChange={(p: number) => setApproverPage(p)}

            />

          </div>

        </div>

      </div>

      <div className="flex items-center justify-center border-b bg-gray-100 border-gray-300  px-3 py-1">
        <h2 className="text-[14px] text-[#1a5fb4]  ">Query inbox</h2>
      </div>


      <div className=" mt-3 ">
        <div className="p-4">

          <div className="flex flex-col items-end gap-4">

            <ExportToExcel
              headerColor="#3f3f3f"
              data={queryinbox}
              fileName="Query_inbox"
              sheetName="Query_inbox"
              buttonText="Export to Excel"
            />



            <div className="flex items-center justify-between gap-2 w-full">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-black">Show</span>

                <DropdownField
                  label=""
                  value={String(queryentries)}
                  onChange={(value: string) => {
                    setQueryEntries(Number(value));
                    setQueryPage(1);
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
                  value={querysearch}
                  onChange={(value: string) => {
                    setQuerySearch(value);
                    setQueryPage(1)
                  }}
                  className="h-[22px] w-[150px] border border-black bg-white px-2 text-[12px] outline-none"
                />
              </div>
            </div>
          </div>
          <CommonRequestTable
            data={queryfiltered}
            columns={columnsQuery}
            fileName="Query_inbox"
            sheetName="Query_inbox"
          />

          <div className="mt-2 flex justify-between items-center w-full">

            <span className="mt-2  ">
              Showing {querytotalPages === 0 ? 0 : querystart} to {queryend} of {querytotalentries} entries
            </span>


            <Pagination
              page={queryPage}
              total={querytotalPages}
              onChange={(p: number) => setQueryPage(p)}

            />

          </div>



        </div>

      </div>
    </div>
  );
}
export default Myinbox
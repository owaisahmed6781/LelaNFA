


import React from "react";
import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { INfaProps } from "../../../webparts/nfa/components/INfaProps";





type TableRow = {
  Id: number;
  UniqID: string;
  Initiator?: string;

  BudgetedNonBudgted: string;
  HeadSubHead: string;

  RequestedOn: string;

  FunctionName: string;
  Project?: string;
  ProjectSubEntity: string;
  SubjectMatter: string;
  BriefDesc: string;
  Chronology: string;

  CommercialProposal: string;
  PaymentTerms: string;
  LiquidatedDamage: string;
  ContractPerformance: string;
  DefectLibilityPeriod: string;
  WorkCompletionPeriod: string;
  BudgetDetails: string;

  packageAwardedCost: string; //packageAwardedCost
  Budget: string;
  capexSerialNo: string;  //capexSerialNo
  RecommendationJust: string;
  ContractorName: string;
  WorkflowHistory: string;



  approver1?: string;
  approver2?: string;
  approver3?: string;
  approver4?: string;
  approver5?: string;
  approver6?: string;

};










const ViewRespondQuery: React.FC<INfaProps> = ({ context, sp }) => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<TableRow[]>([]);
  const [attachmentsFetch, setAttachmentsfetch] = useState<any[]>([]);




  React.useEffect(() => {
    void fechingdata()
  }, [id])




  const loadAttachments = async (uniqId: string) => {
    try {

      const getFile = await sp.web.lists.getByTitle("NFADocs")
        .items
        .select(
          "Id",
          "Title",
          "UniqNo",
          "AttachmentFiles"
        )
        .expand("AttachmentFiles",)
        .filter(`UniqNo eq '${uniqId}'`)();

      let attachmentsList: any[] = []

      getFile.forEach((item: any) => {
        if (item.AttachmentFiles?.length > 0) {
          attachmentsList = [
            ...attachmentsList,
            ...item.AttachmentFiles
          ]
        }
      })

      console.log("attachmentsList", attachmentsList);
      console.log("AttachmentFiles?.lenght:", getFile);
      setAttachmentsfetch(attachmentsList);
    } catch (error) {
      console.error("Error fetching attachments:", error);
    }
  }




  const fechingdata = async () => {
    try {

      console.log("Route ID:", id);

      const response = await sp.web.lists
        .getByTitle("DigitalApprovalNotes")
        .items
        .select(
          // "*",
          "Id",
          "UniqID",
          "BudgetedNonBudgted",
          "HeadSubHead",
          "RequestedOn",
          "FunctionName",
          "Project",
          "ProjectSubEntity",
          "SubjectMatter",
          "BriefDesc",
          "Chronology",
          "CommercialProposal",
          "PaymentTerms",
          "LiquidatedDamage",
          "ContractPerformance",
          "DefectLibilityPeriod",



          "WorkCompletionPeriod",
          "BudgetDetails",
          "ApprovalAmount",
          "Budget",
          "BudgetLines",

          "RecommendationJust",
          "ContractorName",
          "WorkflowHistory",




          "Author/Title",
          "Author/EMail",

          "ApprovalLevel1/Title",
          "ApprovalLevel2/Title",
          "ApprovalLevel3/Title",
          "ApprovalLevel4/Title",
          "ApprovalLevel5/Title",
          "ApprovalLevel6/Title",
          // "Status",

        )

        .expand("Author",
          "ApprovalLevel1",
          "ApprovalLevel2",
          "ApprovalLevel3",
          "ApprovalLevel4",
          "ApprovalLevel5",
          "ApprovalLevel6"
        )
        .filter(`UniqID eq '${id}'`)();



      if (response.length === 0) {
        console.log("No Data Found");
        return;
      }

      const mapping: TableRow[] = response.map((item: any) => ({
        Id: item.Id,
        UniqID: item.UniqID || "",
        Initiator: item.Author.Title || "",
        BudgetedNonBudgted: item.BudgetedNonBudgted || "",
        HeadSubHead: item.HeadSubHead || "",
        RequestedOn: item.RequestedOn || "",

        FunctionName: item.FunctionName || "",
        Project: item.Project || "",
        ProjectSubEntity: item.Project || "",
        SubjectMatter: item.SubjectMatter || "",
        BriefDesc: item.BriefDesc || "",
        Chronology: item.Chronology || "",

        CommercialProposal: item.CommercialProposal || "",
        PaymentTerms: item.PaymentTerms || "",
        LiquidatedDamage: item.LiquidatedDamage || "",
        ContractPerformance: item.ContractPerformance || "",
        DefectLibilityPeriod: item.DefectLibilityPeriod || "",

        WorkCompletionPeriod: item.WorkCompletionPeriod || "",
        BudgetDetails: item.BudgetDetails || "",

        packageAwardedCost: item.ApprovalAmount || "",
        Budget: item.Budget || "",

        capexSerialNo: item.BudgetLines || "",
        RecommendationJust: item.RecommendationJust || "",
        ContractorName: item.ContractorName || "",
        WorkflowHistory: item.WorkflowHistory || "",

        approver1: item.ApprovalLevel1?.Title || "",
        approver1Email: item.ApprovalLevel1?.EMail || "",


        approver2: item.ApprovalLevel2?.Title || "",

        approver3: item.ApprovalLevel3?.Title || "",
        approver4: item.ApprovalLevel4?.Title || "",
        approver5: item.ApprovalLevel5?.Title || "",
        approver6: item.ApprovalLevel6?.Title || "",
      }));

      if (response.length > 0) {

        const itemId = response[0].UniqID;

        loadAttachments(itemId);
      }
      setData(mapping);

    } catch (error) {
      console.log("Error fetching data", error);
    }
  };




  return (
    <div className="min-h-screen bg-[#f3f3f3] p-5 text-[12px] font-sans text-[#222]">

      {/* Header */}
      <div className="mb-5 text-center">
        <h2 className="text-[22px] font-semibold text-[#2b5c9b]">
          View & Respond Query  {data[0]?.UniqID || ""}
        </h2>
      </div>

      {/* Workflow Steps */}
      <div className="mb-5 flex items-center gap-3 overflow-x-auto">


        {[

          {
            label: `Initiator : ${data[0]?.Initiator}`,
            active: true,
          },
          {
            label: `Level-1 ${data[0]?.approver1}`,
            Pending: true,
          },
          {
            label: `Level-2 ${data[0]?.approver2}`,
            active: false,
          },
          {
            label: `Level-3 ${data[0]?.approver3}`,
            active: false,
          },
          {
            label: `Level-4 ${data[0]?.approver4}`,
            active: false,
          },



        ]

          .map((step, index) => (
            <div
              key={index}
              className={`relative flex h-[40px] min-w-[180px] items-center justify-center px-5 text-white font-semibold
            ${step.active
                  ? "bg-[#39b54a]"
                  : step.Pending
                    ? "bg-[#d4af37]"
                    : "bg-[#cfcfcf]"
                }`}
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)",
              }}
            >
              {step.label}
            </div>
          ))}
      </div>

      {/* Main Layout */}
      <div className="flex flex-col gap-5 lg:flex-row">

        {/* LEFT SIDE */}
        <div className="flex-1 space-y-3">

          {/* Row */}
          <div className="flex border border-gray-400 bg-white">
            <div className="w-1/2 border-r border-gray-400 p-2">
              <label className="font-bold">Request No.</label>
              <p> {data[0]?.UniqID || "NA"}</p>
            </div>

            <div className="w-1/2 p-2">
              <label className="font-bold">Initiated By</label>
              <p> {data[0]?.Initiator || "NA"}</p>
            </div>
          </div>

          {/* Row */}
          <div className="flex border border-gray-400 bg-white">
            <div className="w-1/2 border-r border-gray-400 p-2">
              <label className="font-bold">
                Budgeted / Non Budgeted
              </label>

              <p>{data[0]?.BudgetedNonBudgted || "NA"}</p>
            </div>

            <div className="w-1/2 p-2">
              <label className="font-bold">Head/Sub-Head</label>
              <p>{data[0]?.HeadSubHead || "NA"}</p>
            </div>
          </div>

          {/* Single Box */}
          <div className="border border-gray-400 bg-white p-2">
            <label className="font-bold">Initiated On</label>
            <p>{data[0]?.RequestedOn || "NA"}</p>
          </div>

          {/* Row */}
          <div className="flex border border-gray-400 bg-white">
            <div className="w-1/2 border-r border-gray-400 p-2">
              <label className="font-bold">
                Originator Department
              </label>

              <p>  {data[0]?.FunctionName || "NA"}</p>
            </div>

            <div className="w-1/2 p-2">
              <label className="font-bold">Project</label>

              <p>
                {data[0]?.Project || "NA"}
              </p>
            </div>
          </div>
          <div className="border border-gray-400 bg-white p-2">
            <label className="font-bold">
              Project Sub-Entity
            </label>

            <p>{data[0]?.ProjectSubEntity || "NA"}</p>
          </div>


          {/* Subject */}
          <div className="border border-gray-400 bg-white p-2">
            <label className="font-bold">
              Reference / Subject
            </label>

            <p>{data[0]?.SubjectMatter || "NA"}</p>
          </div>

          {/* Text Areas */}
      
          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">

              Introduction / Preamble / Background

            </label>

            <div className="mt-2 min-h-[100px]" >
              {data[0]?.BriefDesc || "NA"}
            </div>
          </div>

          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">
              Chronology

            </label>

            <div className="mt-2 min-h-[100px]" >
              {data[0]?.Chronology || "NA"}
            </div>
          </div>



          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">
              Commercial Proposal/s

            </label>

            <div className="mt-2 min-h-[100px]" >
              {data[0]?.CommercialProposal || "NA"}
            </div>
          </div>




          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">
              Payment Terms

            </label>

            <div className="mt-2 min-h-[100px]" >
              {data[0]?.PaymentTerms || "NA"}
            </div>
          </div>


          {/* 
          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">
            Recommendation with justification
            </label>

            <div className="mt-2 min-h-[100px]" >
              {data[0]?.SubjectMatter || "NA"}
            </div>
          </div> */}


          {/* More Fields */}

          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">Liquidated Damage</label>
            <p> {data[0]?.LiquidatedDamage || "NA"}</p>
          </div>


          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">Contract Performance Guarantee</label>
            <p> {data[0]?.ContractPerformance || "NA"}</p>
          </div>



          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">Defect Liability Period</label>
            <p> {data[0]?.DefectLibilityPeriod || "NA"}</p>
          </div>

          <div

            className="border border-gray-400 bg-white p-2"
          >
            <label className="font-bold">Work Completion Period</label>
            <p> {data[0]?.WorkCompletionPeriod || "NA"}</p>
          </div>




          {/* Cost */}
          <div className="flex border border-gray-400 bg-white">
            <div className="w-1/2 border-r border-gray-400 p-2">
              <label className="font-bold">
                Package Awarded Cost
              </label>

              <p>{data[0]?.packageAwardedCost || "NA"}</p>
            </div>

            <div className="w-1/2 p-2">
              <label className="font-bold">
                Budget Amount
              </label>

              <p>{data[0]?.Budget || "NA"}</p>
            </div>
          </div>

          {/* Contractor */}
          <div className="border border-gray-400 bg-white p-2">
            <label className="font-bold">
              Contractor Name
            </label>

            <p>{data[0]?.ContractorName || "NA"}</p>
          </div>

          {/* Query Response */}
          <div className="mt-5 border border-gray-300 bg-white">

            <div className="bg-[#ececec] py-2 text-center text-[18px] font-semibold text-[#2b5c9b]">
              Query's Response
            </div>

            <div className="flex flex-col gap-4 p-3 lg:flex-row">

              <div className="flex-1">
                <label className="mb-1 block font-bold">
                  Queried By
                </label>

                <input
                  className="h-[35px] w-full border border-gray-400 px-2 outline-none"
                  value="NFA CORP"
                />
              </div>

              <div className="flex-1">
                <label className="mb-1 block font-bold">
                  Queried On
                </label>

                <input
                  className="h-[35px] w-full border border-gray-400 px-2 outline-none"
                  value="20/4/2026 4:32 PM"
                />
              </div>
            </div>

            <div className="px-3 pb-3">
              <label className="mb-1 block font-bold">
                Query
              </label>

              <textarea
                className="min-h-[80px] w-full border border-gray-400 p-2 outline-none"
                value="test query inbox this query is available or not"
              />
            </div>

            <div className="px-3 pb-3">
              <label className="mb-1 block font-bold">
                Your Response
              </label>

              <textarea
                className="min-h-[120px] w-full border border-gray-400 p-2 outline-none"
                placeholder="Your Response"
              />
            </div>

            <div className="px-3 pb-5">
              <label className="mb-1 block font-bold">
                Supporting Documents
              </label>

              <input
                type="file"
                className="w-full border border-gray-400 p-1"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-3 pb-5">

              <button className="rounded bg-[#45b649] px-5 py-2 font-semibold text-white hover:bg-[#2e9e33]">
                Send Response
              </button>

              <button className="rounded bg-[#777] px-5 py-2 font-semibold text-white hover:bg-[#555]"
                onClick={() => navigate("/")}
              >
                Exit
              </button>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full space-y-5 lg:w-[32%]">

          {/* Documents */}
          <div className="border border-gray-400 bg-white p-3">

            <div className="mb-2 flex items-center justify-between">

              <label className="font-bold">
                Supporting Documents
              </label>

              <button className="text-[28px]">
                ⬇
              </button>

            </div>

            <div className="border border-gray-300 p-2 text-blue-700 underline">
              <ol className="list-decimal pl-4 space-y-1">
                {attachmentsFetch.length > 0 ? (
                  attachmentsFetch?.map((file: any, index: number) => (
                    <li key={index}>

                      <a
                        href={file.ServerRelativeUrl}
                        target="_blank"
                        className="text-blue-600 underline"
                      >
                        {file.FileName}

                      </a>
                    </li>
                  ))) : (<span>No Attachment</span>)
                }

              </ol>

            </div>
          </div>

          {/* Workflow History */}
          <div className="border border-gray-400 bg-white p-3">

            <label className="font-bold">
              Workflow History
            </label>

            <div className="mt-3 space-y-2 text-[12px]">

              <p>
                Pending for query response to NFA CORP at
                level-1 on 20/4/2026 4:32 PM
              </p>

              <p>
                Pending at NFA CORP at level-1 on
                20/4/2026 4:28 PM
              </p>

              <p>
                Initiated by NFA CORP on 20/4/2026
                4:28 PM
              </p>

            </div>
          </div>

          {/* Query History */}
          <div className="border border-gray-400 bg-white p-3">

            <label className="font-bold">
              Query/Delegate History
            </label>

            <div className="mt-3">

              <label className="font-bold">
                Query :
              </label>

              <p className="mt-1">
                test query inbox this query is available or not
              </p>

              <p className="mt-3">
                Queried by NFA CORP on 20/4/2026 4:32 PM
              </p>

              <hr className="my-3" />

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRespondQuery;
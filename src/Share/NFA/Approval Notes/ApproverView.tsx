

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
  note3:string;
  note4:string;
  WorkflowHistory: string;



  approver1?: string;
  approver2?: string;
  approver3?: string;
  approver4?: string;
  approver5?: string;
  approver6?: string;

};






const ApproverView: React.FC<INfaProps> = ({ context, sp }) => {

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
          "AdditionalText3",
          "AdditionalText4",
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
       
        note3: item.AdditionalText3|| "",
        note4: item.AdditionalText4|| "",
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
    <div className="min-h-screen bg-[#f3f3f3] px-5 py-4 font-sans text-[12px] text-[#222]">

      {/* Main Container */}
      <div className="mx-auto bg-[#f3f3f3]">

        {/* Title */}
        <div className="mb-6 text-center">
          <h2 className="text-[22px] font-semibold text-[#2b5c9b]">
            View Note for Approval   {data[0]?.UniqID }
          </h2>
        </div>

        {/* Workflow */}
        <div className="mb-6 flex items-center gap-5 overflow-x-auto">

          {/* Green */}
          {/* <div
            className="relative flex h-[42px] min-w-[190px] items-center justify-center bg-[#37c837] px-6 text-[11px] font-semibold text-white"
            style={{
              clipPath:
                "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 10% 50%)",
            }}
          >
            Initiator : {data[0]?.Initiator || "NA"}
          </div> */}

          {/* Yellow */}
          {/* <div
            className="relative flex h-[42px] min-w-[190px] items-center justify-center bg-[#d8b132] px-6 text-[11px] font-semibold text-white"
            style={{
              clipPath:
                "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 10% 50%)",
            }}
          >
            Level-1 NFA CORP
          </div> */}

          {/* Gray */}
          {/* {["Level-2 NFA CORP", "Level-3 NFA CORP", "Level-4 NFA CORP"] */}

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
          .map(
            (step, index) => (
              <div
                key={index}
                // className="relative flex h-[42px] min-w-[190px] items-center justify-center bg-[#d4d4d4] px-6 text-[11px] font-semibold text-white"
                    className={`relative flex h-[40px] min-w-[190px] items-center justify-center px-5 text-white font-semibold
            ${step.active
                  ? "bg-[#39b54a]"
                  : step.Pending
                    ? "bg-[#d4af37]"
                    : "bg-[#cfcfcf]"
                }`}
                style={{
                  clipPath:
                    "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 10% 50%)",
                }}
              >
                {step.label}
              </div>
            )
          )}
        </div>

        {/* Main Layout */}
        <div className="flex gap-8">

          {/* LEFT */}
          <div className="flex-1">

            {/* Row */}
            <div className="flex border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="w-1/2 border-r border-[#bdbdbd]">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Request No.
                </div>

                <div className="px-3 py-2">
                  {data[0]?.UniqID || "NA"}
                </div>
              </div>

              <div className="w-1/2">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Initiated By
                </div>

                <div className="px-3 py-2">
                  {data[0]?.Initiator || "NA"}
                </div>
              </div>
            </div>

            {/* Row */}
            <div className="flex border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="w-1/2 border-r border-[#bdbdbd]">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Budgeted / Non Budgeted
                </div>

                <div className="px-3 py-2">
                  {data[0]?.BudgetedNonBudgted || "NA"}
                </div>
              </div>

              <div className="w-1/2">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Head/Sub-Head
                </div>

                <div className="px-3 py-2">
                  {data[0]?.HeadSubHead || "NA"}
                </div>
              </div>
            </div>

            {/* Single */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Initiated on
              </div>

              <div className="px-3 py-2">
                {data[0]?.RequestedOn || "NA"}
              </div>
            </div>

            {/* Row */}
            <div className="flex border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="w-1/2 border-r border-[#bdbdbd]">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Originator Department
                </div>

                <div className="px-3 py-2">
                  {data[0]?.FunctionName || "NA"}
                </div>
              </div>

              <div className="w-1/2">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Project
                </div>

                <div className="px-3 py-2">
                  {data[0]?.Project || "NA"}
                </div>
              </div>
            </div>

            {/* Project Sub */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Project Sub-Entity
              </div>

              <div className="px-3 py-2">
                {data[0]?.ProjectSubEntity || "NA"}
              </div>
            </div>

            {/* Reference */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Reference / Subject
              </div>

              <div className="px-3 py-2">
                {data[0]?.SubjectMatter || "NA"}
              </div>
            </div>

            {/* Introduction */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Introduction / Preamble / Background
              </div>

              <div className="min-h-[55px] px-3 py-2">
                {data[0]?.BriefDesc || "NA"}
              </div>
            </div>

            {/* Chronology */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Chronology
              </div>

              <div className="min-h-[120px] px-3 py-2 leading-6">
                <div>
                  {data[0]?.Chronology || "NA"}
                </div>
              </div>
            </div>

            {/* Commercial */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Commercial Proposal/s
              </div>

              <div className="min-h-[55px] px-3 py-2">
                {data[0]?.CommercialProposal || "NA"}
              </div>
            </div>

            {/* Payment */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Payment Terms
              </div>

              <div className="min-h-[120px] px-3 py-2 leading-6">
                <div> {data[0]?.PaymentTerms || "NA"}</div>

              </div>
            </div>

            {/* Fields */}

            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Liquidated Damage
              </div>

              <div className="px-3 py-2">
                {data[0]?.LiquidatedDamage || "NA"}
              </div>
            </div>

            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Contract Performance Guarantee
              </div>

              <div className="px-3 py-2">
                {data[0]?.ContractPerformance || "NA"}
              </div>
            </div>

            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Defect Liability Period
              </div>

              <div className="px-3 py-2">
                {data[0]?.DefectLibilityPeriod || "NA"}
              </div>
            </div>

            {/* Work Completion */}
            <div className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Work Completion Period
              </div>

              <div className="px-3 py-2">
                {data[0]?.WorkCompletionPeriod || "NA"}              </div>
            </div>

            {/* Cost */}
            <div className="flex border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]">
              <div className="w-1/2 border-r border-[#bdbdbd]">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Package Awarded Cost
                </div>

                <div className="px-3 py-2">
                  {data[0]?.packageAwardedCost || "NA"}
                </div>
              </div>

              <div className="w-1/2">
                <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                  Budget Amount
                </div>

                <div className="px-3 py-2">
                  {data[0]?.Budget || "NA"}
                </div>
              </div>
            </div>

            {/* Budget Remarks */}
            {/* {[
              "Budget Remarks",
              "Budget Lines",
              "Recommendation with justification",
              "Contractor Name",
              "Note-4",
            ].map((item, index) => ( */}


            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Budget  Remarks
              </div>

              <div className="px-3 py-2">
                {data[0]?.BudgetDetails || "NA"}
              </div>
            </div>

            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Budget Lines
              </div>

              <div className="px-3 py-2">
                {data[0]?.capexSerialNo || "NA"}
              </div>
            </div>

            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Recommendation with justification
              </div>

              <div className="px-3 py-2">
                {data[0]?.RecommendationJust || "NA"}
              </div>
            </div>



            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Contractor Name
              </div>

              <div className="px-3 py-2">
                {data[0]?.ContractorName || "NA"}
              </div>
            </div>



            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Node-3

              </div>

              <div className="px-3 py-2">
                {data[0]?.note3 || "NA"}
              </div>
            </div>


            

            <div

              className="border border-[#bdbdbd] border-b-0 bg-[#f8f8f8]"
            >
              <div className="border-b border-[#bdbdbd] px-3 py-1 font-bold">
                Node-4

              </div>

              <div className="px-3 py-2">
                {data[0]?.note4 || "NA"}
              </div>
            </div>




            {/* Approver */}
            <div className="border border-[#d6d6d6] bg-[#ececec] py-3 text-center text-[18px] text-[#2b5c9b]">
              Approver's Action
            </div>

            {/* Query */}
            <div className="border border-[#d6d6d6] border-t-0 bg-[#f8f8f8] p-3">
              <label className="mb-2 block font-bold">
                Query To
              </label>

              <input
                type="text"
                placeholder="Enter names or email addresses..."
                className="h-[34px] w-full border border-[#cfcfcf] bg-white px-3 outline-none"
              />
            </div>

            {/* Remark */}
            <div className="border border-[#d6d6d6] border-t-0 bg-[#f8f8f8] p-3">
              <label className="mb-2 block font-bold">
                Remarks/ Comment
              </label>

              <textarea
                rows={5}
                placeholder="Enter Remarks/Comment"
                className="w-full border border-[#cfcfcf] bg-white p-2 outline-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-4 py-5">

              <button className="rounded bg-[#48b848] px-6 py-2 text-white shadow">
                Approve
              </button>

              <button className="rounded bg-[#2f5b8c] px-6 py-2 text-white shadow">
                Send Query
              </button>

              <button className="rounded bg-[#ef4b3f] px-6 py-2 text-white shadow">
                Reject
              </button>

              <button className="rounded bg-[#9c9c9c] px-6 py-2 text-white shadow"
               onClick={() => navigate("/")}
              >
                Exit
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="w-[36%]">

            {/* Supporting */}
            <div className="mb-6">

              <div className="mb-3 flex items-center justify-between">

                <div className="text-[18px] font-bold">
                  Supporting Documents
                </div>

                <div className="text-center">
                  <div className="text-[28px] leading-none">
                    ⬇
                  </div>

                  <div className="text-[10px] font-bold">
                    Download
                  </div>
                </div>
              </div>

              <div className="border border-[#bdbdbd] bg-[#f8f8f8] px-3 py-2 text-[#1b4d9b] underline">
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

            {/* Workflow */}
            <div>
              <div className="mb-3 text-[18px] font-bold">
                Workflow History
              </div>

              <div className="border border-[#bdbdbd] bg-[#f8f8f8] p-3 leading-6">
                <div>
                  Pending at NFA CORP at level-1 on 9/4/2026 10:55 AM
                </div>

                <div>
                  Initiated by NFA CORP on 9/4/2026 10:55 AM
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ApproverView;
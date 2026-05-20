
import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import html2pdf from "html2pdf.js";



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


const HomeView: React.FC<INfaProps> = ({ context, sp }) => {
    const navigate = useNavigate()

    const formRef = useRef<HTMLDivElement>(null)
    const [isPdf, setIsPdf] = useState(false);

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

    const handleCancel = async (itemId: number) => {

        try {

            const status = "Cancel";

            await sp.web.lists
                .getByTitle("DigitalApprovalNotes")
                .items
                .getById(itemId)
                .update({
                    Status: "Cancel"
                });

            alert(` ${status} Successfully`);
            navigate("/");
            fechingdata();

        } catch (error) {

            console.log("Error updating status", error);
        }
    };

    const handleDownload = async () => {

        const element = formRef.current;

        if (!element) return;

        setIsPdf(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        element.classList.add("pdf-mode")

        const opt = {

            margin: 5, number: [],
            filename: `NFA-${data[0]?.UniqID}.pdf`,
            image: {
                type: "jpeg" as "jpeg",
                quality: 1
            },
            html2canvas: {
                scale: 2,
                useCORS: true,
                logging: false,
                scrollY: 0,
            },
            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait" as "portrait"
            },
            //      pagebreak: {
            //        mode: ["avoid-all", "css", "legacy"],
            // }
        };


        await html2pdf().set(opt).from(element).save();
        element.classList.remove("pdf-mode")
        setIsPdf(false);

    }



 

    return (
        <>
            {/* <style>
            {`
            @media print {

                button,
                textarea {
                    display: none !important;
                }

                body {
                    background: white !important;
                }

                @page {
                    size: A4;
                    margin: 10mm;
                }
            }
            `}
        </style> */}
            <style>
                {`
@media print {
    button,
    textarea {
        display: none !important;
    }

    body {
        background: white !important;
    }

    @page {
        size: A4;
        margin: 10mm;
    }
}

/* PDF FIXES */
.pdf-mode {
    width: 100% !important;
    max-width: 100% !important;
}

.pdf-mode * {
    box-sizing: border-box;
}

/* Prevent content cut */
.pdf-mode .page-break {
    page-break-before: always;
}

.pdf-mode table,
.pdf-mode div,
.pdf-mode section {
    page-break-inside: avoid;
}
`}
            </style>
            <div


                className="min-h-screen bg-[#fcfcfc] px-[14px] py-[10px] text-[12px] font-sans text-[#222]"
            >

                <div
                    ref={formRef}
                    className="mx-auto bg-white text-[12px] text-[#222]"
                    style={{
                        width: "100%",
                        maxWidth: "1400px",
                        padding: "16px",
                        margin: "0 auto",
                    }}
                >
                    {/* Workflow */}
                    <div className="mb-4 flex items-center gap-5 flex-wrap">

                        {/* Green Steps */}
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
                            {
                                label: `Level-5 ${data[0]?.approver5}`,
                                active: false,
                            },
                            {
                                label: `Level-6 ${data[0]?.approver6}`,
                                active: false,
                            },

                        ]
                            .map((step, index) => (
                                <div
                                    key={index}
                                    // className="relative flex h-[38px] min-w-[170px] items-center justify-center bg-[#34c834] px-5 text-[10px] font-bold text-white"
                                    className={`relative flex h-[40px] min-w-[180px] items-center justify-center px-5 text-white font-semibold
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
                            ))}


                        {/* <div
                            className="relative flex h-[38px] min-w-[170px] items-center justify-center bg-[#cda52c] px-5 text-[10px] font-bold text-white"
                            style={{
                                clipPath:
                                    "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 10% 50%)",
                            }}
                        >
                            Level-4 Dixit Chauhan
                        </div> */}


                        {/* <div
                            className="relative flex h-[38px] min-w-[170px] items-center justify-center bg-[#d3d3d3] px-5 text-[10px] font-bold text-white"
                            style={{
                                clipPath:
                                    "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 10% 50%)",
                            }}
                        >
                            Level-5 Ravi Shankar
                        </div> */}

                        {/* <div
                            className="relative flex h-[38px] min-w-[170px] items-center justify-center bg-[#d3d3d3] px-5 text-[10px] font-bold text-white"
                            style={{
                                clipPath:
                                    "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 10% 50%)",
                            }}
                        >
                            Level-6 Anurag Bhatnagar
                        </div> */}
                    </div>

                    {/* Main Layout */}
                    {/* <div className="flex gap-8"> */}
                    <div className={`gap-8 ${isPdf ? "block" : "flex flex-col lg:flex-row"}`}>

                        {/* LEFT */}
                        <div className="flex-1">

                            {/* Request */}
                            <div className="flex border border-[#bdbdbd] border-b-0">


                                <div className="w-1/2 border-r border-[#bdbdbd] bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Request No.
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.UniqID || "NA"}

                                    </div>


                                </div>




                                <div className="w-1/2 bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Initiated By
                                    </div>

                                    <div className="px-3 py-[5px]">

                                        {data[0]?.Initiator || "NA"}

                                    </div>
                                </div>
                            </div>

                            {/* Budget */}
                            <div className="flex border border-[#bdbdbd] border-b-0">
                                <div className="w-1/2 border-r border-[#bdbdbd] bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Budgeted / Non Budgeted
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.BudgetedNonBudgted || "NA"}
                                    </div>
                                </div>

                                <div className="w-1/2 bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Head/Sub-Head
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.HeadSubHead || "NA"}
                                    </div>
                                </div>
                            </div>

                            {/* Initiated */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Initiated on
                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.RequestedOn || "NA"}
                                </div>
                            </div>

                            {/* Department */}
                            <div className="flex border border-[#bdbdbd] border-b-0">
                                <div className="w-1/2 border-r border-[#bdbdbd] bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Originator Department
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.FunctionName || "NA"}
                                    </div>
                                </div>

                                <div className="w-1/2 bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Project
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.Project || "NA"}
                                    </div>
                                </div>
                            </div>

                            {/* Sub */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Project Sub-Entity
                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.ProjectSubEntity || "NA"}
                                </div>
                            </div>


                            {/* Subject */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Reference / Subject
                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.SubjectMatter || "NA"}
                                </div>
                            </div>

                            {/* Introduction */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Introduction / Preamble / Background
                                </div>

                                <div className="min-h-[150px] px-3 py-[6px] leading-5">
                                    {data[0]?.BriefDesc || "NA"}
                                </div>
                            </div>

                            {/* Chronology */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Chronology
                                </div>

                                <div className="min-h-[110px] px-3 py-[6px] leading-5">
                                    {data[0]?.Chronology || "NA"}
                                </div>
                            </div>

                            {/* Commercial */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Commercial Proposal/s
                                </div>

                                <div className="min-h-[170px] px-3 py-[6px] leading-6">
                                    {data[0]?.CommercialProposal || "NA"}
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Payment Terms
                                </div>

                                <div className="min-h-[80px] px-3 py-[6px] leading-5">
                                    {data[0]?.PaymentTerms || "NA"}
                                </div>
                            </div>

                            {/* Normal Fields */}

                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] "
                            >
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Liquidated Damage

                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.LiquidatedDamage || "NA"}
                                </div>
                            </div>
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] "
                            >
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Contract Performance Guarantee

                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.ContractPerformance || "NA"}
                                </div>
                            </div>
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] "
                            >
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Defect Liability Period

                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.DefectLibilityPeriod || "NA"}
                                </div>
                            </div>
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] "
                            >
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Work Completion Period
                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.WorkCompletionPeriod || "NA"}
                                </div>
                            </div>
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] "
                            >
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Budget Remarks

                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.BudgetDetails || "NA"}
                                </div>
                            </div>


                            {/* Cost */}
                            <div className="flex border border-[#bdbdbd] border-b-0">
                                <div className="w-1/2 border-r border-[#bdbdbd] bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Package Awarded Cost
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.packageAwardedCost || "NA"}
                                    </div>
                                </div>

                                <div className="w-1/2 bg-[#fcfcfc] ">
                                    <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                        Budget Amount
                                    </div>

                                    <div className="px-3 py-[5px]">
                                        {data[0]?.Budget || "NA"}
                                    </div>
                                </div>
                            </div>

                            {/* Capex */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Capex Serial No
                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.capexSerialNo || "NA"}
                                </div>
                            </div>

                            {/* Recommendation */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Recommendation with justification
                                </div>

                                <div className="min-h-[110px] px-3 py-[6px] leading-5">
                                    {data[0]?.RecommendationJust || "NA"}
                                </div>
                            </div>

                            {/* Contractor */}
                            <div className="border border-[#bdbdbd] border-b-0 bg-[#fcfcfc] ">
                                <div className="border-b border-[#bdbdbd] px-3 py-[4px] font-bold">
                                    Contractor Name
                                </div>

                                <div className="px-3 py-[5px]">
                                    {data[0]?.ContractorName || "NA"}
                                </div>
                            </div>

                            {/* Remarks */}
                            <div className="border border-[#bdbdbd] bg-[#fcfcfc]  p-3">
                                <label className="mb-1 block font-bold">
                                    Remarks
                                </label>

                                <textarea
                                    rows={3}
                                    placeholder="Remarks"
                                    className="w-full border border-[#cfcfcf] bg-white p-2 outline-none"
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex items-center justify-end gap-1 py-3">
                                {data.map((row: any, index: number) => (
                                    <button
                                        key={index}
                                        className="rounded bg-[#d9534f] px-6 py-[4px] text-[12px] text-white"
                                        onClick={() => handleCancel(row.Id)}
                                    >
                                        Cancel
                                    </button>
                                ))
                                }

                                <button
                                    className="rounded bg-[#7d7d7d] px-6 py-[4px] text-[12px] text-white"
                                    onClick={() => navigate("/")}
                                >
                                    Exit
                                </button>

                                <button className="rounded bg-[#222] px-6 py-[4px] text-[12px] text-white"
                                    onClick={handleDownload}>
                                    Download
                                </button>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="w-[36%]">

                            {/* Supporting */}
                            <div className="mb-7">

                                <div className="mb-3 flex items-center justify-between">

                                    <div className="font-bold">
                                        Supporting Documents
                                    </div>

                                    <div className="text-center">
                                        <div className="text-[32px] leading-none">
                                            ⬇
                                        </div>

                                        <div className="text-[9px] font-bold"
                                            onClick={() => window.print()}
                                        >
                                            Download
                                        </div>
                                    </div>
                                </div>

                                <div className="border border-[#bdbdbd] bg-[#fcfcfc]  px-3 py-[5px] text-[#1a4e9c] underline">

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
                            <div className="mb-6">

                                <div className="mb-2 font-bold">
                                    Workflow History
                                </div>

                                <div className="border border-[#bdbdbd] bg-[#fcfcfc]  p-3 leading-6">
                                    {data[0]?.WorkflowHistory || "NA"}
                                </div>
                            </div>

                            {/* Query */}
                            <div>

                                <div className="mb-2 font-bold">
                                    Query/Delegate History
                                </div>

                                <div className="border border-[#bdbdbd] bg-[#fcfcfc]  p-3 leading-6">
                                    <div className="font-bold">
                                        Query :
                                    </div>

                                    <div>
                                        Haven't received further details on query yet.
                                    </div>

                                    <div className="mt-3">
                                        Queried by Dixit Chauhan
                                    </div>

                                    <hr className="my-3" />

                                    <div className="font-bold">
                                        Response :
                                    </div>

                                    <div>
                                        Dear Dixit, The Institute is LCB and they have shared final proposal.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default HomeView;
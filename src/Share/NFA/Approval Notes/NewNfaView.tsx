// import * as React from "react";
// import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
// import { useNavigate, useParams } from "react-router-dom";

// import CommonButton from "../../Components/CommonButton"
// import { InputField } from "../../Components/InputField"
// import { TextAreaField } from "../../Components/TextAreaField";
// import{useMasterList} from "../MasterList/MasterList"


// // import { useMyInboxTables } from "../../Components/Service/MyInbox";



// const NewNfaView: React.FC<INfaProps> = ({ context, sp }) => {
//     const navigate = useNavigate();

//     const params = useParams();

//     const routeItemId = params.itemId || params.id;

//     const id =
//         routeItemId && !isNaN(Number(routeItemId))
//             ? Number(routeItemId)
//             : null;

//     //   const id = routeItemId ? Number(routeItemId) : null;

//     const { digitalApprovalNotes } = useMasterList(sp);

//     const [formdata, setFormData] = React.useState()

//       const viewData: any = digitalApprovalNotes || {};

//     // const viewData: any = Array.isArray(Data) ? Data[0] : Data || {};

//     const handleChange = (key: string, value: any) => {

//         setFormData((prev: any) => ({ ...prev, [key]: value }))
//     }


//     const getValue = (key: string) => {
//         return viewData?.[key] || "";
//     };

//     return (
//         <div className="w-full min-h-screen bg-[#ececf4] overflow-x-hidden">
//             <div
//                 id="nfaViewPrintableArea"
//                 className="w-full max-w-[1220px] min-h-screen bg-white mx-auto px-6 py-4 shadow-sm"
//             >
//                 {/* Header */}
//                 <div className="w-full text-center text-[#0069a6] text-[14px] font-medium mb-6">
//                     View & Respond Query # {getValue("UniqID")}
//                 </div>

//                 {/* Progress */}
//                 <div className="w-full flex items-center justify-center gap-6 flex-wrap mb-5">
//                     <div
//                         className="w-[160px] h-[30px] bg-[#22c432] text-white text-[8px] font-bold flex items-center justify-center"
//                         style={{
//                             clipPath:
//                                 "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 14px 50%)",
//                         }}
//                     >
//                         Initiator : {getValue("createdBy")}
//                     </div>

//                     <div
//                         className="w-[160px] h-[30px] bg-[#d6aa24] text-white text-[8px] font-bold flex items-center justify-center"
//                         style={{
//                             clipPath:
//                                 "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 14px 50%)",
//                         }}
//                     >
//                         Level-1 Approver
//                     </div>
//                 </div>

//                 {/* {loading && (
//                     <div className="text-[12px] text-gray-700 mb-2">
//                         Loading...
//                     </div>
//                 )} */}

//                 {/* Main Grid */}
//                 <div className="grid grid-cols-1 lg:grid-cols-[58%_39%] gap-6">
//                     {/* Left */}
//                     <div className="w-full">
//                         {/* Two Column */}
//                         <div className="grid grid-cols-1 md:grid-cols-2">
//                             <div className="mb-2">
//                                 <InputField
//                                     label="Request No."
//                                     type="text"
//                                     value={getValue("UniqID")}
//                                     onChange={(v) => handleChange("UniqID", v)}
//                                     className=""
//                                     disabled
//                                 />
//                             </div>

//                             <div className="mb-2">
//                                 <InputField
//                                     label="Initiated By"
//                                     type="text"
//                                     value={getValue("createdBy")}
//                                     //onChange={handleChange}
//                                     onChange={(v) => handleChange("createdBy", v)}
//                                     className=""
//                                     disabled
//                                 />
//                             </div>
//                         </div>

//                         {/* Single */}
//                         <div className="mb-2">
//                             <InputField
//                                 label="Initiated On"
//                                 type="text"
//                                 value={getValue("RequestedOn")}
//                                 onChange={(v) => handleChange("RequestedOn", v)}
//                                 className=""
//                                 disabled
//                             />
//                         </div>

//                         {/* Two Column */}
//                         <div className="grid grid-cols-1 md:grid-cols-2">
//                             <div className="mb-2">
//                                 <InputField
//                                     label="Originator Department"
//                                     type="text"
//                                     value={getValue("FunctionName")}
//                                     onChange={(v) => handleChange("FunctionName", v)}
//                                     className=""
//                                     disabled
//                                 />
//                             </div>

//                             <div className="mb-2">
//                                 <InputField
//                                     label="Project"
//                                     type="text"
//                                     value={getValue("Project")}
//                                     onChange={(v) => handleChange("Project", v)}
//                                     className=""
//                                     disabled
//                                 />
//                             </div>
//                         </div>

//                         {/* Textarea */}
//                         <div className="mb-2">
//                             <TextAreaField
//                                 label="Reference / Subject"
//                                 value={getValue("SubjectMatter")}
//                                 rows={2}
//                                 onChange={(v) => handleChange("SubjectMatter", v)}
//                                 className=""
//                             // disabled
//                             />
//                         </div>

//                         <div className="mb-2">
//                             <TextAreaField
//                                 label="Introduction / Preamble / Background"
//                                 value={getValue("BriefDesc")}
//                                 rows={4}
//                                 onChange={(v) => handleChange("BriefDesc", v)}
//                                 className=""
//                             // disabled
//                             />
//                         </div>

//                         <div className="mb-2">
//                             <TextAreaField
//                                 label="Chronology"
//                                 value={getValue("Chronology")}
//                                 rows={5}
//                                 onChange={(v) => handleChange("Chronology", v)}
//                                 className=""
//                             // disabled
//                             />
//                         </div>

//                         {/* Query Section */}
//                         <div className="w-full h-6 bg-[#eeeeee] text-[#0069a6] text-[11px] font-bold flex items-center justify-center my-4">
//                             Query&apos;s Response
//                         </div>

//                         <div className="px-2">
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                                 <InputField
//                                     label="Queried By"
//                                     type="text"
//                                     value={getValue("QueriedBy")}
//                                     onChange={(v) => handleChange("QueriedBy", v)}
//                                     className=""
//                                     disabled
//                                 />

//                                 <InputField
//                                     label="Queried On"
//                                     type="text"
//                                     value={getValue("QueriedOn")}
//                                     onChange={(v) => handleChange("QueriedOn", v)}
//                                     className=""
//                                     disabled
//                                 />
//                             </div>

//                             <div className="mt-3 text-[10px] font-bold">
//                                 Query
//                             </div>

//                             <div className="text-[10px] mb-3">
//                                 {getValue("Query")}
//                             </div>

//                             <div className="text-[10px] font-bold mb-1">
//                                 Your Response
//                             </div>

//                             <textarea
//                                 className="w-full h-[78px] border border-[#bdbdbd] bg-white text-[10px] px-2 py-2 outline-none resize-none"
//                                 placeholder="Your Response"
//                             />

//                             <div className="mt-3 text-[10px] font-bold mb-1">
//                                 Supporting Documents
//                             </div>

//                             <div className="border border-[#bdbdbd] p-1">
//                                 <input
//                                     type="file"
//                                     className="w-full text-[10px]"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Right */}
//                     <div className="w-full pt-3">
//                         {/* Supporting Docs */}
//                         <div className="mb-5">
//                             <div className="flex items-center justify-between mb-1">
//                                 <div className="text-[12px] font-bold">
//                                     Supporting Documents
//                                 </div>

//                                 <button className="text-[10px] font-bold text-blue-700 underline">
//                                     Download
//                                 </button>
//                             </div>

//                             <div className="border border-[#b7b7b7] bg-white p-2 flex flex-col gap-1">
//                                 <a
//                                     href="#"
//                                     className="text-[10px] text-blue-700 underline"
//                                 >
//                                     1. Document.pdf
//                                 </a>
//                             </div>
//                         </div>

//                         {/* Workflow */}
//                         <div className="mb-5">
//                             <div className="text-[12px] font-bold mb-1">
//                                 Workflow History
//                             </div>

//                             <div className="border border-[#b7b7b7] bg-white p-3 min-h-[90px] overflow-y-auto">
//                                 <div className="text-[10px] leading-5">
//                                     Workflow data here...
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Query History */}
//                         <div>
//                             <div className="text-[12px] font-bold mb-1">
//                                 Query/Delegate History
//                             </div>

//                             <div className="border border-[#b7b7b7] bg-white p-3 min-h-[100px] overflow-y-auto">
//                                 <div className="text-[10px] font-bold mb-1">
//                                     Query :
//                                 </div>

//                                 <div className="text-[10px] leading-5">
//                                     Query history here...
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Buttons */}
//                 <div className="w-full flex justify-center items-center gap-4 mt-5">
//                     <CommonButton
//                         text="Send Response"
//                         onClick={() => { }}
//                         variant="submit"
//                         type="button"
//                         className="!bg-green-600 hover:!bg-green-700 !text-white"
//                     />

//                     <CommonButton
//                         text="Exit"
//                         onClick={() => navigate(-1)}
//                         variant="secondary"
//                         type="button"
//                         className="!bg-gray-300 hover:!bg-gray-400 !text-black"
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default NewNfaView;












// import React from "react";
// import { INfaProps } from "../../../webparts/nfa/components/INfaProps"


// const NewNfaView:React.FC<INfaProps> = () => {
//   return (
//     <div className="min-h-screen bg-[#f3f3f3] p-5 text-[12px] font-sans text-[#222]">
//       {/* Header */}
//       <div className="mb-5 text-center">
//         <h2 className="text-[22px] font-semibold text-[#2b5c9b]">
//           View & Respond Query # LPHRL/GYM/2026/Apr/6140
//         </h2>
//       </div>

//       {/* Workflow Steps */}
//       <div className="mb-5 flex items-center gap-3 overflow-x-auto">
//         {[
//           { label: "Initiator : NFA CORP", active: true },
//           { label: "Level-1 NFA CORP", warning: true },
//           { label: "Level-2 NFA CORP" },
//           { label: "Level-3 NFA CORP" },
//           { label: "Level-4 NFA CORP" },
//         ].map((step, index) => (
//           <div
//             key={index}
//             className={`relative flex h-[40px] min-w-[180px] items-center justify-center px-5 text-white font-semibold
//             ${
//               step.active
//                 ? "bg-[#39b54a]"
//                 : step.warning
//                 ? "bg-[#d4af37]"
//                 : "bg-[#cfcfcf]"
//             }`}
//             style={{
//               clipPath:
//                 "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)",
//             }}
//           >
//             {step.label}
//           </div>
//         ))}
//       </div>

//       {/* Main Grid */}
//       <div className="grid grid-cols-1 gap-5 lg:grid-cols-[65%_35%]">
//         {/* Left Side */}
//         <div className="space-y-3">
//           {/* Row */}
//           <div className="grid grid-cols-2 border border-gray-400 bg-white">
//             <div className="border-r border-gray-400 p-2">
//               <label className="font-bold">Request No.</label>
//               <p>LPHRL/GYM/2026/Apr/6140</p>
//             </div>

//             <div className="p-2">
//               <label className="font-bold">Initiated By</label>
//               <p>NFA CORP</p>
//             </div>
//           </div>

//           {/* Row */}
//           <div className="grid grid-cols-2 border border-gray-400 bg-white">
//             <div className="border-r border-gray-400 p-2">
//               <label className="font-bold">Budgeted / Non Budgeted</label>
//               <p>Non Budgeted</p>
//             </div>

//             <div className="p-2">
//               <label className="font-bold">Head/Sub-Head</label>
//               <p>0</p>
//             </div>
//           </div>

//           {/* Single Box */}
//           <div className="border border-gray-400 bg-white p-2">
//             <label className="font-bold">Initiated On</label>
//             <p>20/4/2026 4:28 PM</p>
//           </div>

//           {/* Row */}
//           <div className="grid grid-cols-2 border border-gray-400 bg-white">
//             <div className="border-r border-gray-400 p-2">
//               <label className="font-bold">Originator Department</label>
//               <p>GYM</p>
//             </div>

//             <div className="p-2">
//               <label className="font-bold">Project</label>
//               <p>LPHRL-Leela Palaces Hotels & Resorts Limited</p>
//             </div>
//           </div>

//           {/* Subject */}
//           <div className="border border-gray-400 bg-white p-2">
//             <label className="font-bold">Reference / Subject</label>
//             <p>Test data for query inbox</p>
//           </div>

//           {/* Text Areas */}
//           {[
//             "Introduction / Preamble / Background",
//             "Chronology",
//             "Commercial Proposal/s",
//             "Payment Terms",
//             "Recommendation with justification",
//           ].map((title, index) => (
//             <div
//               key={index}
//               className="border border-gray-400 bg-white p-2"
//             >
//               <label className="font-bold">{title}</label>

//               <div className="mt-2 min-h-[100px]" />
//             </div>
//           ))}

//           {/* More Fields */}
//           {[
//             "Liquidated Damage",
//             "Contract Performance Guarantee",
//             "Defect Liability Period",
//             "Work Completion Period",
//           ].map((title, index) => (
//             <div
//               key={index}
//               className="border border-gray-400 bg-white p-2"
//             >
//               <label className="font-bold">{title}</label>
//               <p>NA</p>
//             </div>
//           ))}

//           {/* Cost */}
//           <div className="grid grid-cols-2 border border-gray-400 bg-white">
//             <div className="border-r border-gray-400 p-2">
//               <label className="font-bold">Package Awarded Cost</label>
//               <p>1,23,456.00</p>
//             </div>

//             <div className="p-2">
//               <label className="font-bold">Budget Amount</label>
//               <p>1,23,456.00</p>
//             </div>
//           </div>

//           {/* Contractor */}
//           <div className="border border-gray-400 bg-white p-2">
//             <label className="font-bold">Contractor Name</label>
//             <p>Test data</p>
//           </div>

//           {/* Query Response */}
//           <div className="mt-5 border border-gray-300 bg-white">
//             <div className="bg-[#ececec] py-2 text-center text-[18px] font-semibold text-[#2b5c9b]">
//               Query's Response
//             </div>

//             <div className="grid grid-cols-2 gap-5 p-3">
//               <div>
//                 <label className="mb-1 block font-bold">
//                   Queried By
//                 </label>

//                 <input
//                   className="h-[35px] w-full border border-gray-400 px-2 outline-none"
//                   value="NFA CORP"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block font-bold">
//                   Queried On
//                 </label>

//                 <input
//                   className="h-[35px] w-full border border-gray-400 px-2 outline-none"
//                   value="20/4/2026 4:32 PM"
//                 />
//               </div>
//             </div>

//             <div className="px-3 pb-3">
//               <label className="mb-1 block font-bold">Query</label>

//               <textarea
//                 className="min-h-[80px] w-full border border-gray-400 p-2 outline-none"
//                 value="test query inbox this query is available or not"
//               />
//             </div>

//             <div className="px-3 pb-3">
//               <label className="mb-1 block font-bold">
//                 Your Response
//               </label>

//               <textarea
//                 className="min-h-[120px] w-full border border-gray-400 p-2 outline-none"
//                 placeholder="Your Response"
//               />
//             </div>

//             <div className="px-3 pb-5">
//               <label className="mb-1 block font-bold">
//                 Supporting Documents
//               </label>

//               <input
//                 type="file"
//                 className="w-full border border-gray-400 p-1"
//               />
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-3 pb-5">
//               <button className="rounded bg-[#45b649] px-5 py-2 font-semibold text-white hover:bg-[#2e9e33]">
//                 Send Response
//               </button>

//               <button className="rounded bg-[#777] px-5 py-2 font-semibold text-white hover:bg-[#555]">
//                 Exit
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="space-y-5">
//           {/* Documents */}
//           <div className="border border-gray-400 bg-white p-3">
//             <div className="mb-2 flex items-center justify-between">
//               <label className="font-bold">
//                 Supporting Documents
//               </label>

//               <button className="text-[28px]">⬇</button>
//             </div>

//             <div className="border border-gray-300 p-2 text-blue-700 underline">
//               1. TestData.xlsx
//             </div>
//           </div>

//           {/* Workflow History */}
//           <div className="border border-gray-400 bg-white p-3">
//             <label className="font-bold">Workflow History</label>

//             <div className="mt-3 space-y-2 text-[12px]">
//               <p>
//                 Pending for query response to NFA CORP at
//                 level-1 on 20/4/2026 4:32 PM
//               </p>

//               <p>
//                 Pending at NFA CORP at level-1 on
//                 20/4/2026 4:28 PM
//               </p>

//               <p>
//                 Initiated by NFA CORP on 20/4/2026
//                 4:28 PM
//               </p>
//             </div>
//           </div>

//           {/* Query History */}
//           <div className="border border-gray-400 bg-white p-3">
//             <label className="font-bold">
//               Query/Delegate History
//             </label>

//             <div className="mt-3">
//               <label className="font-bold">Query :</label>

//               <p className="mt-1">
//                 test query inbox this query is available or not
//               </p>

//               <p className="mt-3">
//                 Queried by NFA CORP on 20/4/2026 4:32 PM
//               </p>

//               <hr className="my-3" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewNfaView;





// import React from "react";
// import { INfaProps } from "../../../webparts/nfa/components/INfaProps";

// const NewNfaView: React.FC<INfaProps> = () => {
//   return (
//     <div className="min-h-screen bg-[#f3f3f3] p-5 text-[12px] font-sans text-[#222]">

//       {/* Header */}
//       <div className="mb-5 text-center">
//         <h2 className="text-[22px] font-semibold text-[#2b5c9b]">
//           View & Respond Query # LPHRL/GYM/2026/Apr/6140
//         </h2>
//       </div>

//       {/* Workflow Steps */}
//       <div className="mb-5 flex items-center gap-3 overflow-x-auto">
//         {[
//           { label: "Initiator : NFA CORP", active: true },
//           { label: "Level-1 NFA CORP", warning: true },
//           { label: "Level-2 NFA CORP" },
//           { label: "Level-3 NFA CORP" },
//           { label: "Level-4 NFA CORP" },
//         ].map((step, index) => (
//           <div
//             key={index}
//             className={`relative flex h-[40px] min-w-[180px] items-center justify-center px-5 text-white font-semibold
//             ${
//               step.active
//                 ? "bg-[#39b54a]"
//                 : step.warning
//                 ? "bg-[#d4af37]"
//                 : "bg-[#cfcfcf]"
//             }`}
//             style={{
//               clipPath:
//                 "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)",
//             }}
//           >
//             {step.label}
//           </div>
//         ))}
//       </div>

//       {/* Main Layout */}
//       <div className="flex flex-col gap-5 lg:flex-row">

//         {/* LEFT SIDE */}
//         <div className="flex-1 space-y-3">

//           {/* Row */}
//           <div className="flex border border-gray-400 bg-white">
//             <div className="w-1/2 border-r border-gray-400 p-2">
//               <label className="font-bold">Request No.</label>
//               <p>LPHRL/GYM/2026/Apr/6140</p>
//             </div>

//             <div className="w-1/2 p-2">
//               <label className="font-bold">Initiated By</label>
//               <p>NFA CORP</p>
//             </div>
//           </div>

//           {/* Row */}
//           <div className="flex border border-gray-400 bg-white">
//             <div className="w-1/2 border-r border-gray-400 p-2">
//               <label className="font-bold">
//                 Budgeted / Non Budgeted
//               </label>

//               <p>Non Budgeted</p>
//             </div>

//             <div className="w-1/2 p-2">
//               <label className="font-bold">Head/Sub-Head</label>
//               <p>0</p>
//             </div>
//           </div>

//           {/* Single Box */}
//           <div className="border border-gray-400 bg-white p-2">
//             <label className="font-bold">Initiated On</label>
//             <p>20/4/2026 4:28 PM</p>
//           </div>

//           {/* Row */}
//           <div className="flex border border-gray-400 bg-white">
//             <div className="w-1/2 border-r border-gray-400 p-2">
//               <label className="font-bold">
//                 Originator Department
//               </label>

//               <p>GYM</p>
//             </div>

//             <div className="w-1/2 p-2">
//               <label className="font-bold">Project</label>

//               <p>
//                 LPHRL-Leela Palaces Hotels & Resorts Limited
//               </p>
//             </div>
//           </div>

//           {/* Subject */}
//           <div className="border border-gray-400 bg-white p-2">
//             <label className="font-bold">
//               Reference / Subject
//             </label>

//             <p>Test data for query inbox</p>
//           </div>

//           {/* Text Areas */}
//           {[
//             "Introduction / Preamble / Background",
//             "Chronology",
//             "Commercial Proposal/s",
//             "Payment Terms",
//             "Recommendation with justification",
//           ].map((title, index) => (
//             <div
//               key={index}
//               className="border border-gray-400 bg-white p-2"
//             >
//               <label className="font-bold">{title}</label>

//               <div className="mt-2 min-h-[100px]" />
//             </div>
//           ))}

//           {/* More Fields */}
//           {[
//             "Liquidated Damage",
//             "Contract Performance Guarantee",
//             "Defect Liability Period",
//             "Work Completion Period",
//           ].map((title, index) => (
//             <div
//               key={index}
//               className="border border-gray-400 bg-white p-2"
//             >
//               <label className="font-bold">{title}</label>
//               <p>NA</p>
//             </div>
//           ))}

//           {/* Cost */}
//           <div className="flex border border-gray-400 bg-white">
//             <div className="w-1/2 border-r border-gray-400 p-2">
//               <label className="font-bold">
//                 Package Awarded Cost
//               </label>

//               <p>1,23,456.00</p>
//             </div>

//             <div className="w-1/2 p-2">
//               <label className="font-bold">
//                 Budget Amount
//               </label>

//               <p>1,23,456.00</p>
//             </div>
//           </div>

//           {/* Contractor */}
//           <div className="border border-gray-400 bg-white p-2">
//             <label className="font-bold">
//               Contractor Name
//             </label>

//             <p>Test data</p>
//           </div>

//           {/* Query Response */}
//           <div className="mt-5 border border-gray-300 bg-white">

//             <div className="bg-[#ececec] py-2 text-center text-[18px] font-semibold text-[#2b5c9b]">
//               Query's Response
//             </div>

//             <div className="flex flex-col gap-4 p-3 lg:flex-row">

//               <div className="flex-1">
//                 <label className="mb-1 block font-bold">
//                   Queried By
//                 </label>

//                 <input
//                   className="h-[35px] w-full border border-gray-400 px-2 outline-none"
//                   value="NFA CORP"
//                 />
//               </div>

//               <div className="flex-1">
//                 <label className="mb-1 block font-bold">
//                   Queried On
//                 </label>

//                 <input
//                   className="h-[35px] w-full border border-gray-400 px-2 outline-none"
//                   value="20/4/2026 4:32 PM"
//                 />
//               </div>
//             </div>

//             <div className="px-3 pb-3">
//               <label className="mb-1 block font-bold">
//                 Query
//               </label>

//               <textarea
//                 className="min-h-[80px] w-full border border-gray-400 p-2 outline-none"
//                 value="test query inbox this query is available or not"
//               />
//             </div>

//             <div className="px-3 pb-3">
//               <label className="mb-1 block font-bold">
//                 Your Response
//               </label>

//               <textarea
//                 className="min-h-[120px] w-full border border-gray-400 p-2 outline-none"
//                 placeholder="Your Response"
//               />
//             </div>

//             <div className="px-3 pb-5">
//               <label className="mb-1 block font-bold">
//                 Supporting Documents
//               </label>

//               <input
//                 type="file"
//                 className="w-full border border-gray-400 p-1"
//               />
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-3 pb-5">

//               <button className="rounded bg-[#45b649] px-5 py-2 font-semibold text-white hover:bg-[#2e9e33]">
//                 Send Response
//               </button>

//               <button className="rounded bg-[#777] px-5 py-2 font-semibold text-white hover:bg-[#555]">
//                 Exit
//               </button>

//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="w-full space-y-5 lg:w-[32%]">

//           {/* Documents */}
//           <div className="border border-gray-400 bg-white p-3">

//             <div className="mb-2 flex items-center justify-between">

//               <label className="font-bold">
//                 Supporting Documents
//               </label>

//               <button className="text-[28px]">
//                 ⬇
//               </button>

//             </div>

//             <div className="border border-gray-300 p-2 text-blue-700 underline">
//               1. TestData.xlsx
//             </div>
//           </div>

//           {/* Workflow History */}
//           <div className="border border-gray-400 bg-white p-3">

//             <label className="font-bold">
//               Workflow History
//             </label>

//             <div className="mt-3 space-y-2 text-[12px]">

//               <p>
//                 Pending for query response to NFA CORP at
//                 level-1 on 20/4/2026 4:32 PM
//               </p>

//               <p>
//                 Pending at NFA CORP at level-1 on
//                 20/4/2026 4:28 PM
//               </p>

//               <p>
//                 Initiated by NFA CORP on 20/4/2026
//                 4:28 PM
//               </p>

//             </div>
//           </div>

//           {/* Query History */}
//           <div className="border border-gray-400 bg-white p-3">

//             <label className="font-bold">
//               Query/Delegate History
//             </label>

//             <div className="mt-3">

//               <label className="font-bold">
//                 Query :
//               </label>

//               <p className="mt-1">
//                 test query inbox this query is available or not
//               </p>

//               <p className="mt-3">
//                 Queried by NFA CORP on 20/4/2026 4:32 PM
//               </p>

//               <hr className="my-3" />

//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewNfaView;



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






const NewNfaView: React.FC<INfaProps> = ({ context, sp }) => {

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
        approver4: item.ApprovalLevel3?.Title || "",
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

export default NewNfaView;
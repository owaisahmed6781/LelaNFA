

import * as React from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Type,
  Pilcrow,
  Highlighter,
  Pen,
  Image as ImageIcon,
  FileText,
  Video,
  Link,
  Table,
  RefreshCcw,
  Code,
  Paperclip,
  Files,
} from "lucide-react";
import { useEffect } from "react"

import { INfaProps } from "../../../webparts/nfa/components/INfaProps"
import DatePickerField from "../../Components/Dateinput";
import { DropdownField } from "../../Components/DropdownField"
import { TextAreaField } from "../../Components/TextAreaField"
import TextEditor from "../../Components/Editor"
import { NumberInput } from "../../Components/NumberInput";
import { InputField } from "../../Components/InputField"
import { AttachmentUpload } from "../../Components/AttachmentUpload"
import CommonButton from "../../Components/CommonButton"
import { MultiSelectDropdown } from "../../Components/MultiSelectDropdown"
import { PplDropdown } from "../../Components/PplDropdown"
import { useMasterList } from "../MasterList/MasterList"

import { useNavigate } from "react-router-dom";


// const inputClass =
//   "h-[32px] w-full rounded-[3px] border border-[#d5d5d5] bg-white px-3 text-[12px] text-[#444] shadow-sm outline-none transition focus:border-[#2f6ea5] focus:ring-0";

const labelClass =
  "mb-1 block text-[11px] font-semibold text-black";

// const toolbarBtn =
//   "flex h-[30px] w-[30px] items-center justify-center border-r border-[#e5e5e5] text-[#222] transition hover:bg-[#efefef]";


interface INFAFormData {

  FunctionName: string
  department: string;
  date: string;
  budgetType: string;
  headsubHead: string;

  project: string;
  projectSubEntity: string[];



  reference: string;
  introduction: string;
  chronology: string;
  commercial: string;
  payment: string;

  liquidatedDamage: string;
  contractPerformance: string;
  defectLiabilityPeriod: string;
  workCompletion: string;

  budgetRemarks: string;
  packageAwardedCost: string;
  budget: string;
  capexSerialNo: string;

  recommendationWithJustification: string;
  contractorName: string;
  annexure: string;

  note1: string;
  note2: string;
  note3: string;
  note4: string;

  workflow: string;
  matrix: string;

}
const NewNfa: React.FC<INfaProps> = ({ context, sp }) => {
  const navigate = useNavigate()

  const { projectMaster, subEntity, FunctionMaster, headSubHead, approverMaster } = useMasterList(sp)

  const [Updated, setUpdated] = React.useState<number | null>(null);
  const [formdata, setFormData] = React.useState<INFAFormData>({

    FunctionName: "",
    department: "",
    date: "",
    budgetType: "Non Budgeted",
    headsubHead: "",
    project: "",
    projectSubEntity: [],
    reference: "",
    introduction: "",
    chronology: "",
    commercial: "",
    payment: "",
    liquidatedDamage: "",
    contractPerformance: "",
    defectLiabilityPeriod: "",
    workCompletion: "",
    budgetRemarks: "",
    packageAwardedCost: "",
    budget: "",
    capexSerialNo: "",
    recommendationWithJustification: "",
    contractorName: "",
    annexure: "",
    note1: "",
    note2: "",
    note3: "",
    note4: "",
    workflow: "",
    matrix: "",
  })




  const [uniqId, setUniqId] = React.useState<string>("");

  const [approver, setApprover] = React.useState<any[]>(
    Array.from({ length: 12 }, () => null)
  );


  const [attachmentsFetch, setAttachmentsfetch] = React.useState<any[]>([]);
  const [attachment, setAttachment] = React.useState("")
  const [fileDraft, setFileDraft] = React.useState<any[]>([]);
  const [uploadedFiles, setUploadedFiles] = React.useState<any[]>([]);
  const [showPopup, setShowPopup] = React.useState(false);
  const [nfaDocItemId, setNfaDocItemId] = React.useState<number | null>(null);




  const approverOptions = approverMaster
    .filter((item) => item.ProjectID === formdata.project)
    .map((item) => ({
      label: item.ApproverName?.Title,
      value: item.ApproverName?.EMail,
      id: item.ApproverName?.Id,
      image: `/_layouts/15/userphoto.aspx?size=S&accountname=${item.ApproverName?.EMail}`,

    }));


  const filteredEntities = subEntity.filter(
    (item) => String(item.ProjectID) === String(formdata.project)
  );











  const handelAproverchange = (index: number, person: any[]) => {

    const updated = [...approver];
    updated[index] = person
    setApprover(updated)

  }

  const getApproverId = (person: any[]): number | null => {
    return person && person.length > 0 ? person[0].id : null;
  };


  const getGUID1 = (): string => {
    return "xxxxx-xxxx-xxxxx-xxxxxx-xxxxx".replace(/x/g, () =>
      Math.floor(Math.random() * 16).toString(16).toUpperCase()

    )
  }


  const handleFileChange = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files);
    setUploadedFiles(fileArray)
  }


  const handeleAddAttachmentId = async () => {

    try {
      const newId = getGUID1()

      const responce = await sp.web.lists.getByTitle("NFADocs")
        .items.add({
          Title: newId,
          UniqNo: newId
        })

      const itemId = responce.Id

      setNfaDocItemId(itemId)
      setUniqId(newId)

      alert("Attachment record created ✅");
    } catch (error) { console.error("Error Create item", error) }

  }



  const handleUploadAttachments = async (itemId: number) => {

    try {

      // if (!nfaDocItemId) {
      //   alert("Click Upload first!");
      //   return
      // }

      // if (!uploadedFiles.length) {
      //   alert("No files selected!");
      //   return
      // }

      for (const file of uploadedFiles) {
        console.log("Uploading file:", file.name);
        await sp.web.lists.getByTitle("NFADocs")
          .items.getById(itemId)
          .attachmentFiles.add(file.name, file);

      }
      setFileDraft([]);
      setUploadedFiles([]);
      setNfaDocItemId(null);

      alert("Files uploaded successfully ✅");

    } catch (error) { console.error("Error Create item", error) }

  }

  const loadAttachments = async (itemId: number) => {
    try {

      const getFile = await sp.web.lists.getByTitle("NFADocs")
        .items.getById(itemId).attachmentFiles();

      setAttachmentsfetch(getFile || []);
    } catch (error) {
      console.error("Error fetching attachments:", error);
    }
  }


  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [key]: value,
    }));
  };



  // const handleSaveNFA = async (status: "Draft" | "Pending") => {

  //   try {

  //     const finalId = uniqId || getGUID1()

  //     const selectedProject = projectMaster.find(
  //       p => String(p.Id) === formdata.project
  //     );

  //     const selectedSubEntities = subEntity
  //       .filter(e => formdata.projectSubEntity.includes(String(e.Id)))
  //       .map(e => e.EntityName)
  //       .join(", ");



  //     const approverFields: Record<string, any> = {};

  //     approver.forEach((person, index) => {
  //       const level = index + 1;
  //       const id = getApproverId(person);

  //       if (id !== null) {
  //         approverFields[`ApprovalLevel${level}Id`] = id;
  //       }
  //     });


  //     if(Updated){

  //    await sp.web.lists
  //       .getByTitle("DigitalApprovalNotes")
  //       .items.getById(Updated).update({
  //         UniqID: finalId,
  //         Status: status,
  //         FunctionName: formdata.department,
  //         RequestedOn: formdata.date,

  //         BudgetedNonBudgted: formdata.budgetType,
  //         HeadSubHead: formdata.headsubHead,

  //         Project: selectedProject?.ProjectName || "",
  //         ProjectSubEntity: selectedSubEntities,

  //         SubjectMatter: formdata.reference,
  //         BriefDesc: formdata.introduction,
  //         Chronology: formdata.chronology,
  //         CommercialProposal: formdata.commercial,
  //         PaymentTerms: formdata.payment,
  //         LiquidatedDamage: formdata.liquidatedDamage,
  //         ContractPerformance: formdata.contractPerformance,
  //         DefectLibilityPeriod: formdata.defectLiabilityPeriod,
  //         WorkCompletionPeriod: formdata.workCompletion,
  //         BudgetDetails: formdata.budgetRemarks,
  //         ApprovalAmount: formdata.packageAwardedCost,
  //         Budget: formdata.budget,
  //         BudgetLines: formdata.capexSerialNo,
  //         RecommendationJust: formdata.recommendationWithJustification,
  //         ContractorName: formdata.contractorName,
  //         AnnexureEnclosure: formdata.annexure,

  //         AdditionalText1: formdata.note1,
  //         AdditionalText2: formdata.note2,
  //         AdditionalText3: formdata.note3,
  //         AdditionalText4: formdata.note4,

  //         ...approverFields,


  //       })
  //    alert(`Updated as ${status}`);

  //     }else{


  //     const res = await sp.web.lists
  //       .getByTitle("DigitalApprovalNotes")
  //       .items.add({
  //         UniqID: finalId,
  //         Status: status,
  //         FunctionName:formdata.department,
  //         RequestedOn:new Date(formdata.date).toLocaleDateString("en-GB"),

  //         BudgetedNonBudgted: formdata.budgetType,
  //         HeadSubHead: formdata.headsubHead,

  //         Project: selectedProject?.ProjectName || "",
  //         ProjectSubEntity: selectedSubEntities,

  //         SubjectMatter: formdata.reference,
  //         BriefDesc: formdata.introduction,
  //         Chronology: formdata.chronology,
  //         CommercialProposal: formdata.commercial,
  //         PaymentTerms: formdata.payment,
  //         LiquidatedDamage: formdata.liquidatedDamage,
  //         ContractPerformance: formdata.contractPerformance,
  //         DefectLibilityPeriod: formdata.defectLiabilityPeriod,
  //         WorkCompletionPeriod: formdata.workCompletion,
  //         BudgetDetails: formdata.budgetRemarks,
  //         ApprovalAmount: formdata.packageAwardedCost,
  //         Budget: formdata.budget,
  //         BudgetLines: formdata.capexSerialNo,
  //         RecommendationJust: formdata.recommendationWithJustification,
  //         ContractorName: formdata.contractorName,
  //         AnnexureEnclosure: formdata.annexure,
  //   	    NatureofApproval:attachment,

  //         AdditionalText1: formdata.note1,
  //         AdditionalText2: formdata.note2,
  //         AdditionalText3: formdata.note3,
  //         AdditionalText4: formdata.note4,

  //         ...approverFields,


  //       })

  //     const itemId = res.Id
  //     setNfaDocItemId(itemId)
  //     await handleUploadAttachments(itemId);
  //     await loadAttachments(itemId);
  //     alert(" succesfully")
  //     console.log("project",)
  //     setUniqId(finalId)
  //     setUpdated(itemId)
  //     }
  //      navigate("/")
  //   }
  //   catch (error) {
  //     console.error("not save in list ", error)
  //   }
  // }


  const handleSaveNFA = async (status: "Draft" | "Pending") => {

    try {

      const finalId = uniqId || getGUID1()

      const selectedProject = projectMaster.find(
        p => String(p.Id) === formdata.project
      );

      const selectedSubEntities = subEntity
        .filter(e => formdata.projectSubEntity.includes(String(e.Id)))
        .map(e => e.EntityName)
        .join(", ");


      const selectedFunction = FunctionMaster.find(
        item => item.Title === formdata.department

      );

      const approverFields: Record<string, any> = {};
      let currentLevel = 0;
      let currentApproverName = "";
      let currentApproverId: number | null = null;


      approver.forEach((person, index) => {
        const level = index + 1;
        const id = getApproverId(person);
        console.log("PERSON →", person);

        if (id !== null) {
          approverFields[`ApprovalLevel${level}Id`] = id;
        }
        if (currentLevel === 0 && id !== null) {
          currentLevel = level;
          currentApproverId = id;
  console.log("PERSON →", currentApproverId);
        }

      });


      // ✅ fetch user details from SharePoint using ID
      if (currentApproverId) {
        const user = await sp.web.getUserById(currentApproverId)();
        currentApproverName = user.Title; // Display name of the user
      }



      if (Updated) {

        await sp.web.lists
          .getByTitle("DigitalApprovalNotes")
          .items.getById(Updated).update({
            UniqID: finalId,
            Status: status,
            FunctionName: formdata.department,

            FunctionID: String(selectedFunction?.Id || ""),
            RequestedOn: formdata.date,

            BudgetedNonBudgted: formdata.budgetType,
            HeadSubHead: formdata.headsubHead,

            Project: selectedProject?.ProjectName || "",
            ProjectSubEntity: selectedSubEntities,

            SubjectMatter: formdata.reference,
            BriefDesc: formdata.introduction,
            Chronology: formdata.chronology,
            CommercialProposal: formdata.commercial,
            PaymentTerms: formdata.payment,
            LiquidatedDamage: formdata.liquidatedDamage,
            ContractPerformance: formdata.contractPerformance,
            DefectLibilityPeriod: formdata.defectLiabilityPeriod,
            WorkCompletionPeriod: formdata.workCompletion,
            BudgetDetails: formdata.budgetRemarks,
            ApprovalAmount: formdata.packageAwardedCost,
            Budget: formdata.budget,
            BudgetLines: formdata.capexSerialNo,
            RecommendationJust: formdata.recommendationWithJustification,
            ContractorName: formdata.contractorName,
            AnnexureEnclosure: formdata.annexure,

            AdditionalText1: formdata.note1,
            AdditionalText2: formdata.note2,
            AdditionalText3: formdata.note3,
            AdditionalText4: formdata.note4,

            ...approverFields,


          })
        alert(`Updated as ${status}`);


      } else {

        const payload1 = {
          UniqID: finalId,
          Status: status,
          FunctionName: formdata.department,

          FunctionID: String(selectedFunction?.Id || ""),

          RequestedOn: new Date(formdata.date).toLocaleDateString("en-GB"),

          BudgetedNonBudgted: formdata.budgetType,
          HeadSubHead: formdata.headsubHead,

          Project: selectedProject?.ProjectName || "",
          ProjectSubEntity: selectedSubEntities,

          SubjectMatter: formdata.reference,
          BriefDesc: formdata.introduction,
          Chronology: formdata.chronology,
          CommercialProposal: formdata.commercial,
          PaymentTerms: formdata.payment,
          LiquidatedDamage: formdata.liquidatedDamage,
          ContractPerformance: formdata.contractPerformance,
          DefectLibilityPeriod: formdata.defectLiabilityPeriod,
          WorkCompletionPeriod: formdata.workCompletion,
          BudgetDetails: formdata.budgetRemarks,
          ApprovalAmount: formdata.packageAwardedCost,
          Budget: formdata.budget,
          BudgetLines: formdata.capexSerialNo,
          RecommendationJust: formdata.recommendationWithJustification,
          ContractorName: formdata.contractorName,
          AnnexureEnclosure: formdata.annexure,
          NatureofApproval: attachment,
          AdditionalText1: formdata.note1,
          AdditionalText2: formdata.note2,
          AdditionalText3: formdata.note3,
          AdditionalText4: formdata.note4,
          ...approverFields,

        }


        const res = await sp.web.lists
          .getByTitle("DigitalApprovalNotes")
          .items.add(payload1);

        const itemId = res.Id


        // const payload2 = {
        //   // UniqID: finalId,
         
        //   FunctionName: formdata.department,
        //   Project: selectedProject?.ProjectName || "",
        //   Amount: formdata.packageAwardedCost,
        //   Entity: selectedProject?.ProjectName || "",
        //   ProjectSubEntity: selectedSubEntities,
        //   FunctionID: String(selectedFunction?.Id || ""),
        //   WFID: String(itemId),
        //   WFLevel: String(currentLevel),
        //   Status: status,
        //   Department: formdata.department,


        //   RequestedOn: new Date(formdata.date).toLocaleDateString("en-GB"),

        //   BudgetedNonBudgted: formdata.budgetType,
        //   HeadSubHead: formdata.headsubHead,



        //   // SubjectMatter: formdata.reference,
        //   // BriefDesc: formdata.introduction,
        //   // Chronology: formdata.chronology,
        //   // CommercialProposal: formdata.commercial,
        //   // PaymentTerms: formdata.payment,
        //   // LiquidatedDamage: formdata.liquidatedDamage,
        //   // ContractPerformance: formdata.contractPerformance,
        //   // DefectLibilityPeriod: formdata.defectLiabilityPeriod,
        //   // WorkCompletionPeriod: formdata.workCompletion,
        //   // BudgetDetails: formdata.budgetRemarks,
        //   // ApprovalAmount: formdata.packageAwardedCost,
        //   // Budget: formdata.budget,
        //   // BudgetLines: formdata.capexSerialNo,
        //   // RecommendationJust: formdata.recommendationWithJustification,
        //   // ContractorName: formdata.contractorName,
        //   // AnnexureEnclosure: formdata.annexure,
        //   // NatureofApproval: attachment,
        //   // AdditionalText1: formdata.note1,
        //   // AdditionalText2: formdata.note2,
        //   // AdditionalText3: formdata.note3,
        //   // AdditionalText4: formdata.note4,
        //   // ...approverFields,

        // }



        // await sp.web.lists
        //   .getByTitle("DashboardList")
        //   .items.add(payload2);



        const payload3 = {

          WFID: String(itemId),
          FunctionID: String(selectedFunction?.Id || ""),
          FunctionName: formdata.department,
          Project: selectedProject?.ProjectName || "",
          Amount: formdata.packageAwardedCost,
          Status: status,
          PartyName: formdata.contractorName,

          PendingAt: currentApproverName || "",

          WFLevel: String(currentLevel),
          Department: formdata.department,
          PPLPendingAtId: currentApproverId,


        }
        console.log("payload3 →", JSON.stringify(payload3));

        await sp.web.lists
          .getByTitle("WFLogList")
          .items.add(payload3);



        setNfaDocItemId(itemId)
        await handleUploadAttachments(itemId);
        await loadAttachments(itemId);
        alert(" succesfully")
        navigate("/")
        setUniqId(finalId)
        setUpdated(itemId)
      }
    }
    catch (error) {
      console.error("not save in list ", error)
      
    }
  }


  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      projectSubEntity: [],
      approver: []

    }));
  }, [formdata.project]);

  return (
    <div className="w-full   outline-none shadow-sm focus:shadow-md transition bg-white text-[12px] font-sans  px-2 ">
      <div className="mx-auto w-full max-w-[860px]   bg-white ">
        {/* Header */}
        <div className="  px-4 py-2">
          <h2 className="text-center text-[14px] font-semibold text-[#2f6ea5]">
            Fill below details to submit Note for Approval
          </h2>
        </div>

        {/* Body */}
        <div className="p-4 px-[80px]">
          <div className="flex flex-wrap -mx-3 ">
            {/* Originator Department */}
            <div className="w-full md:w-1/2 px-3 mb-3">
              <label className={labelClass}>Originator Department</label>

              <DropdownField
                label=""
                value={formdata.department}

                onChange={(v) => handleChange("department", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[
                  { label: "-Select Function-", value: "" },
                  ...FunctionMaster.map((item) => ({
                    label: item.Title,
                    value: item.Title
                    //  value:String(item.Id)

                  }))
                ]}
              />
            </div>

            {/* Date */}
            <div className="w-full md:w-1/2 px-3 mb-3">
              <label className={labelClass}>Date</label>

              <DatePickerField
                label=" "
                value={formdata.date}
                onChange={(v) => handleChange("date", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"

              />
            </div>

            {/* Budgeted / Non Budgeted */}
            <div className="w-full md:w-1/2 px-3 mb-3">
              <label className={labelClass}>
                Budgeted / Non Budgeted
                <span className="text-red-600">*</span>
              </label>

              <DropdownField
                label=""
                value={formdata.budgetType}
                onChange={(v) => handleChange("budgetType", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[

                  { label: "Non Budgeted", value: "Non Budgeted" },
                  { label: " Budgeted", value: " Budgeted" },

                ]}
              />
            </div>

            {/* Head/Sub-Head */}
            <div className="w-full md:w-1/2 px-3 mb-3">
              <label className={labelClass}>Head/Sub-Head</label>

              <DropdownField
                label=""
                value={formdata.headsubHead}
                onChange={(v) => handleChange("headsubHead", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[
                  { label: "-Select Head-", value: "" },
                  ...headSubHead.map((item) => ({
                    label: item.HeadName,
                    value: item.HeadName
                  }))
                ]}
              />
            </div>

            {/* Project */}
            <div className="w-full md:w-1/2 px-3 mb-3">
              <label className={labelClass}>
                Project<span className="text-red-600">*</span>
              </label>

              <DropdownField
                label=""
                value={formdata.project}
                onChange={(v) => handleChange("project", v)
                }

                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[
                  { label: "-Select Project-", value: "" },

                  ...projectMaster.map((item) => ({
                    label: item.ProjectName,
                    // value: item.ProjectName
                    value: String(item.Id),
                  }))

                ]}
              />
            </div>

            {/* Project Sub-Entity */}
            <div className="w-full md:w-1/2 px-3 mb-3">
              <label className={labelClass}>Project Sub-Entity</label>

              <MultiSelectDropdown
                label=""
                value={formdata.projectSubEntity}

                onChange={(v: string[]) => handleChange("projectSubEntity", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[

                  ...filteredEntities.map((item) => ({
                    label: item.EntityName,
                    // value: item.EntityName
                    value: String(item.Id),
                  }))

                ]}
              />
            </div>
          </div>

          {/* Reference / Subject */}
          <div className=" ">
            <label className={labelClass}>
              Reference / Subject<span className="text-red-600">*</span>
            </label>

            <TextAreaField
              label=""
              rows={2}
              value={formdata.reference}
              onChange={(v) => handleChange("reference", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>

          {/* Editor */}
          <div className="mt-3">
            <label className={labelClass}>
              Introduction / Preamble / Background
            </label>
            <TextEditor
              label=""
              value={formdata.introduction}
              onChange={(v) => handleChange("introduction", v)}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Chronology
            </label>
            <TextEditor
              label=""
              value={formdata.chronology}
              onChange={(v) => handleChange("chronology", v)}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Commercial Propasal/s
            </label>
            <TextEditor
              label=""
              value={formdata.commercial}
              onChange={(v) => handleChange("commercial", v)}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Payment Terms
            </label>
            <TextEditor
              label=""
              value={formdata.payment}
              onChange={(v) => handleChange("payment", v)}
            />
          </div>


          <div className="mt-3">
            <label className={labelClass}>
              Liquidated Damage <span className=" text-red-600">*</span>
            </label>
            <TextAreaField
              label=""
              rows={2}
              value={formdata.liquidatedDamage}
              onChange={(v) => handleChange("liquidatedDamage", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Contaract Performance Guarantee <span className=" text-red-600">*</span>
            </label>
            <TextAreaField
              label=""
              rows={2}
              value={formdata.contractPerformance}
              onChange={(v) => handleChange("contractPerformance", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>

          <div className="mt-3">
            <label className={labelClass}>
              Defect Liablity Period <span className=" text-red-600">*</span>
            </label>
            <TextAreaField
              label=""
              rows={2}
              value={formdata.defectLiabilityPeriod}
              onChange={(v) => handleChange("defectLiabilityPeriod", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Work  Completion Period <span className=" text-red-600">*</span>
            </label>
            <TextAreaField
              label=""

              rows={2}
              value={formdata.workCompletion}
              onChange={(v) => handleChange("workCompletion", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Budget  Remarks
            </label>
            <TextAreaField
              label=""

              rows={2}
              value={formdata.budgetRemarks}
              onChange={(v) => handleChange("budgetRemarks", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="flex gap-4">
            <div className=" w-1/2 ">
              <label className={labelClass}>
                Package Awraded Cost  <span className=" text-red-600">*</span>
              </label>
              <NumberInput
                label=""
                placeholder="0.00"
                value={formdata.packageAwardedCost}
                onChange={(v: any) => handleChange("packageAwardedCost", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
              />
            </div>
            <div className=" w-1/2 ">
              <label className={labelClass}>
                Budget  <span className=" text-red-600">*</span>
              </label>
              <NumberInput
                label=""
                placeholder="0.00"
                value={formdata.budget}
                onChange={(v: any) => handleChange("budget", v)}
                className="h-[30px] w-full rounded border border-gray-300 bg-white px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
              />
            </div>
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Capex Serial No
            </label>
            <TextAreaField
              label=""
              rows={2}
              value={formdata.capexSerialNo}
              onChange={(v) => handleChange("capexSerialNo", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Recommendation with justification
            </label>
            <TextEditor
              label=""
              value={formdata.recommendationWithJustification}
              onChange={(v) => handleChange("recommendationWithJustification", v)}
            />
          </div>

          <div className=" mt-3 ">
            <label className={labelClass}>
              Contractor Name  <span className=" text-red-600">*</span>
            </label>
            <InputField
              label=""
              placeholder="Enter  Contractor Name"
              value={formdata.contractorName}
              onChange={(v) => handleChange("contractorName", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Annexure / Enclosure (if any)
            </label>
            <TextAreaField
              label=""
              placeholder="Enter  Annexure / Enclosure (if any)"
              rows={2}
              value={formdata.annexure}
              onChange={(v) => handleChange("annexure", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Note 1
            </label>
            <TextAreaField
              label=""
              placeholder="Enter Note-1"
              rows={1}
              value={formdata.note1}
              onChange={(v) => handleChange("note1", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Note 2
            </label>
            <TextAreaField
              label=""
              placeholder="Enter  Note-2"
              rows={1}
              value={formdata.note2}
              onChange={(v) => handleChange("note2", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Note 3
            </label>
            <TextAreaField
              label=""
              placeholder="Enter  Note-3"
              rows={1}
              value={formdata.note3}
              onChange={(v) => handleChange("note3", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass}>
              Note 4
            </label>
            <TextAreaField
              label=""
              placeholder="Enter  Note-4"
              rows={1}
              value={formdata.note4}
              onChange={(v) => handleChange("note4", v)}
              className={`w-full resize-none rounded-[3px] border border-[#d5d5d5] bg-white px-3 py-2 text-[12px] text-[#444] shadow-sm outline-none transition placeholder:text-[#999] focus:border-[#2f6ea5] focus:ring-0`}
            />
          </div>
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className={labelClass}>
                Select option how to execute workflow
              </label>
              <DropdownField
                disabled={false}
                label=""
                value={formdata.workflow}
                onChange={(v) => handleChange("workflow", v)}
                className="pointer-events-none h-[30px] w-full rounded border border-gray-300 bg-gray-600 px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[

                  { label: "-Select-", value: "MANUAL " },
                  { label: "Auto ", value: "Auto" },

                ]}
              />

            </div>
            <div className="w-1/2">
              <label className={labelClass}>
                DOA Matrix
              </label>
              <DropdownField
                label=""
                value={formdata.matrix}
                onChange={(v) => handleChange("matrix", v)}
                className="pointer-events-none h-[30px] w-full rounded border border-gray-300 bg-gray-600 px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[
                  { label: "-Select-", value: "" },
                  { label: "DOA Matrix A", value: "DOA Matrix A" },
                  { label: "DOA Matrix B", value: "DOA Matrix B" },

                ]}
              />
            </div>
          </div>
          <div className="flex flex-wrap -mx-2">
            {approver.map((val, index) => (
              <div key={index} className="w-1/4 px-4 mb-5">
                <label className={labelClass}>
                  Approvel Level {index + 1}  {index === 0 && <span className="text-red-600">*</span>}
                </label>


                <PplDropdown

                  context={context}
                  options={approverOptions}
                  value={val}
                  onChange={(person) => handelAproverchange(index, person)}
                  required={index === 0}
                  placeholder=""
                />
              </div >
            ))}


          </div >

          <div className="flex gap-4">
            <div className="w-1/2">
              <label className={labelClass}>
                Select Attachment
              </label>
              <DropdownField
                disabled={false}
                label=""
                value={attachment}
                onChange={(value: string) => setAttachment(value)}
                className=" h-[30px] w-full rounded border border-gray-300 bg-gray-600 px-2 text-[12px] text-gray-700 outline-none focus:border-gray-400"
                options={[

                  { label: "-Select-", value: "" },
                  { label: "BOQ ", value: "BOQ" },
                  { label: "Supporting Document ", value: "supportingDocument" },
                  { label: "Other Document ", value: "otherDocument" },

                ]}
              />

              <div className=" max-h-32 overflow-auto">
                {attachmentsFetch.length > 0 && (
                  <ol className="list-decimal pl-4 space-y-1">
                    {attachmentsFetch.map((file: any, index: number) => (
                      <li key={index}>
                        📎{" "}
                        <a
                          href={file.ServerRelativeUrl}
                          target="_blank"
                          className="text-blue-600 underline"
                        >
                          {file.FileName}
                        </a>
                      </li>
                    ))}
                  </ol>
                )}


              </div>

            </div>
            <div className="w-1/2">
              <label className={`${labelClass} flex items-center gap-1`}>
                Attachment <Paperclip size={12} />
              </label>

              <button
                className="w-full h-[30px] border border-gray-300 rounded bg-gray-100 text-[12px]"
                disabled={!attachment}
                onClick={async () => {
                  if (!attachment) {
                    alert("Please select attachment type first!");
                    return;
                  }
                  setShowPopup(true)
                  if (nfaDocItemId) {
                    await loadAttachments(nfaDocItemId);

                  }
                  // await handeleAddAttachmentId();
                }}
              >
                Upload Attachment
              </button>

              {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">

                  <div className="bg-white rounded-lg w-[420px] shadow-lg overflow-hidden">

                    {/* Header */}
                    <div className="flex justify-between items-center px-4 py-3 border-b">
                      <h3 className="text-sm font-semibold">
                        Upload {attachment}
                      </h3>

                      <button
                        onClick={() => setShowPopup(false)}
                        className="text-gray-500 hover:text-black"
                      >
                        ✕
                      </button>
                    </div>

                    {/* Body */}
                    <div className="p-4 space-y-3">

                      {/* Upload Input */}
                      <AttachmentUpload
                        accept=".pdf,.jpg,.jpeg"
                        label=""
                        multiple
                        onChange={(files: FileList | null) => {
                          const fileArray = files ? Array.from(files) : [];
                          setFileDraft(fileArray);
                          handleFileChange(files)
                        }}


                      />


                      {/* File List Box */}
                      <div className=" max-h-32 overflow-auto">

                        <div className="text-xs text-gray-700">
                          {uploadedFiles.length > 0 && (
                            <ol className="list-decimal pl-4 space-y-1">
                              {uploadedFiles.map((file: any, index: number) => (
                                <li key={index} className="truncate">
                                  📎 {file.name}
                                </li>
                              ))}
                            </ol>
                          )}


                        </div>

                      </div>

                    </div>

                    {/* Footer */}


                    <div className=" flex justify-between items-center gap-2 px-4 py-3 border-t bg-gray-50">
                      <button
                        className={`  px-3 py-1 text-xs rounded text-white transition
                        ${fileDraft?.length ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"}`}
                        disabled={!fileDraft?.length}

                        onClick={async () => {
                          if (!fileDraft?.length) return;
                          setUploadedFiles(fileDraft);
                          await handeleAddAttachmentId();

                        }}
                      >
                        Attch
                      </button>
                      <div className="flex gap-2">

                        <button
                          className="px-3 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                          onClick={() => setShowPopup(false)}
                        >
                          Cancel
                        </button>

                        <button
                          className={`px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 ${uploadedFiles?.length ? "bg-blue-600 text-white rounded " : "cursor-not-allowed"}`}
                          onClick={async () => {

                            if (nfaDocItemId) {
                              await handleUploadAttachments(nfaDocItemId);
                              await loadAttachments(nfaDocItemId);

                            }


                            setShowPopup(false);
                          }}
                        >
                          Done
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}



            </div>



          </div>
          <div className="gap-4 flex justify-center  mt-6">
            <CommonButton

              text="Submit"
              variant="Submit"

              onClick={() => handleSaveNFA("Pending")}
              className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

            />
            <CommonButton

              text="Save as Draft"
              variant="SaveasDraft"
              onClick={() => handleSaveNFA("Draft")}
              className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

            />
            <CommonButton

              text="Cancel"
              variant="Cancel"
              onClick={() => alert("Cancel")}
              className="   bg-[#1f1f1f]  font-semibold text-white hover:bg-black"

            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default NewNfa;


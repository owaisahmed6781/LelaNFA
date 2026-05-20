import * as React from "react";
import { WebPartContext } from "@microsoft/sp-webpart-base";
import { SPFI } from "@pnp/sp";

import { InputField } from "./Components/InputField";
import { TextAreaField } from "./Components/TextAreaField";
import { DropdownField } from "./Components/DropdownField";
import { CheckboxField } from "./Components/CheckboxField";
import { RadioGroup } from "./Components/RadioGroup";

import { AttachmentUpload } from "./Components/AttachmentUpload";
import { PeopleInput } from "./Components/PeopleInput";
import DatePickerField from "./Components/Dateinput";

import { SearchInput } from "./Components/SearchInput";
import { NumberInput } from "./Components/NumberInput";
import { PasswordInput } from "./Components/PasswordInput";
import { EmailInput } from "./Components/EmailInput";
import { PhoneInput } from "./Components/PhoneInput";
import { MultiSelectDropdown } from "./Components/MultiSelectDropdown";
import { ToggleSwitch } from "./Components/ToggleSwitch";
import { FilePreviewCard } from "./Components/FilePreviewCard";
import { TagsInput } from "./Components/TagsInput";

import { CommonTable } from "./Components/CommonTable";
import { StatusBadge } from "./Components/StatusBadge";
import { Tabs } from "./Components/Tabs";
import { Stepper } from "./Components/Stepper";
import { Loader } from "./Components/Loader";
import { EmptyState } from "./Components/EmptyState";
import { Toast } from "./Components/Toast";
import { Accordion } from "./Components/Accordion";
import { Pagination } from "./Components/Pagination";
import { ProgressBar } from "./Components/ProgressBar";
import { SectionTitle } from "./Components/SectionTitle";
import { ValidationMessage } from "./Components/ValidationMessage";
import { SuccessMessage } from "./Components/SuccessMessage";
import { ErrorMessage } from "./Components/ErrorMessage";
import CommonButton from "./Components/CommonButton";

interface ICommonComponetProps {
  context: WebPartContext;
  sp: SPFI;
}

const CommonComponentsPreview: React.FC<ICommonComponetProps> = ({
  context,
  sp,
}) => {
  const [search, setSearch] = React.useState("");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [manager, setManager] = React.useState<any[]>([]);
  const [description, setDescription] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [skills, setSkills] = React.useState<string[]>([]);
  const [gender, setGender] = React.useState("");
  const [agree, setAgree] = React.useState(false);
  const [toggle, setToggle] = React.useState(false);
  const [date, setDate] = React.useState("");
  const [activeTab, setActiveTab] = React.useState("Profile");
  const [page, setPage] = React.useState(1);
  const [showModal, setShowModal] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <SectionTitle title="All Reusable Components" />

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold">Input Components</h2>

          <div className="mb-5">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search..."
            />
          </div>

          <div className="flex flex-wrap gap-5">
            <div className="w-full md:w-[48%]">
              <InputField
                label="Employee Name"
                value={name}
                onChange={setName}
                placeholder="Enter employee name"
              />
            </div>

            <div className="w-full md:w-[48%]">
              <EmailInput label="Email" value={email} onChange={setEmail} />
            </div>

            <div className="w-full md:w-[48%]">
              <PhoneInput
                label="Phone Number"
                value={phone}
                onChange={setPhone}
              />
            </div>

            <div className="w-full md:w-[48%]">
              <PasswordInput
                label="Password"
                value={password}
                onChange={setPassword}
              />
            </div>

            <div className="w-full md:w-[48%]">
              <NumberInput label="Amount" value={amount} onChange={setAmount} />
            </div>

            <div className="w-full md:w-[48%]">
              <DatePickerField
                label="Joining Date"
                value={date}
                onChange={setDate}
              />
            </div>

            <div className="w-full md:w-[48%]">
              <PeopleInput
                label="Manager"
                context={context}
                onChange={setManager}
              />
            </div>

            <div className="w-full md:w-[48%]">
              <DropdownField
                label="Department"
                value={department}
                onChange={setDepartment}
                options={[
                  { label: "HR", value: "hr" },
                  { label: "IT", value: "it" },
                  { label: "Finance", value: "finance" },
                ]}
              />
            </div>

            <div className="w-full md:w-[48%]">
              <MultiSelectDropdown
                label="Skills"
                value={skills}
                onChange={setSkills}
                options={[
                  { label: "React", value: "react" },
                  { label: "SPFx", value: "spfx" },
                  { label: "Tailwind", value: "tailwind" },
                ]}
              />
            </div>

            <div className="w-full md:w-[48%]">
              <RadioGroup
                label="Gender"
                value={gender}
                onChange={setGender}
                options={[
                  { label: "Male", value: "male" },
                  { label: "Female", value: "female" },
                ]}
              />
            </div>

            <div className="flex w-full items-center gap-6 md:w-[48%]">
              <CheckboxField
                label="I Agree"
                checked={agree}
                onChange={setAgree}
              />

              <ToggleSwitch checked={toggle} onChange={setToggle} />
            </div>

            <div className="w-full">
              <TextAreaField
                label="Description"
                value={description}
                onChange={setDescription}
                placeholder="Enter description"
              />
            </div>

            <div className="w-full">
              <AttachmentUpload
                label="Upload File"
                onChange={(files) => console.log(files)}
              />
            </div>

            <div className="w-full">
              <FilePreviewCard fileName="EmployeeProfile.pdf" />
            </div>

            <div className="w-full">
              <TagsInput tags={["React", "SPFx", "Tailwind"]} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold">Navigation Components</h2>

          <div className="space-y-6">
            <Tabs
              tabs={["Profile", "Leave", "Documents"]}
              active={activeTab}
              onChange={setActiveTab}
            />

            <Stepper steps={["Draft", "Review", "Approve"]} active={1} />

            <Pagination page={page} total={5} onChange={setPage} />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold">Status Components</h2>

          <div className="mb-6 flex flex-wrap gap-3">
            <StatusBadge status="Approved" />
            <StatusBadge status="Pending" />
            <StatusBadge status="Rejected" />
          </div>

          <div className="mb-6">
            <ProgressBar value={70} />
          </div>

          <div className="space-y-3">
            <ValidationMessage message="This field is required" />
            <SuccessMessage message="Data saved successfully" />
            <ErrorMessage message="Something went wrong" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold">Other Components</h2>

          <div className="space-y-6">
            <Accordion title="Employee Details">
              <p className="text-sm text-gray-600">
                This is accordion content for employee details.
              </p>
            </Accordion>

            <CommonTable
              columns={["Name", "Department", "Status"]}
              data={[
                {
                  Name: "Saif",
                  Department: "IT",
                  Status: "Approved",
                },
                {
                  Name: "Ali",
                  Department: "HR",
                  Status: "Pending",
                },
              ]}
            />

            <Loader />

            <EmptyState message="No data found" />

            <div className="flex gap-4">
              <CommonButton
                text="Back"
                variant="back"
                onClick={() => alert("Back")}
              />

              <CommonButton
                text="Submit"
                variant="submit"
                onClick={() => alert("Submitted")}
              />

              <CommonButton
                text="Approve"
                variant="approve"
                onClick={() => alert("Approved")}
              />

              <CommonButton
                text="Reject"
                variant="reject"
                onClick={() => alert("Rejected")}
              />
            </div>
          </div>
        </div>

        <Toast message="Saved Successfully" />
      </div>
    </div>
  );
};

export default CommonComponentsPreview;

import * as React from "react";
import CommonComponentsPreview from "../../../Share/CommonComponet";
import { INfaProps } from "./INfaProps";
import "../../../Share/styles/global.scss";
import { TextAreaField } from "../../../Share/Components/TextAreaField";
import CommonButton from "../../../Share/Components/CommonButton";

import { Editor } from 'primereact/editor';
import { useState } from "react";
import ApprovalChain from "../../../Share/Components/ApprovalChain";
        

const dummyApprovals = [
  {
    name: 'Ali',
    role: 'HR',
    status: 'Approved' as const,
    date: '18 Apr 2026',
  },
  {
    name: 'Pawan',
    role: 'Manager',
    status: 'Pending' as const,
    date: '19 Apr 2026',
  },
  {
    name: 'Saif',
    role: 'Director',
    status: 'Waiting' as const,
  },
];

const Nfa: React.FC<INfaProps> = ({ context, sp }) => {
    const [text, setText] = useState('');
  return (
    <>
      <h1 className="pageTitle">Saif</h1>
      <div className="card">
        <h2 className="sectionTitle">Employee Information</h2>

        <div className="inputWrapper">
          <label className="inputLabel">Employee Name</label>
          <input className="inputField" />
          <TextAreaField
            label="Description"
            value={""}
            onChange={() => {}}
            placeholder="Enter description"
          />
          

        </div>
       <div className="card">
            <Editor value={text} onTextChange={(e) => setText("")} style={{ height: '320px' }} />
        </div>
<ApprovalChain
  title="Leave Request Approval"
  approvals={dummyApprovals}
/>
        <CommonButton
        type="button"
         variant="submit"
         onClick={() => alert("Submitted")} 
        text="Submit"
        />
      </div>

      <CommonComponentsPreview context={context} sp={sp} />
    </>
  );
};

export default Nfa;

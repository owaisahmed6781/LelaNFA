// import React from "react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// interface TextEditorProps {
//   label?: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   className?: string;
//   required?: boolean;
// }

// const TextEditor: React.FC<TextEditorProps> = ({
//   label,
//   value,
//   onChange,
//   placeholder = "Write here...",
//   className = "",
//   required = false,
// }) => {
//   return (
//     <div className={`mt-3 w-full ${className}`}>
//       {label && (
//         <label className="mb-1 block text-[12px] font-semibold text-[#333]">
//           {label} {required && <span className="text-red-600">*</span>}
//         </label>
//       )}

//       <div className={`${className}rounded border border-gray-300 bg-white`}>
//         <ReactQuill value={value} onChange={onChange} placeholder={placeholder} />
//       </div>
//     </div>
//   );
// };

// export default TextEditor;



import React from "react";
import { Editor } from "primereact/editor";

interface CommonEditorProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  height?: string;
  className?: string;
  required?: boolean;
}

const TextEditor: React.FC<CommonEditorProps> = ({
  label,
  value,
  onChange,
  height = "200px",
  className = "",
  required = false,
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="mb-1 block text-[12px] font-semibold text-[#333]">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}

      <div className="rounded border border-gray-300 bg-white">
        <Editor
          value={value}
          onTextChange={(e) =>{ 
             const temp = document.createElement("div");
              temp.innerHTML = e.htmlValue || "";
            onChange(temp.textContent|| "")}}
             
          style={{ height }}
        />
      </div>
    </div>
  );
};

export default TextEditor;
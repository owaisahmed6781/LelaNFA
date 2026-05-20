// import * as React from "react";
// import {
//   PeoplePicker,
//   PrincipalType,
// } from "@pnp/spfx-controls-react/lib/controls/peoplepicker";
// import { WebPartContext } from "@microsoft/sp-webpart-base";

// interface IPeopleInputProps {
//   label?: string;
//   context: WebPartContext;
// // options?: any[];
//   value?: any[]; // selected users
//   onChange: (items: any[]) => void;
//   required?: boolean;
//   disabled?: boolean;
//   placeholder?: string;
// }

// export const PplDropdown: React.FC<IPeopleInputProps> = ({
//   label,
//   value = [],
// //   options = [],
//   context,
//   onChange,
//   required = false,
//   disabled = false,
//   placeholder = "Select user",
// }) => {

//   const peoplePickerContext: any = {
//     absoluteUrl: context.pageContext.web.absoluteUrl,
//     msGraphClientFactory: context.msGraphClientFactory,
//     spHttpClient: context.spHttpClient,
//   };

//   return (
//     <div className="w-full mb-3">

//       {label && (
//         <label className="mb-1 block text-[11px] font-semibold text-black">
//           {label}
//           {required && <span className="text-red-600">*</span>}
//         </label>
//       )}

//       <div className="border border-gray-300 rounded px-2 py-1 bg-white">
//         <PeoplePicker
//           context={peoplePickerContext}
//           personSelectionLimit={1}
//           showtooltip={true}
//           required={required}
//           disabled={disabled}
//           ensureUser={true}
//           principalTypes={[PrincipalType.User]}
//           resolveDelay={300}

//           defaultSelectedUsers={
//             value?.length > 0
//               ? [value[0]?.secondaryText || value[0]?.email]
//               : []
//           }

//           onChange={(items:any) => {
//             const formatted = items.map((item:any) => ({
//               id: item.id,
//               name: item.text,
//               email: item.secondaryText,
//             }));
//             onChange(formatted);
//           }}
//         />
//       </div>
//     </div>
//   );
// };



import * as React from "react";
import { WebPartContext } from "@microsoft/sp-webpart-base";
interface IUser {
  id: number;
  label: string;
  value: string;
  image?: string;
}

interface IProps {
  label?: string;
  context: WebPartContext;
  options: IUser[];
  value?: IUser[];
  onChange: (items: IUser[]) => void;
  required?: boolean;
  placeholder?: string;
}

export const PplDropdown: React.FC<IProps> = ({
  label,
  options,
  value = [],
  onChange,
  context,
  required = false,
  placeholder = "Select user",
}) => {
  // const [search, setSearch] = React.useState("");
  const [open, setOpen] = React.useState(false);

  // const filtered = options.filter((item) =>
  //   item.label.toLowerCase().includes(search.toLowerCase())
  // );

  const selected = value?.[0];

  return (
    <div className="w-full mb-3 relative">
      {label && (
        <label className="mb-1 block text-[11px] font-semibold text-black">
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
      )}

      {/* Input box */}
      <div
        className="border border-gray-300 rounded px-2 py-1 bg-white cursor-pointer flex items-center gap-2"
        onClick={() => setOpen(!open)}
      >
        {selected?.image && (
          <img src={selected.image} alt="" className="w-4 h-4 rounded-full" />
        )}

        {/* <input
          type="text"
          className="outline-none w-full text-sm"
          placeholder={placeholder}
          value={search || selected?.label || ""}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpen(true);
          }}
        /> */}


          <span className="text-sm h-6">
            {selected?.label || placeholder}
          </span>
          <span></span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-10 w-full bg-white border rounded shadow max-h-48 overflow-auto">
          {/* {filtered.length > 0 ? ( */}
          {options.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                onChange([item]);
                // setSearch("");
                setOpen(false);
              }}
            >
              {item.image && (
                <img src={item.image} className=" w-4 h-4 rounded-full" />
              )}
              <span>{item.label}</span>
            </div>
          ))}
      
        </div>
      )}
    </div>
  );
};


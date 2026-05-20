import * as React from 'react';

import { PeoplePicker, PrincipalType, } from "@pnp/spfx-controls-react/lib/controls/peoplepicker";
import { WebPartContext } from '@microsoft/sp-webpart-base';

interface IPeopleInputProps {
  label: string;
  context: WebPartContext;
  onChange: (items: any[]) => void;
  required?: boolean;
  options?: any[];
  value?: any[]
 
}

export const PeopleInput: React.FC<IPeopleInputProps> = ({
  label,
  value = [],
  options = [],
  context,
  onChange,
  required = false,
  
}) => {

 

 const peoplePickerContext:any = {
    absoluteUrl: context.pageContext.web.absoluteUrl,
    msGraphClientFactory: context.msGraphClientFactory,
    spHttpClient: context.spHttpClient,
  };


  return (
    <div className="mb-4 w-full">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
{/* className="rounded-xl border border-gray-300 bg-white p-2" */}
      <div >
        <PeoplePicker

          context={peoplePickerContext}
        // context={context as any}
          personSelectionLimit={1}
          showtooltip={true}
          required={required}
          ensureUser={true}
          principalTypes={[PrincipalType.User]}
          resolveDelay={300}
          onChange={onChange}
          
          

        />
      </div>
    </div>
  );
};
import React from "react";



export type Column<T> = {
  header: string;
  accessor: keyof T;
  headerClassName?: string;
   cellClassName?: string;
};


type CommonTableProps = {
  columns: Column<any>[];
  data?: any[];
  message?: string;

};

export const CommonTable = ({
  columns,
  data = [],
  message = "Please click on search button to download report",

}: CommonTableProps) => {
  return (
    <div className="w-full overflow-x-auto py-6">
      <table className="w-full border-collapse text-left text-[11px]">
        <thead>
          <tr className="bg-gradient-to-b from-[#3f95c8] to-[#1d6f9f]  text-white px-3 py-4">
            {columns.map((col, index) => (
              <th
                key={index}
                className={`${col.headerClassName || ''}border border-[#b7b7b7] px-1 py-[5px] font-bold capitalize`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr key={index} className="bg-white">
                {columns.map((col, index) => (
                  <td
                    key={index}
                    className={`border border-[#cfcfcf] px-1 py-[4px] ${col.cellClassName || ''}`}
                  >
                    {row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="border border-[#cfcfcf] bg-[#f5f5f5] px-1 py-[4px] text-[10px] text-black"
              >
                {message}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
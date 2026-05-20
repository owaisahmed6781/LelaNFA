import React from "react";

export const CommonTable = ({ columns, data,headerClassName }: any) => (
  <div className="overflow-x-auto  border border-gray-200">
    <table className="w-full text-left">
      <thead  className={headerClassName || "bg-gray-100"}>
        <tr>
          {columns.map((col: string) => (
            <th key={col} className="px-4 py-3">{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row: any, i: number) => (
          <tr key={i} className="border-t">
            {columns.map((col: string) => (
              <td key={col} className="px-4 py-3">{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
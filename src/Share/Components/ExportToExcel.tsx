// import * as React from "react";
// import { FileSpreadsheet } from "lucide-react";
// // import * as XLSX from "xlsx";
// import * as XLSX from "xlsx-js-style";
// import { saveAs } from "file-saver";

// type ExportToExcelProps<T extends Record<string, any>> = {
//   data: T[];
//   fileName?: string;
//   sheetName?: string;
//   buttonText?: string;
//   className?: string;
// };

// const ExportToExcel = <T extends Record<string, any>>({
//   data,
//   fileName = "table-data",
//   sheetName = "Sheet1",
//   buttonText = "Export to Excel",
//   className = "",
// }: ExportToExcelProps<T>) => {
//   const handleExport = () => {
//     if (!data || data.length === 0) {
//       alert("No data available to export");
//       return;
//     }

//     const worksheet = XLSX.utils.json_to_sheet(data);
//     const workbook = XLSX.utils.book_new();

//     XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });

//     const fileData = new Blob([excelBuffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
//     });

//     saveAs(fileData, `${fileName}.xlsx`);
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleExport}
//     //   className={`border border-[#8ea3d2] bg-[#f4f6ff] px-2 py-[2px] text-[12px] text-[#3b5bbb] hover:bg-[#e9edff] ${className}`}
//      className={`inline-flex items-center gap-2 border border-green-400 bg-green-50 px-2 py-[2px] text-[12px] text-green-700 hover:bg-green-100 transition ${className}`}
//     >
          
//       {buttonText}
//       <FileSpreadsheet size={14} />
//     </button>
//   );
// };

// export default ExportToExcel;









import * as React from "react";
import { FileSpreadsheet } from "lucide-react";
import * as XLSX from "xlsx-js-style";
import { saveAs } from "file-saver";

type ExportToExcelProps<T extends Record<string, any>> = {
  data: T[];
  fileName?: string;
  sheetName?: string;
  buttonText?: string;
  className?: string;
   headerColor?: string;
};

const ExportToExcel = <T extends Record<string, any>>({
  data,
  fileName = "table-data",
  sheetName = "Sheet1",
  buttonText = "Export to Excel",
  className = "",
  headerColor = "#4472C4",
}: ExportToExcelProps<T>) => {
  const handleExport = () => {
    if (!data || data.length === 0) {
      alert("No data available to export");
      return;
    }

    // Convert JSON to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Get all keys
    const headers = Object.keys(data[0]);

    // Header Styling
    headers.forEach((header, index) => {
      const cellAddress = XLSX.utils.encode_cell({
        r: 0,
        c: index,
      });

      if (worksheet[cellAddress]) {
        worksheet[cellAddress].s = {
          font: {
            bold: true,
            color: { rgb: "FFFFFF" },
            sz: 12,
          },
          fill: {
              patternType: "solid",
           fgColor: { rgb: headerColor.replace("#", "") },
          },
          alignment: {
            horizontal: "center",
            vertical: "center",
          },
          border: {
            top: { style: "thin", color: { rgb: "000000" } },
            bottom: { style: "thin", color: { rgb: "000000" } },
            left: { style: "thin", color: { rgb: "000000" } },
            right: { style: "thin", color: { rgb: "000000" } },
          },
        };
      }
    });

    // Auto column width
    const columnWidths = headers.map((header) => {
      const maxLength = Math.max(
        header.length,
        ...data.map((row) =>
          row[header] ? row[header].toString().length : 0
        )
      );

      return {
        wch: maxLength + 5,
      };
    });

    worksheet["!cols"] = columnWidths;

    // Row Styling
    const range = XLSX.utils.decode_range(worksheet["!ref"] || "");

    for (let R = 1; R <= range.e.r; ++R) {
      for (let C = 0; C <= range.e.c; ++C) {
        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });

        if (worksheet[cellAddress]) {
          worksheet[cellAddress].s = {
            alignment: {
              vertical: "center",
              horizontal: "left",
            },
            border: {
              top: { style: "thin", color: { rgb: "D3D3D3" } },
              bottom: { style: "thin", color: { rgb: "D3D3D3" } },
              left: { style: "thin", color: { rgb: "D3D3D3" } },
              right: { style: "thin", color: { rgb: "D3D3D3" } },
            },
          };
        }
      }
    }

    // Workbook
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

    // Write file
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });

    saveAs(fileData, `${fileName}.xlsx`);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className={`inline-flex items-center gap-2 border border-green-400 bg-green-50 px-3 py-2 text-sm text-green-700 hover:bg-green-100 transition rounded ${className}`}
    >
      {buttonText}
      <FileSpreadsheet size={16} />
    </button>
  );
};

export default ExportToExcel;
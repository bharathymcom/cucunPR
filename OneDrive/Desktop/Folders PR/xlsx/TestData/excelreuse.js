const XLSX = require("xlsx");

function readExcel(filepath, sheetName) {

const data = readExcel("./testdata.xlsx");
    const sheet = sheetName ?? wb.SheetNames[0];

    const ws = wb.Sheets[sheet];

    return XLSX.utils.sheet_to_json(ws, { defval: "" });

}

module.exports = { readExcel };
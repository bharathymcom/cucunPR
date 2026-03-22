const { readExcel } = require("./excelreuse");

const data = readExcel("./testdata.xlsx");

console.log(data[0]);
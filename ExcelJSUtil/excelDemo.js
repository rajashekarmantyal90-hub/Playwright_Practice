const ExcelJs=require('exceljs');

async function excelTest()
{
    let output={row:-1,column:-1}
    const workbook=new ExcelJs.Workbook();
    await workbook.xlsx.readFile("C:/Users/HP/Desktop/PlaywrightFromScrach/ExcelDownloadTest.xlsx");
    const worksheet=workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row,rowNumber)=>
    {
        row.eachCell((cell,colNumber)=>
        {
            if(cell.value==="Banana")
            {
                output.row=rowNumber;
                output.column=colNumber;
            }
        })
    })
    const cell=worksheet.getCell(3,2);//row ,cell
    cell.value="rajashekar";
    await  workbook.xlsx.writeFile("C:/Users/HP/Desktop/PlaywrightFromScrach/practice.xlsx")


}

excelTest();


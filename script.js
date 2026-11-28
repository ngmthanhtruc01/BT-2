var nam=parseInt(prompt("Nhập năm:"));
if(nam%4==0 && nam%100!=0 || nam%400==0){
document.write(nam+" là năm nhuận");
}
else
    document.write(nam+" không phải là năm nhuận");
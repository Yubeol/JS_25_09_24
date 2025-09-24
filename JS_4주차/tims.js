let date = new Date();

console.log(date.getFullYear()+"년");
console.log(date.getMonth()+1+"월");
console.log(date.getDate()+"일");
console.log(date.getHours()+"시");
console.log(date.getMinutes()+"분");
console.log(date.getSeconds()+"초");

// if (date.getHours() < 12){
//     console.log("오전입니다.");
// }

// if (12 <= date.getHours()) {
//     console.log("오후입니다.");
// }

if (date.getHours() < 12){
    console.log("오전입니다.");
}else{
    console.log("오후입니다.");
}


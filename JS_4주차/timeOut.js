let date = new Date();

const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

console.log(date.getFullYear()+"년");
console.log(date.getMonth()+1+"월");
console.log(date.getDate()+"일");
console.log(dayNames[date.getDay()]+"요일");
// 데이터가 숫자로 표기 되는 문제를 배열을 이용해 수정하시오.
console.log(date.getHours()+"시");
console.log(date.getMinutes()+"분");
console.log(date.getSeconds()+"초");
//your JS code here. If required.
function isLeapYear(year){
	return (year % 400 === 0 || year % 4 === 0 || year % 100 === 0  )
}
function daysOfAYear (year){
  isLeapYear(year)?366:365;
}

console.log(daysOfAYear(2024)); // 366
console.log(daysOfAYear(2023)); // 365
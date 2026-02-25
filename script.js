//Get Current Date & Time
//print the current date and time in the console
let now = new Date();
console.log(now);

//Print only the current year, month,day,hour,minute,and second separately
let year = now.getFullYear();
console.log(year);

let month = now.getMonth()+1;
console.log(month);

let day = now.getDate();
console.log(day);

let hour = now.getHours();
console .log(hour);

let minute = now.getMinutes();
console.log(minute);

let second = now.getSeconds();
console.log(second);

//2:Setting Date & Time
//(a)Create a Date object for your birthday and print it  
let myBirthday =new Date (1999 ,0 ,1);
console.log(myBirthday);

//(b)Ubdate the Date object to one week later and print it
myBirthday.setDate(myBirthday.getDate()+7);
console.log(myBirthday);


//3:Calculating Differences
//(a)Difference  in days between today and next birthday
let today = new Date();
let nextBirthday = new Date(today.getFullYear(),0,1);
  //If birthday already passed this year, move to next year
  if(today > nextBirthday){
    nextBirthday.setFullYear(today.getFullYear()+1);
  }
  //Calculate difference in milliseconds
  let diffMs = nextBirthday - today;
  //convert milliseconds to days
  let diffDays = Math.ceil(diffMs / (1000*60*60*24));
  console.log(diffDays);


//(b)Convert your age in milliseconds into years, months and days
let birthDate = new Date (1999, 0, 1);
let ageMs = today - birthDate; 
//convert milliseconds to total days
let totalDays = Math.floor(ageMs / (1000*60*60*24));
console.log(totalDays);

//Calculate years, months and remaining days approximately
let Years = Math.floor(totalDays / 365);
let monthsLeft = totalDays % 365;
let months = Math.floor (monthsLeft / 30);
let days = monthsLeft %30;
console.log(`Age: ${Years} years, ${months} months, and ${days}`)



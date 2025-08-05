let number = 9;

if( number % 3 == 0 && number % 5 == 0){
    console.log("The number is divisible by 3 and 5");
}else if ( number % 3 == 0){
    console.log("The number is Divisible by 3");
}else if ( number % 5 == 0 ){
    console.log("The number is divisible by 5");
}else{
    console.log("The Number is not divisible by 3 or 5");
}


let day = "sunday"; 

if(day == "monday"){
    console.log("Weekday");
}else if (day == "tuesday"){
    console.log("Weekday");
}else if (day == "wednesday"){
    console.log("Weekday");
}else if (day == "thursday"){
    console.log("Weekday");
}else if (day == "friday"){
    console.log("Weekday");
}else if (day == "saturday"){
    console.log("Weekend");
}else if (day == "sunday"){
    console.log("Weekend");
}else{
    console.log("Invalid Day!!");
}


let traffic = "Red";

if (traffic == "Red"){
    console.log("Stop");
}else if ( traffic == "Green"){
    console.log("GOO");
}else if(traffic == "Yellow"){
    console.log("Slow Down");
}else { 
    console.log("Invalid Color");
}
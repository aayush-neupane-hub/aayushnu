
setInterval(function(){
    let clock = new Date();
    let year= clock.getFullYear();
    let month = clock.getMonth() + 1;
    let day = clock.getDate();
    let hour = clock.getHours();
    let minutes = clock.getMinutes();
    let second = clock.getSeconds();
    let timeZone = clock.getTimezoneOffset();
   let timeArea = Intl.DateTimeFormat().resolvedOptions().timeZone;     console.log(timeArea)
    document.getElementById("year").innerHTML = year;
    document.getElementById("month").innerHTML = month;
    document.getElementById("day").innerHTML = day;
    document.getElementById("hour").innerHTML = hour;
    document.getElementById("minute").innerHTML = minutes;
    document.getElementById("second").innerHTML = second;
    document.getElementById("timeZone").innerHTML = `GMT+05:45 (Nepal Time)`;    
},1000);
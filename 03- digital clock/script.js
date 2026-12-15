const clock = document.getElementById('clock')



// ab clock har moment pe run ho uske liye 
setInterval(function(){

    let date = new Date()
    // console.log(date.toLocaleTimeString())
    clock.innerHTML = date.toLocaleTimeString()

} , 1000) // runs every one second
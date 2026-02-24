 let coins = 0
 let timer = 60
 const claimt = document.getElementById("claimte")
 setInterval(()=>{
     timer--;
        let minutes = Math.floor((timer/60)%60)
        let seconds = timer
       claimt.innerHTML = `${minutes}:${seconds}`
        
     },1000);
    
function claim(){
    coins += 1000;
    console.log(coins)
    document.getElementById("score").innerHTML = coins;
    
 }

 

let pointsScoredHome = document.getElementById("points-scored-home");
let pointsScoredGuest = document.getElementById("points-scored-guest");
console.log(pointsScoredHome)

let homePoints = 0
let guestPoints = 0

function plus1home(){
    homePoints+=1
    pointsScoredHome.textContent = homePoints
    
}

function plus2home(){
    homePoints+=2
    pointsScoredHome.textContent = homePoints
    
}

function plus3home(){
    homePoints+=3
    pointsScoredHome.textContent = homePoints
    
}

function plus1guest(){
    guestPoints+=1
    pointsScoredGuest.textContent = guestPoints
    
}

function plus2guest(){
    guestPoints+=2
    pointsScoredGuest.textContent = guestPoints
    
}

function plus3guest(){
    guestPoints+=3
    pointsScoredGuest.textContent = guestPoints
    
}

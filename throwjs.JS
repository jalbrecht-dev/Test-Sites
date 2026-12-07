document.addEventListener("click", function(event) 
    {console.log("splat worked");
    let choose = Math.floor(Math.random() * 3) + 1; //Math.floor does floor on Math.random that picks number between 0 and 1, so floor(n*3) + 1 = 1, 2, 3
    const splat = document.createElement("img");
    splat.src = "splat" + choose + ".svg"; //heheh string time I didn't feel like doing functions

    splat.style.position = "absolute";
    splat.style.transform = "translate(-10%, -10%)";
    splat.style.left = event.pageX + "px"; splat.style.top = event.pageY + "px";
    splat.style.width = "150px"; splat.style.height = "150px";
    splat.style.rotate = Math.random() * 360 + "deg";
    splat.style.pointerEvents = "none";
    document.body.appendChild(splat);});
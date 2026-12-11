document.addEventListener("click", function(event) 
    {console.log("splat JS worked");
    let choose = Math.floor(Math.random() * 3) + 1; //Math.floor does floor on Math.random that picks number between 0 and 1, so floor(n*3) + 1 = 1, 2, 3
    const splat = document.createElement("img");
    splat.src = "splat" + choose + ".svg"; //string time to go through splat123, I didn't feel like using a function or for loop

    splat.style.position = "absolute"; //the css wasn't working because of naming. It's less efficient but I decided it would just be less headache to do this
    splat.style.transform = "translate(-10%, -10%)"; //the centering of cursor and splat isn't perfect but its close enough
    splat.style.left = event.pageX + "px"; splat.style.top = event.pageY + "px";
    splat.style.width = "150px"; splat.style.height = "150px";
    splat.style.rotate = Math.random() * 360 + "deg"; //I don't need exact degrees just *some* degree number
    splat.style.pointerEvents = "none";
    document.body.appendChild(splat);});

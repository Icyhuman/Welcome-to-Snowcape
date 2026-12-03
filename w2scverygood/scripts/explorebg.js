//Background snow effect
const explorers=["ehenry.png", "eione.png", "ejorgen2.png", "ejorgen3.png", "ekabuki.png", "emelba.png",
    "estatic.png", "etammy.png", "etangy.png", "etia.png", "ewillow.png", "ezucker.png"
]
const positions=[0,18,36,54,72]
const bgbox = document.createElement("div")
bgbox.classList.add("ebgbox")
document.body.append(bgbox)

console.log(explorers.sort(()=>Math.random()<0.5))
positions.sort(()=>Math.random()<0.5)

//Create explorers
for(let i=0;i<12;i++){
    var explorer = document.createElement("img")
    explorer.classList.add("explorer")
    bgbox.append(explorer)
    explorer.src="imgs/bg/"+explorers[i]

    //Randomize duration of animation to desynch explorers
    let animDura=Math.random()*4000+8000;
    explorer.style.animationDuration=animDura+"ms"

    //Random initial position
    let ms=Math.random()*2000+200;
    explorer.style.transitionDuration=ms+"ms"
    let x =Math.random()*95
    let y =Math.random()*95
    explorer.style.left=x+"%"
    explorer.style.top=y+"%"
    explore(explorer,0.1)
}

/* Random wander code. First run gets mult=0.1 to make sure movement starts immediately */
function explore (explorer, mult=1) {
    //Generate next position to explore.
    let ms=Math.floor(Math.random()*4000+3000);
    explorer.style.transitionDuration=ms*mult+"ms"
    let x =Math.floor(Math.random()*95)
    let y =Math.floor(Math.random()*95)
    let z =Math.floor(Math.random()*15) //Avoids last created explorer always being on top.
    //Move to next position
    explorer.style.left=x+"%"
    explorer.style.top=y+"%"
    explorer.style.zIndex=z
    //Next move fires after current move is done.
    setTimeout(() => {
        explore(explorer)
    }, ms*1.2*mult);
}
//Background snow effect
const explorers=[["ehenry.png",200], ["eione.png",200], ["ejorgen2.png",275], ["ejorgen3.png",260], ["ekabuki.png",275], ["emelba.png",325],
    ["estatic.png",200], ["etammy.png",270], ["etangy.png",275], ["etia.png",300], ["ewillow.png",250], ["ezucker.png",275]
]
const positions=[0,18,36,54,72]
const bgbox = document.createElement("div")
bgbox.classList.add("ebgbox")
document.body.append(bgbox)

console.log(explorers.sort(()=>Math.random()<0.5))
positions.sort(()=>Math.random()<0.5)

//Width of viewport minus width of content.
let area=(window.innerWidth-1280)/2
console.log(area)
let varea=window.innerHeight
console.log(area)
/*
let toppos=0
let i = 0
while(i<6){
    var explorer = document.createElement("img")
    explorer.style.position="absolute"
    bgbox.append(explorer)
    explorer.src="imgs/bg/"+explorers[i][0]
    explorer.style.top=toppos+"px"
    explorer.style.left="0%"
    toppos=toppos+explorers[i][1]
    i++
}
toppos=0
while(i<12){
    var explorer = document.createElement("img")
    explorer.style.position="absolute"
    bgbox.append(explorer)
    explorer.src="imgs/bg/"+explorers[i][0]
    explorer.style.top=toppos+"px"
    explorer.style.right="0%"
    toppos=toppos+explorers[i][1]
    i++
}
*/

for(let i=0;i<12;i++){
    var explorer = document.createElement("img")
    explorer.classList.add("explorer")
    bgbox.append(explorer)
    explorer.src="imgs/bg/"+explorers[i][0]

    let ms=Math.random()*4000+3000;
    explorer.style.transitionDuration=ms+"ms"
    let x =Math.random()*95
    let y =Math.random()*95
    explorer.style.left=x+"%"
    explorer.style.top=y+"%"
    explore(explorer)
}

function explore (explorer) {
    console.log(explorer)
    let ms=Math.random()*4000+3000;
    explorer.style.transitionDuration=ms+"ms"
    let x =Math.random()*95
    let y =Math.random()*95
    explorer.style.left=x+"%"
    explorer.style.top=y+"%"
    setTimeout(() => {
        explore(explorer)
    }, ms*1.2);
}
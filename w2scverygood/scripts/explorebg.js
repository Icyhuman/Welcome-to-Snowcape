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

//Experimental, looked bad
/*for(let i=2;i<12;i++){
    var explorer = document.createElement("img")
    explorer.classList.add("explorer")
    bgbox.append(explorer)
    explorer.src="imgs/bg/"+explorers[i]
    //explorer.style.maxHeight=varea/4+"px"

    //Positioning
    explorer.style.top=positions[(i-2)%5]/100*varea+"px"
    //Weighted randomness to make explorers more likely to be on edges
    let rlpos=Math.abs(((Math.random()+Math.random()+Math.random())/1.5)-1)*area
    console.log(rlpos)
    if(i<7){explorer.style.right=Math.abs(rlpos)+"px"}
    else{explorer.style.left=rlpos+"px"}
    explorer.style.transform="Rotate("+Math.random()*360+"deg)"
}*/
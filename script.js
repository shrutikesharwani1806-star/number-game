let container = document.querySelector ('#container')

let colors = [
"#FF0000","#FF1900","#FF3300","#FF4C00","#FF6600","#FF7F00","#FF9900","#FFB200","#FFCC00","#FFE500",
"#FFFF00","#E5FF00","#CCFF00","#B2FF00","#99FF00","#7FFF00","#66FF00","#4CFF00","#33FF00","#19FF00",
"#00FF00","#00FF19","#00FF33","#00FF4C","#00FF66","#00FF7F","#00FF99","#00FFB2","#00FFCC","#00FFE5",
"#00FFFF","#00E5FF","#00CCFF","#00B2FF","#0099FF","#007FFF","#0066FF","#004CFF","#0033FF","#0019FF",
"#0000FF","#1900FF","#3300FF","#4C00FF","#6600FF","#7F00FF","#9900FF","#B200FF","#CC00FF","#E500FF",
"#FF00FF","#FF00E5","#FF00CC","#FF00B2","#FF0099","#FF007F","#FF0066","#FF004C","#FF0033","#FF0019",

"#FF1A1A","#FF351A","#FF501A","#FF6B1A","#FF861A","#FFA11A","#FFBC1A","#FFD71A","#FFF21A","#F2FF1A",
"#D7FF1A","#BCFF1A","#A1FF1A","#86FF1A","#6BFF1A","#50FF1A","#35FF1A","#1AFF1A","#1AFF35","#1AFF50",
"#1AFF6B","#1AFF86","#1AFFA1","#1AFFBC","#1AFFD7","#1AFFF2","#1AFFFF","#1AF2FF","#1AD7FF","#1ABCFF",
"#1AA1FF","#1A86FF","#1A6BFF","#1A50FF","#1A35FF","#1A1AFF","#351AFF","#501AFF","#6B1AFF","#861AFF",
"#A11AFF","#BC1AFF","#D71AFF","#F21AFF","#FF1AFF","#FF1A35","#FF1A50","#FF1A6B","#FF1A86","#FF1AA1",
"#FF1ABC","#FF1AD7","#FF1AF2","#FF1AFF",

"#FF2D2D","#FF4A2D","#FF672D","#FF842D","#FFA12D","#FFBE2D","#FFD92D","#FFF62D","#E9FF2D","#CCFF2D",
"#AFFF2D","#92FF2D","#75FF2D","#58FF2D","#3BFF2D","#2DFF40","#2DFF5D","#2DFF7A","#2DFF97","#2DFFB4",
"#2DFFD1","#2DFFEE","#2DFFFF","#2DEEFF","#2DD1FF","#2DB4FF","#2D97FF","#2D7AFF","#2D5DFF","#2D40FF",
"#3B2DFF","#582DFF","#752DFF","#922DFF","#AF2DFF","#CC2DFF","#E92DFF","#FF2DFF","#FF2DE9","#FF2DCC",
"#FF2DAF","#FF2D92","#FF2D75","#FF2D58","#FF2D3B",

"#FF4040","#FF5C40","#FF7840","#FF9440","#FFB040","#FFCC40","#FFE840","#F4FF40","#D8FF40","#BCFF40",
"#A0FF40","#84FF40","#68FF40","#4CFF40","#40FF54","#40FF70","#40FF8C","#40FFA8","#40FFC4","#40FFE0",
"#40FFFC","#40E0FF","#40C4FF","#40A8FF","#408CFF","#4070FF","#4054FF","#4C40FF","#6840FF","#8440FF",
"#A040FF","#BC40FF","#D840FF","#F440FF","#FF40F4","#FF40D8","#FF40BC","#FF40A0","#FF4084","#FF4068",
"#FF4054",

"#FF5555","#FF7055","#FF8B55","#FFA655","#FFC155","#FFDC55","#FFF855","#E1FF55","#C6FF55","#AAFF55",
"#8FFF55","#74FF55","#59FF55","#55FF70","#55FF8B","#55FFA6","#55FFC1","#55FFDC","#55FFF8","#55E1FF",
"#55C6FF","#55AAFF","#558FFF","#5574FF","#5559FF","#7055FF","#8B55FF","#A655FF","#C155FF","#DC55FF",
"#F855FF","#FF55F8","#FF55DC","#FF55C1","#FF55A6","#FF558B","#FF5570",

"#FF6A6A","#FF856A","#FFA06A","#FFBB6A","#FFD66A","#FFF16A","#E6FF6A","#CBFF6A","#B0FF6A","#95FF6A",
"#7AFF6A","#6AFF7F","#6AFF9A","#6AFFB5","#6AFFD0","#6AFFEB","#6AFFF6","#6AE6FF","#6ACBFF","#6AB0FF",
"#6A95FF","#6A7AFF","#7F6AFF","#9A6AFF","#B56AFF","#D06AFF","#EB6AFF","#F66AFF","#FF6AF6","#FF6AEB",
"#FF6AD0","#FF6AB5","#FF6A9A","#FF6A7F",

"#FF7F7F","#FF997F","#FFB37F","#FFCD7F","#FFE77F","#F7FF7F","#DDFF7F","#C3FF7F","#A9FF7F","#8FFF7F",
"#7FFF94","#7FFFAE","#7FFFC8","#7FFFE2","#7FFBFF","#7FE1FF","#7FC7FF","#7FADFF","#7F93FF","#947FFF",
"#AE7FFF","#C87FFF","#E27FFF","#FF7FFF","#FF7FE2","#FF7FC8","#FF7FAE","#FF7F94",

"#FF9494","#FFA994","#FFBE94","#FFD394","#FFE894","#F4FF94","#DAFF94","#C0FF94","#A6FF94","#94FFA9",
"#94FFC0","#94FFDA","#94FFF4","#94E8FF","#94D3FF","#94BEFF","#94A9FF","#A994FF","#C094FF","#DA94FF",
"#F494FF","#FF94F4","#FF94DA","#FF94C0","#FF94A9",

"#FFA9A9","#FFBCA9","#FFD0A9","#FFE4A9","#FFF8A9","#EAFFA9","#D6FFA9","#C2FFA9","#A9FFC2","#A9FFD6",
"#A9FFEA","#A9F8FF","#A9E4FF","#A9D0FF","#A9BCFF","#BCA9FF","#D0A9FF","#E4A9FF","#F8A9FF","#FFA9F8",
"#FFA9E4","#FFA9D0","#FFA9BC",

"#FFBEBE","#FFCDBE","#FFDCBE","#FFEBBE","#FFFBBE","#F0FFBE","#E1FFBE","#D2FFBE","#BEFFD2","#BEFFE1",
"#BEFFF0","#BEFBFF","#BEDCFF","#BECDFF","#BEBEFF","#CDBEFF","#DCBEFF","#EBBEFF","#FBBEFF","#FFBEFB",
"#FFBEEB","#FFBEDC",

"#FFD3D3","#FFDFD3","#FFEBd3","#FFF7D3","#F9FFD3","#EDFFD3","#E1FFD3","#D3FFE1","#D3FFED","#D3FFF9",
"#D3F7FF","#D3EBFF","#D3DFFF","#D3D3FF","#DFD3FF","#EBD3FF","#F7D3FF","#FFD3F9","#FFD3ED","#FFD3DF",

"#FFE8E8","#FFF0E8","#FFF8E8","#F8FFE8","#F0FFE8","#E8FFF0","#E8FFF8","#E8F8FF","#E8F0FF","#E8E8FF",
"#F0E8FF","#F8E8FF","#FFE8F8","#FFE8F0","#FFE8E8",
];


for (let i = 1; i <= 7168; i++) {
    let box = document.createElement("div")
    box.className = "bg-black h-2 w-2 m-0.5"
    box.addEventListener ("mouseover", () => {
        box.style.backgroundColor = colors[Math.floor(Math.random() * 245)] 
        box.style.borderRadius = "50px"
        setTimeout (() => {
           box.style.backgroundColor = "black"
           box.style.borderRadius = "0px"
    }, 1000)

    })
    

    container.appendChild(box)
}

const slotEmojis = ["🍒", "🍋", "🍇", "⭐", "💎", "🍉", "🔔", "7️⃣", "🔥"];


const button = document.querySelector('button')
const contSec = document.querySelector('#contSec')
const boxA = document.querySelector('#box-a')
const boxB = document.querySelector('#box-b')
const boxC = document.querySelector('#box-c')
const Win = document.querySelector('#win')

const RandomNumbers = () => {
    return Math.floor(Math.random() * 9)
}

const playGame = () => {

    let numOne = RandomNumbers()
    let numTwo = RandomNumbers()
    let numThree = RandomNumbers()

    boxA.children[0].innerText = slotEmojis[numOne]
    boxB.children[0].innerText = slotEmojis[numTwo]
    boxC.children[0].innerText = slotEmojis[numThree]

    
    setTimeout(() => {
        boxA.className = "rotate-x-10 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-10 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-10 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 50)
    setTimeout(() => {
        boxA.className = "rotate-x-20 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-20 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-20 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 100)
    setTimeout(() => {
        boxA.className = "rotate-x-30 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-30 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-30 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 150)
    setTimeout(() => {
        boxA.className = "rotate-x-40 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-40 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-40 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 200)
    setTimeout(() => {
        boxA.className = "rotate-x-50 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-50 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-50 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 250)
    setTimeout(() => {
        boxA.className = "rotate-x-60 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-60 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-60 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 300)
    setTimeout(() => {
        boxA.className = "rotate-x-70 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-70 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-70 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 350)
    setTimeout(() => {
        boxA.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 400)
    setTimeout(() => {
        boxA.className = "rotate-x-90 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-90 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-90 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 450)
    setTimeout(() => {
        boxA.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 500)
    setTimeout(() => {
        boxA.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-80 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 550)
    setTimeout(() => {
        boxA.className = "rotate-x-70 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-70 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-70 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 600)
    setTimeout(() => {
        boxA.className = "rotate-x-60 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-60 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-60 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 650)
    setTimeout(() => {
        boxA.className = "rotate-x-50 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-50 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-50 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 700)
    setTimeout(() => {
        boxA.className = "rotate-x-40 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-40 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-40 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 750)
    setTimeout(() => {
        boxA.className = "rotate-x-30 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-30 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-30 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 800)
    setTimeout(() => {
        boxA.className = "rotate-x-20 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-20 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-20 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 850)
    setTimeout(() => {
        boxA.className = "rotate-x-10 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-10 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-10 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 900)
    setTimeout(() => {
        boxA.className = "rotate-x-0 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxB.className = "rotate-x-0 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
        boxC.className = "rotate-x-0 shadow-2xl rounded-lg bg-slate-800 p-4 h-30 w-30 flex items-center justify-center"
    }, 950)

    if (numOne === numTwo && numTwo === numThree) {
        button.innerText = "winner🏆"
        button.disabled = true
        h2.innerText = "you won 😊"
        button.classname = ""
    }else {
        h2.innerText = "Roll "
        console.log(numOne, numTwo, numThree)
    }
}

button.addEventListener("click", playGame)

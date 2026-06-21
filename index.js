const cells = document.querySelectorAll(".cell")
const button = document.querySelector(".btn")
const statustext = document.querySelector(".status")
const moveplayer = document.querySelector(".move")
const playersscore = document.querySelector(".playersscore")
let players = {X: 0, O: 0}

const winningconditions = [
    [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
]
let isrunning = false
let currentplayer = "X"
let options = ["","","","","","","","",""]


initializegame()
function initializegame(){
    restartgame()
    moveplayer.textContent = `current move is on:${currentplayer}`
    playersscore.textContent = `players X wins: ${players.X} ||| players O wins: ${players.O}`
    cells.forEach(cell => {
        cell.addEventListener("click", cellclicked)
    })
}

function cellclicked(event){
    const cellindex = this.getAttribute("cellindex")
    if (options[cellindex] != "" || !isrunning){
        return
    }
    updatecell(this,cellindex)
    checkwinner()

}

function updatecell(cell,index){
    options[index] = currentplayer
    cell.textContent = currentplayer
    changeplayer()

}
function changeplayer(){
    if (currentplayer === "X"){
        currentplayer = "O"
    }else{
        currentplayer = "X"
    }

}
function checkwinner(){
    for (let i = 0; i < winningconditions.length; i++){
        const condition = winningconditions[i]
        const a = options[condition[0]];
        const b = options[condition[1]];
        const c = options[condition[2]];
        if (a === b && b === c && a !== ""){
            statustext.textContent = `${currentplayer === "X" ? "O" : "X"} is winner`

            if (currentplayer === "X"){
                players.O += 1
            }else if (currentplayer === "O"){
                players.X += 1
            }
            restartgame()
        }
        

    }
    moveplayer.textContent = `current move is on:${currentplayer}`
    playersscore.textContent = `players X wins: ${players.X} ||| players O wins: ${players.O}`
}

button.addEventListener("click", () =>{
    restartgame()
})
function restartgame(){
    isrunning = true
    currentplayer = "X"
    options = ["","","","","","","","",""]
    cells.forEach(cell => {
        cell.textContent = ""
    })

}

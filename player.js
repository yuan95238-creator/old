const player = {

    time:60,

    energy:50,

    gameOver:false,

    handrailUsed:false,

    crossingWarningShown:false

};

function loseTime(n){

    player.time -= n;

    if(player.time <= 0){

        player.time = 0;

        document.getElementById("time").innerText =
        player.time;

        fail("时间耗尽，未能及时取得药物");

        return;
    }

    document.getElementById("time").innerText =
    player.time;

}

function loseEnergy(n){

    player.energy -= n;

    if(player.energy <= 0){

        player.energy = 0;

        document.getElementById("energy").innerText =
        player.energy;

        fail("体力耗尽，无法继续行动");

        return;
    }

    document.getElementById("energy").innerText =
    player.energy;

}

function fail(reason){

    if(player.gameOver){
        return;
    }

    player.gameOver = true;

    document.getElementById(
        "message"
    ).innerHTML =

    `
    <h1>游戏失败</h1>

    <p>${reason}</p>

    <button onclick="restartGame()">
    重新开始
    </button>
    `;

}

function restartGame(){

    location.reload();

}
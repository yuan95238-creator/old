let currentScene = 0;

loadScene(
    scenarios[currentScene]
);

const gameTimer =

setInterval(()=>{

    if(player.gameOver){

        clearInterval(gameTimer);

        return;
    }

    loseTime(1);

},1000);

function nextScene(){

    let confirmed =
    confirm(
    "当前任务完成。\n\n前往下一场景?"
    );

    if(!confirmed){
        return;
    }

    currentScene++;

    if(currentScene >= scenarios.length){

        document.getElementById(
        "message"
        ).innerHTML =

        "<h1>成功到达药店</h1>";

        return;
    }

    loadScene(
        scenarios[currentScene]
    );



    loadScene(
        scenarios[currentScene]
    );

}

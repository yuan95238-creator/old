
function loadScene(scene) {

    document.getElementById(
        "sceneTitle"
    ).innerText = scene.title;

    document.getElementById(
        "sceneImage"
    ).src = scene.image;

    document.getElementById(
        "overlayText"
    ).innerHTML = "";

    document.getElementById(
        "hotspots"
    ).innerHTML = "";

    if (scene.type === "road") {
        roadScene();
    }

    if (scene.type === "stairs") {
        stairScene();
    }

    if (scene.type === "crossing") {
        crossingScene();
    }

    if (scene.type === "lock") {
        lockScene();
    }


}

function nextScene() {

    currentScene++;

    if (currentScene >= scenarios.length) {

        document.getElementById("message").innerHTML =

            "<h1>成功到达药店</h1>";

        return;
    }

    loadScene(
        scenarios[currentScene]
    );

}

function roadScene() {

    document.getElementById(
        "overlayText"
    ).innerHTML =

        `
【导航音】<br>

（太嘈杂听不太清）<br><br>

目的地...<br>

前...方...
`;

    let hotspots =
        document.getElementById("hotspots");

    let left =
        document.createElement("div");

    left.className = "hotspot";

    left.style.left = "1%";//越小越左

    left.style.top = "35%";//越小越上

    left.style.width = "6%";//右边框，越小越左

    left.style.height = "15%";

    left.onclick = () => {

        loseTime(5);

        loseEnergy(15);

        alert("你走错了方向,损失体力值15,时间5");

    };

    hotspots.appendChild(left);



    let right =
        document.createElement("div");

    right.className = "hotspot";

    right.style.left = "7%";

    right.style.top = "35%";

    right.style.width = "5%";

    right.style.height = "15%";

    right.onclick = () => {

        alert("你成功到达了药店");

        nextScene();

    };//这是正确的！！！！

    hotspots.appendChild(right);

    let topRoad =
        document.createElement("div");

    topRoad.className = "hotspot";

    topRoad.style.left = "40%";

    topRoad.style.top = "39%";

    topRoad.style.width = "10%";

    topRoad.style.height = "6%";

    topRoad.onclick = () => {

        loseTime(20);

        loseEnergy(15);

        alert("你走错了方向,损失体力值15,时间20");

    };

    hotspots.appendChild(topRoad);//最远的那个

    let bottomRoad =//右边的那个
        document.createElement("div");

    bottomRoad.className = "hotspot";

    bottomRoad.style.left = "83%";

    bottomRoad.style.top = "36%";

    bottomRoad.style.width = "16%";

    bottomRoad.style.height = "13%";

    bottomRoad.onclick = () => {

        loseTime(10);

        loseEnergy(10);

        alert("你走错了方向,损失体力值10,时间10");

    };

    hotspots.appendChild(bottomRoad);
}

let stairStep = 0;

function stairScene() {

    stairStep = 0;

    createStairTarget();

}

const stairPositions = [

    {
        left: 95,
        top: 511,
        width: 750,
        height: 105
    },

    {
        left: 120,
        top: 430,
        width: 650,
        height: 85
    },

    {
        left: 170,
        top: 370,
        width: 550,
        height: 60
    }

];

function createStairTarget() {

    let hotspots =
        document.getElementById("hotspots");

    hotspots.innerHTML = "";

    let target =
        document.createElement("div");

    target.className = "hotspot";

    let stepData =
        stairPositions[stairStep];

    target.style.width =
        stepData.width + "px";

    target.style.height =
        stepData.height + "px";

    target.style.left =
        stepData.left + "px";

    target.style.top =
        stepData.top + "px";

    target.onclick = () => {

        stairStep++;

        showHint(
            "踩在了正确的楼梯上<br>请继续下一级台阶"
        );

        if (stairStep >= 3) {

            nextScene();

        } else {

            createStairTarget();

        }

    };

    hotspots.appendChild(target);

}

document.addEventListener("click", (e) => {

    if (
        scenarios[currentScene].type !== "stairs"
    ) return;

    if (
        e.target.classList.contains("hotspot")
    ) return;

    if (
        e.target.id === "grabButton"
    ) return;

    triggerFall();

});

function triggerFall() {

    if (player.handrailUsed) {

        if (
            document.getElementById("grabButton")
        ) {
            return;
        }

        fail("再次踩空，从楼梯跌落");

        return;
    }

    let btn =
        document.createElement("button");

    btn.id = "grabButton";

    btn.innerText = "抓住扶手！";

    document.body.appendChild(btn);

    let saved = false;

    

    btn.onclick = (e) => {

        e.stopPropagation();
        saved = true;

        player.handrailUsed = true;

        btn.remove();

        loseEnergy(30);

        loseTime(10);

    };

    setTimeout(() => {

        if (btn.parentNode) {

            btn.remove();

        }

        if (!saved) {

            fail("从楼梯摔落");

        }

    }, 1000);  //button出现持续时间

}

function showHint(text) {

    let hint =
        document.getElementById("hintText");

    hint.innerHTML = text;

    hint.style.display = "block";

    setTimeout(() => {

        hint.style.display = "none";

    }, 2000);

}

function crossingScene() {

    player.crossingWarningShown = false;

    let grandma =
        document.getElementById("grandma");

    grandma.style.display = "block";

    grandma.style.left = "390px";                       //老奶奶初始位置

    grandma.style.top = "500px";

    grandma.style.width = "200px";

    document.getElementById(
        "controls"
    ).style.display = "block";

    let startTime = null;


    document.getElementById(
        "upBtn"
    ).onclick = () => {

        if (startTime === null) {

            startTime = Date.now();

        }

        let currentTop =
            parseInt(
                grandma.style.top
            );

        let elapsed =

            (Date.now() - startTime) / 1000;

        if (

            elapsed > 30 && !player.crossingWarningShown
        ) {

            player.crossingWarningShown = true;

            loseEnergy(20);

            alert("你堵在路中间，车辆在四周不断鸣笛");

        }

        grandma.style.top =
            (currentTop - 0.1) + "px";                    //每次前进多少

        let currentWidth =
            parseInt(grandma.style.width);

        grandma.style.width =
            (currentWidth - 4) + "px";                   //变小

        let newTop = currentTop - 10;

        grandma.style.top = newTop + "px";

        if (newTop < 190) {             //何时通关，越小越远才通关



            grandma.style.display = "none";

            document.getElementById(
                "controls"
            ).style.display = "none";

            nextScene();
        }

    };

    document.getElementById(
        "downBtn"
    ).onclick = () => {

        let currentTop =
            parseInt(
                grandma.style.top
            );

        grandma.style.top =
            (currentTop + 3) + "px";

    };

}

function lockScene() {

    let tipMarker =
        document.createElement("div");

    tipMarker.id = "tipMarker";

    tipMarker.style.position = "absolute";

    tipMarker.style.width = "10px";

    tipMarker.style.height = "10px";

    tipMarker.style.background = "red";

    tipMarker.style.zIndex = "999";

    document.body.appendChild(
        tipMarker
    );

    let hotspots =
        document.getElementById("hotspots");

    hotspots.innerHTML = "";

    let lockBox =
        document.createElement("div");

    lockBox.className = "hotspot";

    lockBox.style.left = "490px";
    lockBox.style.top = "593px";

    lockBox.style.width = "45px";
    lockBox.style.height = "70px";

    let lockLeft =
        parseInt(lockBox.style.left);

    let lockTop =
        parseInt(lockBox.style.top);

    let lockWidth =
        parseInt(lockBox.style.width);

    let lockHeight =
        parseInt(lockBox.style.height);

    hotspots.appendChild(lockBox);


    let key =
        document.getElementById("keyImage");

    key.style.display = "block";

    key.style.left = "300px";

    key.style.top = "500px";

    let keyTipX = 0;
    let keyTipY = 0;

    document.onmousemove = (e) => {

        let shakeX =
            (Math.random() - 0.9) * 20;

        let shakeY =
            (Math.random() - 0.9) * 20;

        let x =
            e.pageX + shakeX;

        let y =
            e.pageY + shakeY;

        console.log("鼠标:", e.pageX, e.pageY);

        key.style.left =
            (x - 450) + "px";

        key.style.top =
            (y - 330) + "px";                     //鼠标与图片位置

        keyTipX =
            x - 35;

        keyTipY =
            y - 105;                               //钥匙尖位置


        tipMarker.style.left = keyTipX + "px";
        tipMarker.style.top = keyTipY + "px";


    };

    document.onclick = () => {


        if (

            keyTipX >= lockLeft &&

            keyTipX <= lockLeft + lockWidth &&

            keyTipY >= lockTop &&

            keyTipY <= lockTop + lockHeight

        ) {

            document.onmousemove = null;

            document.onclick = null;

            key.style.display = "none";

            tipMarker.remove();

            nextScene();

        }

        else {

            loseTime(10);

            alert("没有插进锁孔");

        }

    };
}



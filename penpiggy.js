function Choice1Function(){
    let choice = ["t1","t2","t3","t4"];

    let web = [
        "umamusume/uma.html",
        "umamusume/sgjph/sgjph.html",
        "umamusume/sgjph/sgjmi.html",
        "中学生论坛/zxs.html"
    ];
    
    let lenthAboutWeb = web.length + 1;
    
    document.getElementById("submic").onclick = function submicFunction(){
        document.getElementById("tishi1").innerHTML = " ";
        document.getElementById("tishi2").innerHTML = " ";
    
        let userChoice = document.getElementById("select").value;
        
        for (let i = 0; i < lenthAboutWeb; i = i + 1){
            if (userChoice === choice[i]){
                if (!web[i]){
                    document.getElementById("tishi2").style.color = "red";
                    document.getElementById("tishi2").style.marginBottom = 1 + "vh";
                    document.getElementById("tishi2").innerHTML = "未找到相应的链接！"
                    return;
                }
                window.location.href = web[i];
                return;
            }
        }
    }
}

//----------以下是伪搜索栏的javascript代码----------//

function search1Function(){
    let WordAboutUma = ["赛马娘","赛","马","娘"];
    let WordAboutSGJ = ["诗歌剧","诗","歌","剧"];
    let WordAboutSGJMI = ["小秘密","小","秘","密"];
    
    document.getElementById("search").onclick = function searchFunction(){
        document.getElementById("tishi1").innerHTML = " ";
        document.getElementById("tishi2").innerHTML = " ";
    
        let UserChoice = document.getElementById("input").value;
    
        if (UserChoice === ""){
            document.getElementById("tishi1").style.color = "red";
            document.getElementById("tishi1").style.marginBottom = 1 + "vh";
            document.getElementById("tishi1").innerHTML = "输入不能为空！";
            return;
        }
    
        let isUMA = WordAboutUma.some(function(word){
            let item = UserChoice.includes(word);
            return item;
        });
        let isSGJ = WordAboutSGJ.some(function(word){
            let item = UserChoice.includes(word);
            return item;
        });
        let isSGJMI = WordAboutSGJMI.some(function(word){
            let item = UserChoice.includes(word);
            return item;
        });
    
        if (isUMA){
            window.location.href = web[0];
        } else if (isSGJ){
            window.location.href = web[1];
        } else if (isSGJMI){
            window.location.href = web[2];
        } else {
            document.getElementById("tishi1").style.color = "red";
            document.getElementById("tishi1").style.marginBottom = 1 + "vh";
            document.getElementById("tishi1").innerHTML = "未找到相应的页面！";
        }
    }
}

//----------以下是音乐播放器的Javascript代码----------//

function musicFunction(){
    let m1 = new Audio("./music/m1.mp3");
    m1.volume = 0.3;
    let m2 = new Audio("./music/m2.mp3");
    m2.volume = 0.3;
    let m3 = new Audio("./music/m3.mp3");
    m3.volume = 0.3;
    
    let musicAll = [m1,m2,m3];
    
    let nameAll = [
        "平凡之路",
        "波西米亚狂想曲",
        "向夜晚奔去"
    ];
    
    let allTishi = [
        document.getElementById("tishi3"),
        document.getElementById("tishi4"),
        document.getElementById("tishi5"),
        document.getElementById("tishi6"),
        document.getElementById("tishi7")
    ];
    
    let iss = " ";
    
    document.getElementById("start").onclick = function startFunction(){
        let userChoice = document.getElementById("music").value;
        
        for (let i = 1; i < allTishi.length; i = i + 1){
            allTishi[i].innerHTML = " ";
        }
    
        for (let i = 0; i < musicAll.length; i = i + 1){
            musicAll[i].pause();
        }
    
        let inner = parseInt(userChoice.replace("m","")) - 1;
        
        if (musicAll[inner]){
            allTishi[0].style.color = "blue";
            allTishi[1].style.color = "green";
            allTishi[1].style.marginBottom = 1 + "vh";
            allTishi[0].innerHTML = "已开始播放： " + nameAll[inner];
            allTishi[1].innerHTML = "开始播放！";
            musicAll[inner].play();
            iss = "m" + (inner + 1);
            return;
        }
    }
    
    document.getElementById("stop").onclick = function stopFunction(){
        for (let i = 1; i < allTishi.length; i = i + 1){
            allTishi[i].innerHTML = " ";
        }
    
        if (iss === " "){
            allTishi[2].style.color = "red";
            allTishi[2].style.marginBottom = 1 + "vh";
            allTishi[2].innerHTML = "你还没有选歌！";
            return;
        }
    
        if (iss !== " "){
            allTishi[2].style.color = "red";
            allTishi[2].style.marginBottom = 1 + "vh";
            allTishi[2].innerHTML = "已暂停播放！"
            let inner = parseInt(iss.replace("m","")) - 1;
            musicAll[inner].pause();
            return;
        }
    }
    
    let valueFastMap = {
        "b1": 1.0,
        "b2": 2.0,
        "b3": 3.0,
        "b05": 0.5,
        "b025": 0.25
    };
    
    document.getElementById("select1").onclick = function fastFunction() {
        for (let i = 1; i < allTishi.length; i = i + 1){
            allTishi[i].innerHTML = " ";
        }
    
        if (iss === " "){
            allTishi[4].style.color = "red";
            allTishi[4].style.marginBottom = 1 + "vh";
            allTishi[4].innerHTML = "你还没有选歌！";
            return;
        }
    
        let userChoiceAboutBS = document.getElementById("fast").value;
        
        let fast = valueFastMap[userChoiceAboutBS];
    
        let inner = parseInt(iss.replace("m","")) - 1;
    
        musicAll[inner].playbackRate = fast;
    
        allTishi[3].style.color = "brown";
        allTishi[3].style.marginBottom = 1 + "vh";
        allTishi[3].innerHTML = "已开启" + fast + "倍速";
    }
    
    //----------以下是音乐进度条的js代码----------//


}

Choice1Function();
search1Function();
musicFunction();

//感谢DeepSeek的大力协助！




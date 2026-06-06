let score = 0;

function nextQuestion(correct,current,next){

    if(correct){
        score++;
    }

    document.getElementById(current).style.display = "none";

    document.getElementById(next).style.display = "block";
}

function finishQuiz(correct){

    if(correct){
        score++;
    }

    document.getElementById("q10").style.display = "none";

    document.getElementById("result").style.display = "block";

    document.getElementById("scoreCard").innerHTML =
"&#9829;&#65039;" + score + "/10 &#9829;&#65039;";

    let message = "";

    if(score >= 10){

    message =
    "Perfect Score! You remember our little story beautifully &#9829;&#65039;&#10024;";
}
else if(score >= 6){

    message =
    "You remember our journey pretty well &#9829;&#65039;";
}
else{

    message =
    "Maybe it's time for a quick trip through the memories again &#129325;&#9829;&#65039;";
}

document.getElementById("resultMessage").innerHTML=message;
}
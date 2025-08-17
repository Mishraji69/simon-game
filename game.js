let gamePattern=[];
let buttonColours= ["red", "blue", "green", "yellow"];
var platform=[]
var level=0;
var started=false;
function nextSequence(){
    ++level;
    $("#level-title").text("level "+level); 
    var randomNumber=Math.floor(Math.random()*4);
    var randomChosenColour=buttonColours[randomNumber];
    var audio=new Audio("sounds/"+randomChosenColour+".mp3")
    audio.play();
    gamePattern.push(randomChosenColour);
    $("."+randomChosenColour)
    .fadeOut(50)
    .fadeIn(50);
}
$(document).keydown(function(){
    if(!started){
        $("#level-title").text("level "+level);
        nextSequence();
        started=true;
    }   
})
$(".btn").click(function(){
    var userChosenColour=$(this).attr("id");
    platform.push(userChosenColour);
    playsound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(level);
});
function playsound(name){
    var audio=new Audio("sounds/"+name+".mp3")
    audio.play();
}
function animatePress(currentColour){
    $("#"+currentColour).addClass("pressed");
    setTimeout(function(){
        $("#"+currentColour).removeClass("pressed");
    },100);

}
function checkAnswer(currentLevel)
{
    if(gamePattern[platform.length-1]===platform[platform.length-1])
    {
        console.log("success")
        if(platform.length===gamePattern.length)
        {
            setTimeout(nextSequence,2000)
            platform=[];   
        }
    }
    else{
        console.log("wrong")
        $("#level-title").text("game over start over again");
        startover();
    }
}
function startover()
{
    level=0;
    platform=[];
    gamePattern=[];
    started =false;
}
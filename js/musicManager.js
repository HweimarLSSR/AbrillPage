const music = document.getElementById("bgMusic");

let started=false;

function fadeIn(){
    if(!started){
        music.volume=0;
        music.play();
        started=true;
    }
    gsap.to(music,{volume:.35,duration:2});
}

function fadeOut(){
    gsap.to(music,{volume:0,duration:2});
}

document.body.addEventListener("click",fadeIn,{once:true});

gsap.utils.toArray(".panel").forEach(panel=>{
    ScrollTrigger.create({
        trigger:panel,
        start:"top center",
        end:"bottom center",
        onEnter:fadeIn,
        onEnterBack:fadeIn,
        onLeave:fadeOut,
        onLeaveBack:fadeOut
    });
});

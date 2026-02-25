const months = [
{
    mes:"Agosto-Septiembre",
    frase:"El mes donde todo comenzó",
    media:[
        {type:"img",src:"img/sept1.png"},
        {type:"img",src:"img/sept2.jpeg"},
        {type:"img",src:"img/sept3.jpeg"},
        {type:"img",src:"img/sept4.jpeg"},
       
    ]
},
{
    mes:"Octubre",
    frase:"Aprendimos a quedarnos",
    media:[
        {type:"img",src:"img/oct1.jpeg"},
        {type:"img",src:"img/oct2.jpeg"},
        {type:"img",src:"img/oct3.jpeg"},
        {type:"img",src:"img/oct4.jpeg"}
    ]
},
{
    mes:"Noviembre",
    frase:"un mes en el que te acompañé a la distancia",
    media:[
        {type:"img",src:"img/nov1.jpeg"},
        {type:"img",src:"img/nov2.jpeg"},
        {type:"img",src:"img/nov3.jpeg"},
        
    ]
},
{
    mes:"Diciembre",
    frase:"Quiero que la vida no mantenga unidos por la eternidad",
    media:[
        {type:"img",src:"img/dic1.jpeg"},
        {type:"img",src:"img/dic2.jpeg"},
        {type:"img",src:"img/dic3.jpeg"},
        {type:"img",src:"img/dic4.jpeg"},
        {type:"img",src:"img/dic5.jpeg"},
        {type:"img",src:"img/dic6.jpeg"},
        
        {type:"img",src:"img/dic7.jpeg"},
        {type:"img",src:"img/dic8.jpeg"},
    ]
},

{
    mes:"Enero",
    frase:"Un mes lleno experiencias",
    media:[
        {type:"img",src:"img/ene1.jpeg"},
        {type:"img",src:"img/ene2.jpeg"},
        {type:"img",src:"img/ene3.jpeg"},
        {type:"img",src:"img/ene4.jpeg"},
        {type:"img",src:"img/ene5.jpeg"},
        {type:"img",src:"img/ene6.jpeg"},
        {type:"img",src:"img/ene7.jpeg"},
        {type:"img",src:"img/ene8.jpeg"},
        
    ]
},


];

const collage=document.getElementById("collage");
const title=document.getElementById("monthTitle");
const text=document.getElementById("memoryText");

let index=0;

function createMedia(item){
    let el;

    if(item.type==="img"){
        el=document.createElement("img");
        el.src=item.src;
    }else{
        el=document.createElement("video");
        el.src=item.src;
        el.autoplay=true;
        el.loop=true;
        el.muted=true;
        el.playsInline=true;
    }

    return el;
}

function showMonth(i){

    const m=months[i];

    gsap.to([collage,title,text],{
        opacity:0,
        duration:.4,
        onComplete:()=>{

            collage.innerHTML="";

            m.media.forEach(item=>{
                const el=createMedia(item);
                collage.appendChild(el);

                gsap.fromTo(el,
                    {scale:1.15,opacity:0},
                    {scale:1,opacity:1,duration:1}
                );
            });

            title.innerText=m.mes;
            text.innerText=m.frase;

            gsap.to([collage,title,text],{opacity:1,duration:.8});
        }
    });
}

function next(){ index=(index+1)%months.length; showMonth(index); }
function prev(){ index=(index-1+months.length)%months.length; showMonth(index); }

document.getElementById("next").onclick=next;
document.getElementById("prev").onclick=prev;

document.addEventListener("keydown",e=>{
    if(e.key==="ArrowRight") next();
    if(e.key==="ArrowLeft") prev();
});

setInterval(next,6000);

showMonth(index);

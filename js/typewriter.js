document.querySelectorAll(".poema-section").forEach(sec=>{
    const text = sec.dataset.text;

    const p = document.createElement("div");
    sec.appendChild(p);

    new Typewriter(p,{
        strings:text,
        autoStart:true,
        delay:35
    });
});

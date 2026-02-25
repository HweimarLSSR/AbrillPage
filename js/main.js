gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".panel").forEach(panel=>{
    ScrollTrigger.create({
        trigger:panel,
        start:"top top",
        pin:true,
        pinSpacing:false,
        snap:1
    });
});

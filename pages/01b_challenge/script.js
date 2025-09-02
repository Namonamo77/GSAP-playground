import gsap from "gsap"

gsap.to(".card", {
    opacity: 1,
    scale: 1.3,
    duration: 2,
    onComplete: () => {
        gsap.to(".card", {
            y: -20,
            repeat: -1,
            yoyo: true,
            duration: 0.5,
            ease: "power1.out"
        })

        gsap.to(".card", {
            boxShadow: "0px 0px 60px rgba(59, 158, 246, 1)",
            repeat: -1, 
            yoyo: true,
            duration: 0.5
        })
    }
})
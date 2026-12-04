const heroSection = document.querySelector("#home");
const topArrow = document.querySelector(".top-arrow");

const observer = new IntersectionObserver((entries) =>{

    entries.forEach((entrie) =>{

        if(entrie.isIntersecting){
            topArrow.classList.remove("show");
        }else{
            topArrow.classList.add("show");
        }
    });
})

observer.observe(heroSection);
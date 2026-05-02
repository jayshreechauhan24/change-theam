const change= document.getElementById("changebg");
const background= document.getElementById("bgcolor");
const paragraph= document.getElementById("para")

change.addEventListener('click', ()=>{
    document.body.classList.toggle("dark")
    paragraph.classList.toggle("move")
    if (document.body.classList.contains("dark")){
        // paragraph.textContent="☀️";
        change.style.animation=
        background.style.backgroundColor="black";
        paragraph.style.boxShadow="1px 2px 5px black"
    }
    else{
        // paragraph.textContent="🌙";
        background.style.backgroundColor="white";
    }
})
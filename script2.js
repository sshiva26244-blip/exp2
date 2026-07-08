function selectElements() {
    
    let title = document.getElementById("title");
    title.style.color = "red";


    let msg = document.querySelector(".message");
    msg.style.color = "blue";


    let paras = document.querySelectorAll("p");
    paras.forEach(function(p) {
        p.style.backgroundColor = "yellow";
    });
}

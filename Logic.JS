// Defination or declaration of variables and access the HTML elements by using
// JavaScript functions :-

const ProductID = document.querySelector("#ProductImg");

const Btn = document.querySelectorAll(".btn");


Btn[0].onclick = function(){
    ProductID.src = "Images/image1.png";
    for(bt of Btn){
        bt.classList.remove("active");
    }
    this.classList.add("active");
}

Btn[1].onclick = function(){
    ProductID.src = "Images/image2.png";
    for(bt of Btn){
        bt.classList.remove("active");
    }
    this.classList.add("active");
}

Btn[2].onclick = function(){
    ProductID.src = "Images/image3.png";
    for(bt of Btn){
        bt.classList.remove("active");
    }
    this.classList.add("active");
}


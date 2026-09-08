var left = document.querySelector(".left");
var right = document.querySelector(".right");
var slider = document.querySelector(".slider");
var slideCount = 1;
var images= document.querySelectorAll(".images").length;

function rightSlide(){
     if (slideCount<images) {
        slider.style.transform=`translateX(-${slideCount*1200}px)`;
        slideCount++;
        // Slider slides to next slide
    }else{
        slider.style.transform=`translateX(0px)`;
        slideCount=1;
        // it get slider back to the 1st slide and reset the slidecount
    }
}

function leftSlide(){
    if (slideCount>1) {
        slideCount--;
        slider.style.transform=`translateX(-${(slideCount*1200)-1200}px)`;
        // Slider slides to previous slide
    } else {
        slider.style.transform=`translateX(-${(images-1)*1200}px)`;
        slideCount=images;
        // Slider slides to last slide
    }
}

setInterval(() => {
    rightSlide();
},10000);

right.addEventListener("click",rightSlide);

left.addEventListener("click",leftSlide);

document.addEventListener("keydown",(event)=>{
    if (event.code=="ArrowLeft"){
        leftSlide();
    }else{
        rightSlide();
    }
})
import React, { useEffect } from 'react';

export function SliderHome() {
    useEffect(() => {
        const btnLeft = document.querySelector(".btn-left"),
            btnRight = document.querySelector(".btn-right"),
            slider = document.querySelector("#slider"),
            sliderSection = document.querySelectorAll(".slider-section");
        
        btnRight.addEventListener("click", moveToRight);
        btnLeft.addEventListener("click", moveToLeft);
        
        const intervalId = setInterval(() => {
            moveToRight();
        }, 3000);
        
        let operacion = 0,
            counter = 0,
            widthImg = 100 / sliderSection.length;
        
        function moveToRight() {
            if (counter >= sliderSection.length - 1) {
                counter = 0;
                operacion = 0;
                slider.style.transform = `translate(-${operacion}%)`;
                slider.style.transition = "none";
                return;
            } 
            counter++;
            operacion += widthImg;
            slider.style.transform = `translate(-${operacion}%)`;
            slider.style.transition = "all ease .6s";  
        }  
        
        function moveToLeft() {
            counter--;
            if (counter < 0) {
                counter = sliderSection.length - 1;
                operacion = widthImg * (sliderSection.length - 1);
                slider.style.transform = `translate(-${operacion}%)`;
                slider.style.transition = "none";
                return;
            } 
            operacion -= widthImg;
            slider.style.transform = `translate(-${operacion}%)`;
            slider.style.transition = "all ease .6s";
        } 

        return () => {
            clearInterval(intervalId);
            btnRight.removeEventListener("click", moveToRight);
            btnLeft.removeEventListener("click", moveToLeft);
        };
    }, []);

    return (
        <>
            <div className="btn-left"><i className='bx bx-chevron-left'></i></div>
            <div className="btn-right"><i className='bx bx-chevron-right'></i></div>
        </>
    );
};


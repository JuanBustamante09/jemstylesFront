import '../../../assets/products/sliderProducts.css'

import React from "react";
import Slider from "react-slick";

import { resourcesHome } from '../../resources/resourcesHome'
import { settings } from '../../resources/settingSlider';

function MultipleItems() {
    return (
        <>
            <div className="contain-slider">
                <h2 className='title-exposition'>Explore our new collection</h2>
                <div className="slider-container">
                    <Slider {...settings}>
                    <div>
                        <img className='img-fluid' src={resourcesHome.templateCamisaDesign2} alt="" />
                    </div>
                    <div>
                        <img className='img-fluid' src={resourcesHome.templateCamisaDesign14} alt="" />
                    </div>
                    <div>
                        <img className='img-fluid' src={resourcesHome.templateCamisaDesign8} alt="" />
                    </div>
                    <div>
                        <img className='img-fluid' src={resourcesHome.templateCamisaDesign11} alt="" />
                    </div>
                    <div>
                        <img className='img-fluid' src={resourcesHome.templateCamisaDesign7} alt="" />
                    </div>
                    <div>
                        <img className='img-fluid' src={resourcesHome.templateCamisaDesign15} alt="" />
                    </div>
                    </Slider>
                </div>
            </div>
        </>
    );
}


export function SliderProducts() {
  return (
    <MultipleItems/>
  );
}


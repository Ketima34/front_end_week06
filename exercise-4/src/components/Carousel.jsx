import React, {useState} from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";


export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
 
  /* You will need to hanle the click on left and right button */

const [Index ,SetIndex] = useState(0);
  /* You will need to manage the cases when we are on the last image or first image*/
function onLeftClick() {
  if(Index === 0){
    SetIndex(images.length-1);
  }else{
    SetIndex(Index-1);
  }
}

function onRightClick() {
  if(Index === images.length-1){
    SetIndex(0);
  }else{
    SetIndex(Index+1);
  }
}
  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={onLeftClick} />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[Index].src} alt={images[Index].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={onRightClick} />
    </div>
  );
};

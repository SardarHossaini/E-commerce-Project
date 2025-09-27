import React from "react"
import FlashCard from "./FlashCard"
import "./style.css"

interface FlashDealsProps {
  productItems: any[]; // Replace 'any[]' with the correct type if available
  addToCart: (item: any) => void; // Replace 'any' with the correct item type if available
}

const FlashDeals: React.FC<FlashDealsProps> = ({ productItems, addToCart }) => {
  return (
    <>
      <section className='flash'>
        <div className='container'>
          <div className='heading f_flex'>
            <i className='fa fa-bolt'></i>
            <h1>Flash Delas</h1>
          </div>
          <FlashCard productItems={productItems} addToCart={addToCart} />
        </div>
      </section>
    </>
  )
}

export default FlashDeals

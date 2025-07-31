import React from 'react'
import './Offers.css'

const Offers = () => {
  return (
   
        <div className="offers-container">
      <h2 className="audience-title">Exclusive Offers & Deals</h2>
     
     <div className="accordion">
        <details>
          <summary className='fst-italic text-warning text-center m-3'> Festival Combo Offer</summary>
          <p className='fst-italic text-secondary'>Get ₹100 off and free gift wrapping on Bhaiya-Bhabhi Rakhi sets. Valid till Aug 15.</p>
        </details>

        <details>
          <summary className='fst-italic text-warning text-center m-3'> Wedding Season Special</summary>
          <p className='fst-italic text-secondary'>Flat 20% off on bridal gold and diamond sets for bookings above ₹15,000.</p>
        </details>

        <details>
          <summary className='fst-italic text-warning text-center m-3'> Daily Wear Discount</summary>
          <p className='fst-italic text-secondary'>Buy 2 or more daily wear items and get 10% off on your cart.</p>
        </details>

        <details>
          <summary className='fst-italic text-warning text-center m-3'> Women’s Glow Pack</summary>
          <p className='fst-italic text-secondary'>Special 15% off on women’s collection + free surprise gift!</p>
        </details>

        <details>
          <summary className='fst-italic text-warning text-center m-3'> Anniversary Sale</summary>
          <p className='fst-italic text-secondary'>Celebrate with us! Upto 25% off on all stone and pearl sets till July 30.</p>
        </details>
      </div>
 </div>

   
  )
}

export default Offers
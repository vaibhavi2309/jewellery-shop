import React from 'react'
import './Customgift.css'

const customgift = () => {
  return (
<div className="banners-section container-fluid px-0 my-5">
  <div className="row g-0">
    <h2 className="tx">Special Collections</h2>
    <div className="col-md-6">
      <div className="custom-banner position-relative">
        <img src="/images/cus2.jpg" alt="Custom Jewelry" className="img-fluid w-100" />
        <div className="banner-text position-absolute top-50 start-50 translate-middle text-center text-light">
        <div className='text'> <h2 className="display-5 fw-bold"  >Custom Creations</h2>
          <p >Your imagination, our craftsmanship.</p></div>
        </div>
      </div>
    </div>

    <div className="col-md-6">
      <div className="gift-banner position-relative">
        <img src="/images/gift1.webp" alt="Gift Collection" className="img-fluid w-100" />
        <div className="banner-text position-absolute top-50 start-50 translate-middle text-center text-light">
         <div className='text'>  <h2 className="display-5 fw-bold" >Gift Collection</h2>
          <p >Celebrate every bond with sparkle and grace.</p></div>
        </div>
      </div>
    </div>

  </div>
</div>

  )
}

export default customgift
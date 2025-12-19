import React from 'react'

export default function Footer() {
  return (
    <>
    <div className=" bg-secondary">
      <div className="row">
        <div className="col-md-4">
        <div className="location text-center text-white py-5">
          <h3 className='text-uppercase fs-3 pb-2'>location</h3>
          <p className='fw-bold'>2215 John Daniel Drive</p>
          <p className='fw-bold'>Clark, MO 65243</p>
        </div>
      </div>
      <div className="col-md-4">
        <div className="around text-center text-white py-5">
          <h3 className='fs-3'>AROUND THE WEB</h3>
          <div className="social d-flex pt-2 ms-5 ps-4">
            <div className='borderv p-2 ms-5 border border-2 rounded-circle '>
            <i class="fs-5 fa-brands fa-facebook-f"></i>
          </div>
          <div className='borderv p-2 ms-4 border border-2 rounded-circle '>
            <i class="fs-5 fa-brands fa-twitter"></i>
          </div>
          <div className='borderv p-2 ms-4 border border-2 rounded-circle '>
            <i class="fs-5 fa-brands fa-linkedin-in"></i>
          </div>
          <div className='borderv p-2 ms-4 border border-2 rounded-circle '>
            <i class="fs-5 fa-solid fa-earth-americas"></i>
          </div>
          </div>
        </div>
      </div>
      <div className="col-md-4 text-center text-white py-5">
        <h3 className='fs-3'>ABOUT FREELANCER</h3>
        <p className='fw-bold'>ABOUT FREELANCER</p>
      </div>
      </div>
      
    </div>
    <div className='bg-dark text-white text-center py-4'>
        <p>Copyright © Your Website 2021</p>
      </div>
    </>
  )
}

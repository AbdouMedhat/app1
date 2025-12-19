import React from 'react'
import photo1 from '../../assets/photo1.png'
import photo2 from '../../assets/photo2.png'
import photo3 from '../../assets/photo3.png'
import abdou from '../Portfolio/Portfolio.module.css'
export default function Portfolio() {
  return (
    <>
    <body className='pt-5 '>
        
         <h1 className='fs-1 text-uppercase fw-bold text-dark text-center mt-5 pt-5'>portfolio component </h1>
    <div className="text-center fs-5 pt-3">
        <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      </div>


    <div className="container my-5 pt-5">
        <div className="row g-5">
            <div className="col-md-4">
                <div className={`position-relative ${abdou.demo}`}>
                    <div className={`${abdou.leyar} position-absolute d-flex justify-content-center align-items-center  top-0 bottom-0 start-0 end-0 rounded-4`}>
                        <i class="fa-solid fa-plus fs-1 text-white "></i>
                    </div>
                    <img className='w-100 rounded-4' src={photo1} alt="" data-bs-toggle="modal" data-bs-target="#exampleModal"/>
                </div>
            </div>
            <div className="col-md-4">
                <div>
                    <img className='w-100 rounded-4' src={photo2} alt="" data-bs-toggle="modal" data-bs-target="#exampleModa2"/>
                </div>
            </div>
            <div className="col-md-4">
                <div>
                    <img className='w-100 rounded-4' src={photo3} alt="" data-bs-toggle="modal" data-bs-target="#exampleModa3" />
                </div>
            </div>
            <div className="col-md-4">
                <div>
                    <img className='w-100 rounded-4' src={photo2} alt="" data-bs-toggle="modal" data-bs-target="#exampleModa4" />
                </div>
            </div>
            <div className="col-md-4">
                <div>
                    <img className='w-100 rounded-4' src={photo3} alt="" data-bs-toggle="modal" data-bs-target="#exampleModa5" />
                </div>
            </div>
            <div className="col-md-4">
                <div>
                    <img className='w-100 rounded-4' src={photo1} alt="" data-bs-toggle="modal" data-bs-target="#exampleModa6" />
                </div>
            </div>
        </div>
    </div>
    </body>


    {/* <!-- Button trigger modal --> */}


{/* <!-- Modal --> */}
<div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        <img src={photo1} alte className='w-100' />
      </div>
    </div>
  </div>
</div>
<div className="modal fade" id="exampleModa2" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        <img src={photo2} alte className='w-100' />
      </div>
    </div>
  </div>
</div>
<div className="modal fade" id="exampleModa3" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        <img src={photo3} alte className='w-100' />
      </div>
    </div>
  </div>
</div>
<div className="modal fade" id="exampleModa4" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        <img src={photo2} alte className='w-100' />
      </div>
    </div>
  </div>
</div>
<div className="modal fade" id="exampleModa5" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        <img src={photo3} alte className='w-100' />
      </div>
    </div>
  </div>
</div>
<div className="modal fade" id="exampleModa6" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        <img src={photo1} alte className='w-100' />
      </div>
    </div>
  </div>
</div>


    </>
  )
}

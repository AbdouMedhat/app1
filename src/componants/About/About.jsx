import React from 'react'

export default function About() {
  return (
    <>
    <body className='bg-success pt-5 mt-5'>
      <div className='bg-success w-100 container'>
      <h1 className='fs-1 text-uppercase fw-bold text-white text-center mt-5'>about component</h1>
      <div className="text-center text-white fs-5 pt-3">
        <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      </div>
      <div className="row py-5">
        <div className="col-md-6 px-5 text-white fs-4">
          <p>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
        </div>
        <div className="col-md-6 px-5 text-white fs-4 ">
          <p>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML,
             CSS, and JavaScript as well as optional SASS stylesheets for easy customization.          
             </p>
        </div>
      </div>
    </div>
    </body>
    </>
  )
}

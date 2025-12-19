import React from 'react'

export default function Contact() {
  return (
    <>
     <body className='pt-5'>
        <h1 className='fs-1 text-uppercase fw-bold text-dark text-center mt-5 pt-5'>conatct section</h1>
    <div className="text-center fs-5 pt-3">
        <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      <i class="fa-solid fa-star ms-3"></i>
      </div>
    <div className="w-75 m-auto">
       <div className='py-5'>
          <div className="form-floating mb-3 ">
            <input type="text" className="form-control border border-bottom" id="floatingInput" placeholder="name@example.com" />
            <label htmlFor="floatingInput">userName</label>
          </div>
          <div className="form-floating mb-3">
            <input type="number" className="form-control" id="floatingPassword" placeholder="Password" />
            <label htmlFor="floatingPassword">userAge</label>
          </div>
          <div className="form-floating mb-3">
            <input type="email" className="form-control" id="floatingPassword" placeholder="Password" />
            <label htmlFor="floatingPassword">userEmail</label>
          </div>
          <div className="form-floating mb-3">
            <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
            <label htmlFor="floatingPassword">userPassword</label>
          </div>
</div>

    </div>
     </body>
    </>
  )
}

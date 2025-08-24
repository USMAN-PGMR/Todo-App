import React from 'react'

export default function Footer() {
  var now= new Date();
var year= now.getFullYear();
  return (
    <div className="container-fluid gradiant">
        <div className="row">
            <div className="col text-center">
                <p className='text-dark mb-0 py-2 ' >
            &copy; {year} All Right Reserved 

                </p>
            </div>
        </div>
    </div>
  )
}

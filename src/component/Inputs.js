import React, { useState } from 'react'

function Inputs() {
    const[Weight,setWeight]=useState('');
    const[Height,setHeight]=useState('');
    const[bmi,setbmi]=useState('');
    const calculateBMI=(e)=>{
        e.preventDefault();
        const h=Height/100;
        const BMI=Weight/(h*h);
        setbmi(BMI.toFixed(2));
        

    }

  return (
    <div className='container'>
    <div className="card justify-content-center mt-5">
  <div className="card-body">
    <h5 className="card-title text-center">Welcome To BMI Calculator</h5>
    <form onSubmit={calculateBMI}>
        <div className="mb-3">
    <label  className="form-label">Weight</label>
    <input type="number" className="form-control" required value={Weight} onChange={(e)=>setWeight(e.target.value)} />
    </div>
    <div className="mb-3">
    <label  className="form-label">Height</label>
    <input type="number" className="form-control" required value={Height} onChange={(e)=>setHeight(e.target.value)} />
    </div>
        <div>
            <button className='btn btn-primary' type='submit'>Submit</button>
        </div>
        {bmi&&(<div className="mb-3 text-center">
        <label className="form-label ">YOUR BMI IS : {bmi}</label>
        </div>)}
        
      </form>
  </div>
</div>
    </div>
  )
}

export default Inputs

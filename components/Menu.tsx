"use client"

import { useMenu } from '../context/MenuContext';
import React, { useState } from 'react'

const Menu = () => {
    const { setSubType, setOpType , opType,subtype} = useMenu();
    const handlesubTypeChange = (e:React.ChangeEvent<HTMLSelectElement>) => {
        const selectedType = e.target.value;
        setSubType(selectedType);
    }

    const handleChange = (e:React.ChangeEvent<HTMLSelectElement>) => {
        const selectedVal = e.target.value;
        setOpType(selectedVal);
        setSubType("");
    }
  return (
    <div>
          <select name="type" id="type" onChange={handleChange} className='m-3 border border-blue-600 font-semibold text-xs'>
              <option value="">Select the type</option>
              <option value="symbolic">Simplify the Expression</option>
             
              <option value="eval">Evaluate the expression</option>
       
             <option value="roots">Find roots of Polynomial</option>

          </select>
          
  
          <select name="subtype" id="sub" onChange={handlesubTypeChange} value={subtype} className='m-3 border border-blue-600 font-semibold text-xs'> 
          <option value="">Select SubType</option>
               {opType === "symbolic" && (
                  <>
                      <option value="simplify">Simplify</option>   
                          <option value="derivative">Derivative</option>
                          <option value="integration">Integration</option>
                   </>

              )}
              {opType === "eval" && (
                   <>
                  <option value="eval">
                      Arithmetic
                  </option>
                  
                  <option value="eval">
                      Fraction
                  </option>
                  
                  <option value="eval">
                      Radical
                  </option>
                  
                  <option value="eval">
                      Boolean
                      </option>
                      </>
              )}

              { opType==="roots" && (
                  <>
                      <option value="root">
                          Find Roots
                  </option>
                  </>
              )}

          </select>
    </div>
  )
}

export default Menu

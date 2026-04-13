import React, { useState } from 'react'

import style from './Calculator.module.css'

function Calculator() {
    
    let [result, updateRes] = useState(0)

    function valIncrement(e){

        document.querySelector('.displayres').value += e.target.value
        
    }

    function valSlice(){

        var val = document.querySelector('.displayres')

        val.value = val.value.slice(0, -1)
    }


    function evaluation(){

        let evalval = document.querySelector('.displayres').value

        let res = eval(evalval)

        document.querySelector('.displayres').value = res
         
    }

    function clearAll(){
        document.querySelector('.displayres').value = ""
    }

    // document.querySelector('.displayres').value = result

  return (
    <div>
        <div className="calculator border-1 p-2 min-h-[300px] min-w-[300px] bg-black rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
            <div className="display  border-1 mb-[20px] mt-8 pr-3 text-right p-2 bg-white rounded-lg">
                <input type="text" className="displayres text-right text-2xl"  placeholder="00" style={{border: `none`, width: `100%`, height: `100%`, outline: `none`}}/>
            </div>
        
            <div className={`${style.numberssection} border-1 p-3 grid grid-cols-4 gap-[50px]`}>
            
                <input type="button" value = 'C' onClick = {clearAll}/>
                <input type="button" value = 'DEL'onClick = {valSlice}/>
                <input type="button" value = '/' onClick ={valIncrement}/>
                <input type="button" value = '.' onClick = {valIncrement}/>
            
                <input type="button" value = '7' onClick = {valIncrement}/>
                <input type="button" value = '8' onClick = {valIncrement}/>
                <input type="button" value = '9' onClick = {valIncrement}/>
                <input type="button" value = '*' onClick = {valIncrement}/>
            
                <input type="button" value = '4' onClick = {valIncrement}/>
                <input type="button" value = '5' onClick = {valIncrement}/>
                <input type="button" value = '6' onClick = {valIncrement}/>
                <input type="button" value = '-' onClick = {valIncrement}/>
                
                <input type="button" value = '1' onClick = {valIncrement}/>
                <input type="button" value = '2' onClick = {valIncrement}/>
                <input type="button" value = '3' onClick = {valIncrement}/>
                <input type="button" value = '+' onClick = {valIncrement}/>
                <input type="button" value = '00'onClick = {valIncrement}/>
                <input type="button" value = '0' onClick = {valIncrement}/>
                <input type="button" value = '=' onClick = {evaluation}/>
            </div>
    
        </div>
    </div>
  )
}

export default Calculator
import React, { useState } from 'react'

type data ={
    text: any,
     placeholder: string,
      className:string,
      readonly: boolean,
      type:string,
      onChangeFn:any
}

function Input({text, placeholder, className,onChangeFn, type , readonly}:data) {
   
  return (
    <input type={type} readOnly={readonly} onChange={onChangeFn}  value={text} placeholder={placeholder} className={`${className} rounded-xl min-w-64 w-full focus:border-gray-500 border-gray-200 border px-3 py-2 text-sm`}/>
  )
}

export default Input
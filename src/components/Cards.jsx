import React from 'react'
//@ts-ignore
const Cards = ( {children, bg = 'bg-blue-100'} ) => {
  return (
    <div className={`${bg} p-6 rounded-lg shadow-md `}>{children}</div>
  )
}

export default Cards
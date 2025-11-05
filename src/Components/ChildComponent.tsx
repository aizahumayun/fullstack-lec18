import React from 'react'
interface ChildComponentProps {
    title: string
    onChildEvent?: (value: number) => void
} 
const ChildComponent = ({title, onChildEvent}: ChildComponentProps) => {
  return (
    <div>
      <h1>{title}</h1>
      <button className='bg-red-200' onClick={() => onChildEvent?.(42)}>Get value</button>
    </div>
  )
}

export default ChildComponent

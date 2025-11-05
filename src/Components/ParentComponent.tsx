import React from 'react'
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
    function handleClick(value: number) {
        console.log("Button clicked in ChildComponent", value);
    }
  return (
    <div>
        <h1>Parent Component</h1>
        <ChildComponent title="Child Component" onChildEvent={handleClick} />
    </div>
  )
}

export default ParentComponent

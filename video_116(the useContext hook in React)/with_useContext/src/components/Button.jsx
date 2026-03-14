import React, { useContext } from 'react'
import Component1 from './Component1'
import { counterContext } from "../context/context"

const Button = () => {
    const value = useContext(counterContext)
    return (
        <div>
            <span><Component1 /></span>
            <button style={{ border: "2px solid red" }} onClick={() => { value.setCount(value.count + 1) }}>i am a button</button>
        </div>
    )
}

export default Button

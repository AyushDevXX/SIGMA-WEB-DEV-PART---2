import React, { useEffect } from 'react'

const Navbar = (props) => {

    // run on every render
    useEffect(() => {
      alert("EVERY RENDER.........")
    })

    // run only on first render.
    useEffect(() => {
      alert("hey boy welcome to my page..... Brother")
    }, [])

    // run when the color or (any certain value) is changed
    useEffect(() => {
        alert("color was changed")
    }, [props.color])

    // example of cleanup function
    useEffect(() => {
        alert("hey welcome to my page,  this is the first render of app.jsx")

        return ()=>{
            alert("the component was unmounted")
        }
    },[])
    

    return (

        <div>
            hey i am navbar of color {props.color} hehe.....
        </div>
    )
}

export default Navbar

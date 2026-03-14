import React from 'react'
import Script from 'next/script'

const contact = () => {
    return (
        <div>
            <Script>
                {/* we can write javascript code here */}
                {`alert("welcome to the contact page");`}
            </Script>
            i am contact
        </div>
    )
}

export default contact

export const metadata = {
    title: "contact:route",
    description: "this is contact route",
};
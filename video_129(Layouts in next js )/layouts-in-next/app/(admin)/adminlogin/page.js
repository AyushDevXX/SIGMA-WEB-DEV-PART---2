import React from 'react'

const page = () => {
  return (
    <div>
      Admin Login
      <p>feel free to login as an admin</p>
    </div>
  )
}

export default page


// or Dynamic metadata
export async function generateMetadata({ params }) {
  return {
    title: '...............',
  }
}

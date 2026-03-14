import React from 'react';
import { memo } from 'react';

const Navbar = ({ adjective, getAdjective }) => {
  console.log("Navbar rendering");
  return (
    <>
      <div>
        I am a {adjective} Navbar
      </div>
      <div className="button">
        <button onClick={() => getAdjective()}>Change me</button>
      </div>
    </>
  );
}

export default memo(Navbar);

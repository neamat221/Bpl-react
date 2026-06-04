import React from 'react';
import navimg from '../../assets/logo.png'
import dolar from '../../assets/dollar 1.png'

const Nav = ({ab}) => {
    return (
         <div className="navbar max-w-[1200px] mx-auto">
  <div className="flex-1">
    <a className=" text-xl">
      <img className='w-[60px] h-[60px]' src={navimg} alt="" />
    </a>
  </div>
  <div className="flex mx-5 text-lg font-bold">
        <span className="flex mx-2">{ab}</span>
    <span>Coins</span>
    <img className='w-[30px] h-[30px] mx-2' src={dolar} alt="" />
    
  </div>
         </div>
    );
};

export default Nav;
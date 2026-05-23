import React from 'react';
import Main from './Main';
import Header from './Header1/Header';
const main = () => {
  return (
    <div className='w-full h-full flex flex-col gap-1'>
      // header 

      <Header/>

      // main secion 
      <Main/>
    </div>
  )
}

export default main

import React from 'react'
import Userlist from './component/Userlist'
import Form from './component/Form'


 
function App() {
  return (
    <div className='flex flex-wrap h-screen items-center justify-center gap-10'>
      <Form/>
      <p className='h-[200px]'>| <br /> | <br /> | <br /> | <br /> | <br /> | <br /> | <br /> | <br /> | <br /> | </p>
      
      <Userlist/>
    </div>
  )
}

export default App
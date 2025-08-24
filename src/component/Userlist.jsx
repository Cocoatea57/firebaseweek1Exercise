import React, { useEffect } from 'react'
import useStore from '../userStore'



export default function Userlist() {
    const {users, fetchData} =useStore();

    useEffect(() => {
        fetchData()
    },[fetchData])


  return (
    <div className='shadow-2xl bg-white'>
        <h1 className='m-4'>users</h1>
        <div className='m-4'>
            {
            users.map((contact)=> (
                <div className='m-4 border-b-2'>
                    <h1>{contact.name}</h1>
                    <p>{contact.email}</p>
                </div>
            ))
        }
        </div>
        

    </div>
  )
}

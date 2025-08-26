import React, { useEffect, useState } from 'react'
import useStore from '../userStore'



export default function Userlist() {
    const {users, fetchData, setActiveUser,deleteUser } =useStore();
    

    useEffect(() => {
        fetchData()
    },[fetchData])


  return (
    <div className='shadow-2xl bg-white'>
        <h1 className='m-4'>users</h1>
        <div className='m-4'>
            {
            users.map((user)=> (
                <div className='m-4 border-b-2' key={user.id}>
                    <h1>Name: {user.name}</h1>
                    <p>Email: {user.email}</p>
                    <button className='text-green-500 px-4'
                    onClick={() => setActiveUser(user)}
                    >edit</button>
                    <button className='text-red-500 px-4'
                    onClick={() => deleteUser(user.id)}
                    >del</button>
                </div>
            ))
        }
        </div>
        

    </div>
  )
}

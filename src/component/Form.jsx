import { useEffect, useState } from 'react'
import {React} from 'react'
import useStore from '../userStore'


export default function Form() {
    const {addUser,fetchData , activeUser, editUser} = useStore()
    const [name,setName] = useState('')
    const [email, setEmail] = useState('')

    useEffect(()=> {
        if(activeUser){
            setName(activeUser.name)
            setEmail(activeUser.email )
        }

        fetchData()
    },[fetchData , activeUser])

    const handleSubmit = (e) =>{
        e.preventDefault()
        if(!(name,email)){
            alert('Enter name and Email')
            return
        }
        let newUser = {
            name,
            email
        }
        if(activeUser){
            editUser(activeUser.id, newUser)
        }else{
        addUser(newUser)
        }

        setEmail('')
        setName('')
    }

  return (
    <div className=' flex flex-wrap  flex-col border-l-2 m-4 p-2 shadow-xl gap-10'>
        <h1>create Contact</h1>

        <div className='flex flex-wrap'>
            <form  onSubmit={handleSubmit} className='flex flex-wrap gap-10'>
                <div>
                    <label htmlFor="">Name</label>
                    <input type="text" name="name" value={name}  onChange={(e) => setName(e.target.value)} placeholder='Name' className='px-2' />
                </div>
                <div>
                    <label htmlFor="">Email</label>
                    <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email address' className='px-2'/>
                </div>

                <button type='submit' className='bg-green-500 p-1 ml-2 rounded-lg hover:shadow-xl cursor-pointer'>{!activeUser? 'save' : 'update'}</button>
            </form>
        </div>
    </div>
  )
}


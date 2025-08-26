import { create } from "zustand";
import {  addDoc, getDocs, updateDoc,deleteDoc,doc, collection } from "firebase/firestore";
import { db } from "./services/firebaseConfig";


const useStore = create((set, get) => ({
    users: [],
    activeUser: null,



    setActiveUser:(user) => set({activeUser : user}),

    fetchData: async () => {
        const queryShot = await getDocs(collection(db, 'users'));
        const data = queryShot.docs.map((doc) => ({id: doc.id, ...doc.data()}))
        set({users: data})
    },


    addUser: async(newUser) => {
        const docRef = await addDoc(collection(db, 'users'), newUser);
        set({users:[...get().users,{id: docRef.id, ...newUser}]})
       
    },

    editUser: async(userId , updatedDetails) =>{
        const userRef = doc(db , 'users', userId )
        await updateDoc(userRef,updatedDetails)

        set({
           users: get().users.map((user)=> 
            user.id === userId ? {...user, ...updatedDetails}: user
           )
        })
        activeUser: null
    }, 

    deleteUser: async(userId) => {
      const userRef = doc(db, 'users', userId)
      await deleteDoc(userRef)

      set({
        users: get().users.filter((user)=>
            user.id !== userId)
      })
    }
}))

export default useStore
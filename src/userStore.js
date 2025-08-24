import { create } from "zustand";
import {  addDoc, getDocs, updateDoc,deleteDoc,doc, collection } from "firebase/firestore";
import { db } from "./services/firebaseConfig";


const useStore = create((set, get) => ({
    users: [],

    fetchData: async () => {
        const queryShot = await getDocs(collection(db, 'users'));
        const data = queryShot.docs.map((doc) => ({id: doc.id, ...doc.data()}))
        set({users: data})
    },


    addUser: async(newUser) => {
        const docRef = await addDoc(collection(db, 'users'), newUser);
        set({users:[...get().users,{id: docRef.id, ...newUser}]})
       
    }
}))

export default useStore
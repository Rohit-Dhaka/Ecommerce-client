import axios from 'axios'
import { createContext, useContext, useState } from 'react'


export const Mycontext = createContext(null)



export const  MycontextProvider = ({children}) =>{
    const [ products , setProduct] = useState([])

    const singup = async (formdata) => {
        try{
             const response = await axios.post('http://localhost:4000/api/v1/auth/signup' , formdata)
             console.log("res", response)

        }
        catch(error){
            console.log("error", error)
        }
    }

    const login  = async (formdata) => {
        try{
            const response = await axios.post('http://localhost:4000/api/v1/auth/login', formdata)            

            const token = response.data.token 
            localStorage.setItem("token", token)

        }
        catch(error){
            console.log("error", error)
        }

    }
    const addproducts = async (formdata) => {
        try{
            const token = localStorage.getItem('token')
            const response = await axios.post('http://localhost:4000/api/v1/product/productadd' , formdata ,{
                headers:{
                    Authorization:  `Bearer ${token}`
                }
            } )

            console.log("response",response)
        }
        catch(error){
            console.log("error", error)
        }

    }
    const getproducts = async () =>{
        try{
            const token = localStorage.getItem('token')
            const response = await axios.get('http://localhost:4000/api/v1/product/productget' , {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            setProduct(response.data.allproducts)

        }
        catch(error){
            console.log("error", error)
        }
    }
    return(
        <Mycontext.Provider value={{singup , login ,addproducts , products ,getproducts}}>
            {children}
        </Mycontext.Provider>
    )
}


export const MycontextUser = () => useContext(Mycontext)
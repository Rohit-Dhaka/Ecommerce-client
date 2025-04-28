import React, { useEffect, useState } from 'react'
import { MycontextUser } from '../context/context'

const Products = () => {
    const {addproducts ,products ,getproducts} = MycontextUser();
    const [ prevev, setPreve ] = useState('')
    const [ formdata , setFormdata] = useState({title:'' ,description:'',price:'' })


    const handleSbumit = (e) => {
        e.preventDefault();
        addproducts(formdata);
        setFormdata({title:'' ,description:'',price:''})
        
    }

    const handleFileUploads = (e) =>{
        const file = e.target.files[0]
        const reader = new FileReader();
        reader.onloadend = () =>{
            setFormdata({...formdata, image:reader.result})
            setPreve(reader.result)
        }
        reader.readAsDataURL(file)
    }

    useEffect(() => {
        getproducts();
    },[])

  return (
    <section>
        <div className="container">
            <form  onSubmit={handleSbumit}>
                    <input type="text" placeholder='title' value={formdata.title} onChange={(e) => setFormdata({...formdata, title:e.target.value})} />
                    <input type="text" placeholder='description' value={formdata.description} onChange={(e) => setFormdata({...formdata, description:e.target.value})} />
                    <input type="text" placeholder='price' value={formdata.price} onChange={(e) => setFormdata({...formdata, price:e.target.value})} />
                    <input type="file"  onChange={handleFileUploads} />
                    <img src={prevev} alt="" />
                    <input type="submit" value='Add Products' />
            </form>

            {products.map((product , index) => (
                <div key={index} className='w-3/12'>
                    <img src={product.imageUrl} alt="" />
                    <h2>{product.title}</h2>
                    <h3>{product.description}</h3>
                    <h4>{product.price}</h4>

                </div>
            ))}
        </div>
    </section>
  )
}

export default Products
import React, { useState } from 'react'
// const initialProducts = [{
//   id: 0,
//   name: 'Baklava',
//   count: 1,
// }, {
//   id: 1,
//   name: 'Cheese',
//   count: 5,
// }, {
//   id: 2,
//   name: 'Spaghetti',
//   count: 2,
// }];
let initialShapes = [
  { id: 0, type: 'circle', x: 50, y: 100 },
  { id: 1, type: 'square', x: 150, y: 100 },
  { id: 2, type: 'circle', x: 250, y: 100 },
];
function ChallengeArray() {
    // const [products, setProducts] = useState(initialProducts);
    const[shapes,setShapes]=useState(initialShapes)
    // const handleAddProduct = (id) => {
    //     setProducts(products.map(product=>{
    //         if (product.id === id) {
    //             return {...product, count: product.count + 1};
    //         }
    //         return product;
    //     }))
    // }
    // const handleRemoveProduct = (id) => {
    //   setProducts(products.map(product=>{
    //     if(product.id===id)
    //     {
    //         return{...product,count:product.count - 1}
    //     }
    //     return product;
    //   }))
    // }   
    const handleMoveShapesDown = () => {
    const nextshapes=shapes.map(shape=>{
        if(shape.type==="square")
            return shape
        else return{...shape,y:shape.y + 50}
    })
    setShapes(nextshapes)
  };
  return (
    <>
   {/* <ul>
    {products.map((product) => (
        <li key={product.id} className='flex gap-4 justify-center items-center text-black'>
            <p>{product.name}</p>
            <b>{product.count}</b>
            <button className='bg-gray-400 text-white rounded-md w-8' onClick={()=>handleAddProduct(product.id)}>+</button>
            <button className='bg-red-500 text-white rounded-md w-8' onClick={()=>handleRemoveProduct(product.id)}>-</button>
        </li>
    ))}
   </ul> */}

   <button className='bg-gray-500 ' onClick={handleMoveShapesDown}>move circles down</button>

    {shapes.map((shape)=>(
<div
          key={shape.id}
          style={{
          background: 'purple',
          position: 'absolute',
          left: shape.x,
          top: shape.y,
          borderRadius:
            shape.type === 'circle'
              ? '50%' : '',
          width: 20,
          height: 20,
        }} />            
    ))}

    </>
  )
}

export default ChallengeArray

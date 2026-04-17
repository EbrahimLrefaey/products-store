import React , {createContext, useState , useEffect} from 'react'

const apiValue = createContext () ; 

function AllData({children}) {
    const [api , setApi] = React.useState([]) ;
    useEffect(() => {
        fetch("https://dummyjson.com/products")
          .then(  (item)=>{
            return item.json();
          })
          .then((element) => { 
            setApi(element.products);
          })
      }, []); 

  return (
    <apiValue.Provider  value = {api}>

        {children} 
    </apiValue.Provider>
  )
}

export {AllData , apiValue}  ; // عشان بستخدم اكتر من قيمه  

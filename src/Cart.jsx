
function Cart({allData}) {
  return (
    <div>

        {allData?.map( (item)=>{
            if (item.id>=3){
              return (
                <div>
                        <h2>My name is {item.firstName} {item.lastName} </h2>
                        <h5>My color is {item.color} </h5>
                        <h5>My id is {item.id} </h5>
                        <hr />

                </div>
              )  
              
            }else{
              return (
                <div>
                  <h3>not in range </h3>
                  <h3>not in range </h3>
                </div>
              )
            }
        })}

        {/* <h1> My name is {nameee} </h1> */}
        {/* <h1> My color is {colorrr} </h1>  */}
    </div>
  )
}

export default Cart ;
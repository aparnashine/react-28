import { useEffect } from "react";


const Counter=({count,data})=>{

    const handleCounter=()=>{
        console.log( " handleCounter");
        
    }

    const handleData =() =>{
        console.log("handle data calls");
        
    }
    useEffect(()=>{
       handleCounter();
    },[]);
    // handleCounter();

    //har bar karana hoga fun to
    //  handleData();

    //specific prob pe update hoga
      useEffect(()=>{
       handleData();
    },[data]);

    //2
     useEffect(()=>{
       handleData();
    },[count,data]);

    return(
        <div>
            <h1>Counter value {count}</h1>
            <h1>Data value {data}</h1>
        </div>
    )
}
export default Counter;
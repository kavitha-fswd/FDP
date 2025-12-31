import { useEffect, useState } from "react";

const Effect = () =>{
    const [fev,statusFev] = useState(true);
    const [feverStatus,updateFeverStatus] = useState();
     const [a, changeA] = useState(0); 
    useEffect(() => {
    if (fev) {
        console.log("I am taking pills to cure fever");
      updateFeverStatus("Yes, I have fever 🤒");
    } else {
        console.log("I am fine");
      updateFeverStatus("No, I am fine 😊");
    }
  }, [fev]);
  const updateStatus = () => {
    statusFev(!fev);
  };
    return (<>
        <h1>Use Effect Example</h1>
        <h2>Do you have Fever?</h2>
        <h1>{feverStatus}</h1>
        <button onClick={updateStatus}>Update Status</button>
        <h1>After lunch i will change you culprit a={a} </h1>
              <button onClick={()=>changeA(a+1)}>
                Change Character</button>
    </>)
}
export default Effect;
import { useState } from "react";
function State(){
 var [a,changeA]= useState(10);
 return(
    <section>
              <h1>After lunch i will change you culprit a={a} </h1>
              <button onClick={()=>changeA(a+1)}>
                Change Character</button>
    </section>
 )
}
export default State;
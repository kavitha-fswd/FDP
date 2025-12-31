import { useEffect,useState } from "react";
import axios from "axios";
const EffectWithAPI = () =>{
    const [posts,setPosts]=useState([])
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/posts")//getrequest
        .then((result) => {
                setPosts(result.data); //store the data 
                console.log(result.data);
        })
        .catch((err)=>{
            console.log(err);
        })     
},[]);
    return(
        <div>
        <h1>we are going to work with API</h1>
        {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
      </div>
    )
}
export default EffectWithAPI;
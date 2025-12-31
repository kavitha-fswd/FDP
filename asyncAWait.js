 /*function asyncwaitExample(){
    var promise=new Promise((asyncwait)=>{
        setTimeout(()=>{
           asyncwait("this is an example");
        },1000);
    });
    console.log(await promise);
} 
    asyncwaitExample()

    var post=new Promise((creatingpost,deletingpost)=>{
        console.log("Post created");
        creatingpost();
    })
    post.then((response)=>{
        console.log("Hello");
    }).catch(()=>{
        console.log("wait");
        })
        */
       var post=async()=>
        {
        let create=true//local scope
        let post=new Promise((creatingpost,deletingpost)=>
            {
            if(create)
                {
                     creatingpost("post created");
                 }
            else
                 {
                    deletingpost("Post deleted");
                 }
            });
     var[posting,liking,sharing]=await Promise.all(post,like(),share())
        console.log(posting);
        console.log(liking);
        console.log(sharing);
    };
    post();

       let like = async()=>{
        let likevar=true//local scope
        return new Promise((likingPost,unlikingPost)=>{
            if(likevar)
            {
                likingPost("Post is liked ");
            }
            else{
                unlikingPost("post is unliked");
            }
        });
    }

        let share=async()=>{
        let shar=true//local scope
        return new Promise((sharingPost,unsharingPost)=>{
            if(shar)
            {
                sharingPost("Post is liked ");
            }
            else{
                unsharingPost("post is unliked");
            }
        });
    }
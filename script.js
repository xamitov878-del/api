let elList = document.querySelector(".list")
let commentList = document.querySelector(".comments__list")



fetch("https://jsonplaceholder.typicode.com/posts")
  .then(a => a.json())
  .then(data =>  
    
    data.forEach((user) => {
    let item = document.createElement("li")
     item.innerHTML = `
    <a href="./index.html">
    <strong> user-id: ${user.id}</strong>
    <p>Name: ${user.title}</p>
    <p>full: ${user.body}</p>
    <p>nimadr: ${user.userId}</p>
    </a>
           <strong> user-id: ${user.id}</strong>
           <p>Name: ${user.title}</p>
           <p>full: ${user.body}</p>
           <p>nimadr: ${user.userId}</p>
    ` 
    commentList.appendChild(item)


    })
    
    
    
    );

    
 fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
  .then(a => a.json())
  .then(data =>  
    
    data.forEach((user) => {
    let item = document.createElement("li")
    item.innerHTML = `
    <a href="./comment.html">
    <strong> user-id: ${user.id}</strong>
    <p>full: ${user.body}</p>
    </a>
      
    `  
    elList.appendChild(item)


    })
    
    
    
    );
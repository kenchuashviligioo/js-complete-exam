const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

fetch(API_URL, { method: "GET" })
  .then((Response) => {
    return Response.json();
  })
  .then((data) => {
    console.log(data);
  });

const newPost = {
  title: "My Test Post",
  body: "This is a test",
  userId: 1,
};

async function createNewPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(post),
  });

  if (response.ok) {
    console.log("status is ok");
  } else {
    console.log("status is bad");
  }

  const result = await response.json();
  console.log(result);
}

createNewPost(newPost);

async function getAllposts() {
  const response = await fetch(API_URL, { method: "GET" });

  const data = await response.json();

  return data;
}

async function renderPosts() {
  const posts = await getAllposts();

  const postsString = posts
    .map((post) => {
      return `  
    
        <div>
          <h2>${post.id}</h2>
          <h3>${post.title}</h3>
          <p>${post.body}</p>
          
        </div>
    
    `;
    })
    .join("");

  document.querySelector(".box").innerHTML = postsString;
}

renderPosts();

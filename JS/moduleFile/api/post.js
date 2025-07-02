import { showMessage } from "../alert.js"
import { postBtnModal } from "../modal.js"
import { baseUrl, onEditPostShowContentPost, token } from "./globalApis.js"

// Edit catch Errors 

// hints
export function handleBtnPost (postAuthorId) {

  let myId = JSON.parse(localStorage.getItem("user"))?.id
  if (postAuthorId === myId){
    document.querySelectorAll(".edit-post").forEach((e) => {
      e.classList.remove("close")
    })
    postBtnModal(".edit", "focus-modal-edit") // edit modal 
    postBtnModal(".delete", "focus-modal-delete") // delete modal

  }
}
// Get post request
export async function getPosts(){
  let url = `${baseUrl}/posts`
  try {
    let response = await axios.get(url)
    let posts = response.data.data
    // loob of post 
    for(let post of posts) {
      let posts = document.getElementById("posts")
      let content = `
        <div class="post" data-id="${post.id}">
          <div class="header-post">
            <img class="user-img" src="${post.author.profile_image}" alt="Not Found">
            <a href="profile.html?id=${post.author.id}" class="user-name">${post.author.username}</a>
            <div class="edit-post close">
              <button id="edit" class="edit">edit</button>
              <button id="delete" class="delete">delete</button>
            </div>
          </div>
          <div class="body-post">
            <a href="post.html?id=${post.id}" class="img-post">
              <img src="${post.image}" alt="Not Found">
              <p>${post.created_at}</p>
            </a>
            <div class="content-post">
              <h1 class="title-post">${post.title}</h1>
              <p class="disc-post">${post.body}</p>
            </div>
            <div class="comment-post">
              <div class="comment-post">
                <span class="icons"></span>
                <span>${post.comments_count} Comments</span>
                <span>${(post.tags)}</span>
              </div>
            </div>
          </div>
        </div>
      `
      // add post in html 
      if(posts) posts.innerHTML += content
      postBtnModal(".edit", "focus-modal-edit") // edit modal 
      postBtnModal(".delete", "focus-modal-delete") // delete modal
      handleBtnPost(post.author.id)
    }

  }catch(error) {
    let errors = error
    console.log(errors)
  }
}

// Show post request 
export async function showPostRequest() {
  // show post in post.html just
  if(window.location.pathname.endsWith("post.html")){

    // Extract ID show post 
    const param = new URLSearchParams(window.location.search)
    const postID = param.get("id")

    // Prepare link
    let url = `${baseUrl}/posts/${postID}`
    try {
      const response = await axios.get(url)
      // responsse post
      let post = response.data.data
      let postArea = document.getElementById("show-post")
      let content = `
          <div class="post" data-id="${post.id}">
            <div class="header-post" id="id${post.author.id}">
              <img class="user-img" src="${post.author.profile_image}" alt="Not Found">
              <a href="profile.html?id=${post.author.id}" class="user-name">${post.author.username}</a>
              <div class="edit-post close">
                <button id="edit" class="edit">edit</button>
                <button id="delete" class="delete">delete</button>
              </div>
            </div>
            <div class="body-post">
              <div class="img-post">
                <img src="${post.image}" alt="Not Found">
                <p>${post.created_at}</p>
              </div>
              <div class="content-post">
                <h1 class="title-post">${post.title}</h1>
                <p class="disc-post">${post.body}</p>
              </div>
              <div class="comment-post">
                <div class="comment-post">
                  <span class="icons"></span>
                  <span><span id="comment-counts">${post.comments_count}</span> Comments</span>
                  <span>${(post.tags)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="comment-area" id="comment-area">
            <!-- Comments people -->
            <div class="comment-item" id="comment-item">
              <p class="no-comments" id="no-comments">No Comments</p>
            </div>
            <!-- Add Your Comment -->
            <form class="add-comment" id="add-comment-form">
              <input type="text" id="input-comment" placeholder="Add Your Comment..." required>
              <button type="submit" id="send-comment">Send</button>
              
            </form>
          </div>
        `
      if(postArea) postArea.innerHTML = content
      // show button edit and delete And show modal
      handleBtnPost(post.author.id)
      onEditPostShowContentPost(post.title, post.body)

      // responsse comments
      let allComments = response.data.data.comments
      let commentItem = document.getElementById("comment-item")
      let noCommentText = document.getElementById("no-comments")
      // if comment found or no
      if (commentItem) {
        if (allComments.length > 0){
          for (let comment of allComments){
            let content = `
            <div class="comment-box">
              <div class="profile-comment">
                <img src="${comment.author.profile_image}" alt="">
                <h5 class="user">${comment.author.username}</h5>
              </div>
              <p class="content-comment">${comment.body}</p> 
            </div>
            `
            commentItem.innerHTML += content;
          }
        }else {
          noCommentText.classList.add("show")
        }
      }
    }catch(error) {
      console.log(`Error Show Post : ${error}`)
    }
  }
}

// Add comment request
export async function addCommentRequest() {
  if (window.location.pathname.endsWith("post.html")) {
    const params = new URLSearchParams(window.location.search)
    const postId = params.get("id")
    try {
      const url = `${baseUrl}/posts/${postId}/comments`;
      const commentInput = document.getElementById("input-comment");
      const param = {
        body: commentInput.value
      };
      const header = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      // prepare request 
      const response = await axios.post(url, param, header);
      const addedComment = response.data.data;
      // Create div Comment
      const commentBox = document.createElement("div");
      commentBox.classList.add("comment-box");
      commentBox.innerHTML = `
        <div class="profile-comment">
          <img src="${addedComment.author.profile_image}" alt="">
          <h5 class="user">${addedComment.author.username}</h5>
        </div>
        <p class="content-comment">${addedComment.body}</p>
      `;
      // delete no comment
      document.getElementById("no-comments").classList.remove("show")
      // Add Comment to comment item
      document.getElementById("comment-item").appendChild(commentBox)
      // input empty 
      commentInput.value = "";
      // comment count +1
      const countElement = document.getElementById("comment-counts");
      countElement.textContent = parseInt(countElement.textContent) + 1;
      //show message
      showMessage("comment added", 5000)
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  }
}

// Create post request
export async function createPostRequest() {
  // Prepare the link 
  let url = `${baseUrl}/posts`
  // Get token
  let token = localStorage.getItem("token")
  // storge input in variable 
  let title = document.getElementById("title-create").value
  let body = document.getElementById("content-create").value
  let imge = document.getElementById("img-create-post")
  let formData = new FormData()
  formData.append("title", title)
  formData.append("body", body)
  formData.append("image", imge.files[0]);
  
  try {
    const response = await axios.post(url, formData, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
    // biuld the Posts
    let newPost = document.createElement("div")
    let post = response.data.data
    newPost.classList.add("post")
    newPost.setAttribute("data-id", `${post.id}`)
    newPost.innerHTML = `
        <div class="header-post">
          <img class="user-img" src="${post.author.profile_image}" alt="Not Found">
          <a href="profile.html?id=${post.author.id}" class="user-name">${post.author.username}</a>
          <div class="edit-post close">
            <button id="edit" class="edit">edit</button>
            <button id="delete" class="delete">delete</button>
          </div>
        </div>
        <div class="body-post">
          <a href="post.html?id=${post.id}" class="img-post">
            <img src="${post.image}" alt="Not Found">
            <p>${post.created_at}</p>
          </a>
          <div class="content-post">
            <h1 class="title-post">${post.title}</h1>
            <p class="disc-post">${post.body}</p>
          </div>
          <div class="comment-post">
            <div class="comment-post">
              <span class="icons"></span>
              <span>${post.comments_count} Comments</span>
              <span>${(post.tags)}</span>
            </div>
          </div>
        </div>
      `
      let areaPosts = document.getElementById("posts")
      areaPosts.prepend(newPost)
      //show post button Edit and Delete 
      document.querySelector(".edit-post").classList.remove("close")
      postBtnModal(".edit", "focus-modal-edit") // edit modal 
      postBtnModal(".delete", "focus-modal-delete") // delete modal
    //show message 
    showMessage("Create Post Successful", 5000)
    return true
  } catch(error) {  
    console.log(error.response.data.message)
    return false
  }
}

// Update post request
export async function updatePost(id) {

  //prepare URL 
  let paramUrl = new URLSearchParams(window.location.search)
  let idPost = paramUrl.get("id") ?? id
  let url = `${baseUrl}/posts/${idPost}`

  // variable input form 
  let title = document.getElementById("title-edit")
  let body = document.getElementById("content-edit")

  // prepare formData
  let param = {
    "title": title.value,
    "body": body.value,
  }

  // prepare headers  
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
  try {
    let response = await axios.put(url, param, config)

    // Update post dinamic 
    const postDiv = document.querySelector(`.post[data-id="${id}"]`);
    if (postDiv) {
      postDiv.querySelector(".title-post").textContent = title.value;
      postDiv.querySelector(".disc-post").textContent = body.value;
    }
    // Show Message
    showMessage("Edit Post Successfuly", 5000)

  } catch (error) {
    console.log(error)
  }
}


// delete posts 

export async function deletePost(id) {
  let url = `${baseUrl}/posts/${id}`
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  try {
    let response = await axios.delete(url, config)
    const postDiv = document.querySelector(`.post[data-id="${id}"]`);

    if (postDiv) {
      postDiv.remove();
    }
    if (window.location.pathname.endsWith("profile.html")) {
      let postCounter = document.getElementById("post-count")
      let currentCount = parseInt( postCounter.textContent) || 0;
      postCounter.textContent = currentCount - 1
      
    }
    showMessage("deleted post successfuly", 5000)
    // update ui 
  } catch (error) {
    console.log(error)
  }
}

//Authorization
//Authorization

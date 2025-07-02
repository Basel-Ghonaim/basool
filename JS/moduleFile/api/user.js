import { postBtnModal } from "../modal.js"
import { baseUrl, token } from "./globalApis.js"
import { handleBtnPost } from "./post.js"

// My user request and show my posts
export async function users() {
  if(window.location.pathname.endsWith("profile.html")){
    // Extract ID from URL
    const param = new URLSearchParams(window.location.search)
    const urlId = param.get("id")
    // id login user 
    let idLogin = JSON.parse(localStorage.getItem('user'))?.id  // Optional Chaining 
    // if url ID found storge in variable else storge ID login
    const idUser = urlId ?? idLogin  //
    // if id user undefind or null  
    if(!idUser) {
      // hidden user data and post 
      // document.getElementById("header-profile").style.display = "none"
      document.getElementById("posts-profile").style.display = "none"
      document.getElementById("profile-on-logout").style.display = "flex"
      // Show   
      //document.getElementById("").style.display = "flex"

    }else {
      // prepare the link
      const url = `${baseUrl}/users/${idUser}`
  
      // User data Variable
      let profileImg = document.getElementById("profile-img")
      let name = document.getElementById("profile-name")
      let username = document.getElementById("profile-username")
      let email = document.getElementById("profile-email")
      let postCount = document.getElementById("post-count")
      let commentCount = document.getElementById("comment-count")
      let myPostTitle = document.getElementById("title-post")
      
      try {
        const response = await axios.get(`${url}`)
        const data = response.data.data
        // Get user data 
        profileImg.src = data.profile_image;
        name.textContent = data.name;
        username.textContent = data.username;
        email.textContent = data.email;
        postCount.textContent = data.posts_count;
        commentCount.textContent = data.comments_count;
        myPostTitle.textContent = `${data.name},s Posts`;
        // Get user post
        showPostUser()

      } catch (errors) {
        console.log(errors);
      }
    }
    
    // My posts request
    async function showPostUser(){
      try {
        const response = await axios(`${baseUrl}/users/${idUser}/posts`)
        let data = response.data.data
        for(let post of data){
          let posts = document.getElementById("profile-post")
          let content = `
            <div class="post" data-id="${post.id}">
              <div class="header-post">
                <img class="user-img" src="${post.author.profile_image}" alt="Not Found">
                <a href="profile.html?id=${post.author.id}" class="user-name">${post.author.username}</a>
                <div class="edit-post close">
                  <button id="edit" class="edit" data-id="${post.id}">edit</button>
                  <button id="delete" class="delete" data-id="${post.id}">delete</button>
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
          if(posts) posts.innerHTML += content
          let currentId = null

          // handle button edit and delete And show modal
          handleBtnPost(post.author.id)

        }


      }catch(error) {
        // edit
      }
    }
  }
}

// Edit profile 

export async function editProfileRequest() {
  const url = `${baseUrl}/url`
  let param = {
    "username": username,
    "name": name,
    "email": email,
    "profile_img": img
  }
  let config = {
    header: {
      Authorization: `Bearer ${token}`
    }
  }
  try {
    const response = await axios.put(url, param, config)
  } catch (error) {
    console.log(error)
  }

}


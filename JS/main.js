
import { showModal, closeModal } from "./moduleFile/modal.js"
import { handleLogin } from "./moduleFile/auth/login.js"  
import { handleLogout } from "./moduleFile/auth/logout.js";
import { updateUiOnLogin, updateUiOnLogout } from "./moduleFile/event.js";
import { handleRegister } from "./moduleFile/auth/register.js";
import { createPost } from "./moduleFile/createPost.js";
import { handleShowPost } from "./moduleFile/showPost.js";
import { getPosts } from "./moduleFile/api/post.js";
import { users } from "./moduleFile/api/user.js";
import { handleDeletePost, handleUpdatePost } from "./post-action.js";


// Show And Close Modal
showModal("login" ,"focus-modal-login");closeModal("exit-login","focus-modal-login");closeModal("close-login","focus-modal-login");
showModal("register" ,"focus-modal-register");closeModal("exit-register","focus-modal-register");closeModal("close-register","focus-modal-register"); 
showModal("create" ,"focus-modal-create");closeModal("exit-create","focus-modal-create");closeModal("close-create","focus-modal-create"); 

// handle login 
handleLogin()

// handle register 
handleRegister()

// handle click on logout button => update ui data to logout mode
handleLogout()

// on load save login if find the token
window.onload = () => {
  let token = localStorage.getItem("token")
  if (token == null) {
    updateUiOnLogout()
  }else {
    updateUiOnLogin("focus-modal-login")
  }
}

// Get post request
getPosts()

// close edit modal 
closeModal("exit-edit","focus-modal-edit");closeModal("close-edit","focus-modal-edit"); 
closeModal("exit-delete","focus-modal-delete");closeModal("close-delete","focus-modal-delete"); 

// Post Create Post Request 
createPost()

// Show the post and show comment , add comment  
handleShowPost()

// handle user and my profile 
await users()

// handle update post 
handleUpdatePost()

// handle delete post 
handleDeletePost()



// move to utils.js and get the function when needed it 
// after the submit embty the input 
function emptyFormModal () {
  document.addEventListener("click", e => {
    if (e.target.classList.contains("login-btn")){
      if(e.target.closest("#focus-edit-modal")) {
        let input = e.target.closest(".login-modal")
        input.querySelectorAll("input, textarea").forEach(element => {
          console.log(element.value = "")
        });
      }
    }
  })
}
emptyFormModal()



// Remember [create function => Window On Click (Close Modal)] on modal.js 
// remember [create loading before get the request]













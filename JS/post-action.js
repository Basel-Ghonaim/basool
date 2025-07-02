import { deletePost, updatePost } from "./moduleFile/api/post.js"
import { onsubmitCloseModal } from "./moduleFile/modal.js"

export function handleDeletePost () {
  let currentID = null
  // Get current ID 
  document.addEventListener("click", e => {
    if(e.target.classList.contains("delete")){
      let postDiv = e.target.closest(".post")
      if (postDiv) {
        currentID = postDiv?.dataset.id
      }
    }
  })
  // delete the post when clicked on delete button 
  let deletebtn = document.getElementById("delete-btn")
  deletebtn.addEventListener("click", () => {
    onsubmitCloseModal()
    deletePost(currentID) 
  })
}

export function handleUpdatePost () {
  let currentId = null
  // update post 
  document.addEventListener("click", e => {
    if (e.target.classList.contains("edit")) {
      let postDiv = e.target.closest(".post")
      if (postDiv) {
        currentId = postDiv.dataset.id
        // complete the content post on input 
        document.getElementById("title-edit").value = postDiv.querySelector(".title-post").textContent
        document.getElementById("content-edit").value = postDiv.querySelector(".disc-post").textContent
      }
    }
  })

  // on click delete post 
  let editbtn = document.getElementById("edit-btn")
  editbtn.addEventListener("click", () => {
    // On submit close modal 
    onsubmitCloseModal()
    // post edit request 
    updatePost(currentId)
  })
}
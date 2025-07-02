import { createPostRequest } from "./api/post.js";
import { onsubmitCloseModal } from "./modal.js";

export function createPost() {
  let createButton = document.getElementById("create-btn");
  if (createButton) {
    createButton.addEventListener("click", () => {
      // Close modal on submit 
      onsubmitCloseModal()
      // Create the post request 
      createPostRequest()

    })
  }
}




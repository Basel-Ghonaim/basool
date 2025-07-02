import { addCommentRequest, showPostRequest } from "./api/post.js";

export async function handleShowPost(){

  // Get Request
  await showPostRequest()

  // Storge Id And Convert To [post.html] Page
  let posts = document.querySelectorAll(".img-post")
  if (!window.location.pathname.endsWith("post.html")) posts.forEach(e => {
    e.addEventListener("click", () => {
      // Save Id In LocalStorge
      localStorage.setItem("postId", parseInt(e.id.replace(/\D/g, "")))
      // Convert to post page
      window.location.href = "post.html";
    })
  });
  if(window.location.pathname.endsWith("post.html")){
    let sendComment = document.getElementById("send-comment")
    
    sendComment.addEventListener("click", async(e) => {
      e.preventDefault();
      await addCommentRequest()
    })
  }
}

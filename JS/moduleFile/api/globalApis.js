// Global Variable
export const baseUrl = "https://tarmeezacademy.com/api/v1" // Base Url 
export let token = localStorage.getItem("token") // Token

export function onEditPostShowContentPost (title, body) 
{
  //Show title post on Edit post
    document.getElementById("title-edit").value = title
  //Show body post on Edit post
    document.getElementById("content-edit").value = body
}
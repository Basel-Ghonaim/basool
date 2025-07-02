import { showMessage } from "../alert.js"
import { loginRequest } from "../api/login.js"
import { updateUiOnLogin } from "../event.js"
import { onsubmitCloseModal } from "../modal.js"


// Handle Login [ Get Apis Request / Update UI / Show Messgge ]
export function handleLogin() {
  let loginBtn = document.querySelector(".login-btn")
  if (loginBtn){
    loginBtn.addEventListener("click", async() => {
      // close modal on submit 
      onsubmitCloseModal()
      // post login request 
      await loginRequest()
      // storge the token 
      let token = localStorage.getItem("token")
      // if token defind update ui and show message login successfuly
      if (token){
        updateUiOnLogin("focus-modal-login")
        showMessage(`Login successful, Hi ${JSON.parse(localStorage.getItem("user")).username}`)
      }
    })
  }
}
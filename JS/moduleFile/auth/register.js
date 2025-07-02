import { showMessage } from "../alert.js"
import { registerRequest } from "../api/login.js"
import { updateUiOnLogin } from "../event.js"
import { onsubmitCloseModal } from "../modal.js"

// Handle Register [ Get Apis Request / Update UI / Show Messgge ]
export function handleRegister() {
  let registerBtn = document.getElementById("regBtn")
  if (registerBtn) {
    registerBtn.addEventListener("click", async() => {
      // close modal on submit 
      onsubmitCloseModal()
      // post login request 
      await registerRequest()
      // storge the token 
      let token = localStorage.getItem("token")
      // if token defind update ui and show message login successfuly
      if (token){
        updateUiOnLogin("focus-modal-register")
        showMessage(`register successful, Hi ${JSON.parse().username}`)
      }
    })
  }
}

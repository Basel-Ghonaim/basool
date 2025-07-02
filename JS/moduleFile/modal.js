// Show Modal 
export function showModal(buttonID, modalID) {
  if (document.getElementById(buttonID)){
    document.getElementById(buttonID).addEventListener("click", () => {
      document.getElementById(modalID).classList.add("show-modal")
    })
  }
}
// Close Modal 
export function closeModal(buttonID, modalID) {
  if(document.getElementById(buttonID)){
    document.getElementById(buttonID).addEventListener("click", () => {
      document.getElementById(modalID).classList.remove("show-modal")
    })
  }
}

// show button post modal 
export function postBtnModal(classbtn, modalId) {
  let edit = document.querySelectorAll(classbtn)
  if(edit) edit.forEach((e) => {
    e.addEventListener("click", () => {
      if(document.getElementById(modalId)) document.getElementById(modalId).classList.add("show-modal")
    })
  })
}

// On submit close modal
export function onsubmitCloseModal() {
  document.querySelectorAll(".focus-modal").forEach((e) => {
    e.classList.remove("show-modal")
  })
}



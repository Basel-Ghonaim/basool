// modules
import { readFileAsBase64 } from "../utils.js"
import { baseUrl , token} from "./globalApis.js"

// [Request]

// Post login request
export async function loginRequest() {
  let userName = document.getElementById("email-login").value
  let password = document.getElementById("password-login").value
  let url = `${baseUrl}/login`
  let param = {
    "username" : userName,
    "password" : password
  }
  try {
    const response = await axios.post(url, param)
    let token = response.data.token
    localStorage.setItem("token", token)
    localStorage.setItem("user", JSON.stringify(response.data.user))
    
    return true;
  } catch(error) {
      console.log( error.response?.data || "Login failed");
      return false;
  }
}

// Post register request
export async function registerRequest() {
  let name = document.getElementById("name-register").value;
  let userName = document.getElementById("username-register").value;
  let email = document.getElementById("email-register").value;
  let password = document.getElementById("password-register").value;
  let choiceFile = document.getElementById("choose-image-register");

  let base64Image = null;

  if (choiceFile.files.length > 0) {
    base64Image = await readFileAsBase64(choiceFile.files[0]);
  }
  return await sendRegisterRequest();
  async function sendRegisterRequest() {
    let url = `${baseUrl}/register`;
    const formData = new FormData();
    formData.append("name", name);
    formData.append("username", userName);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("image", choiceFile.files[0]);
    try {
      const response = await axios.post(url, formData);
      let token = response.data.token;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      return true;
    } catch (error) {
      console.log(error.response?.data?.message || "Registration failed");
      return false;
    }
  }
}

// Edit profile

export async function updateProfileRequest() {
  const url = `${baseUrl}/updatePorfile`;
  const param = {
    "name": "33333",
    //username: "basel123",
    //image: "https://..."
  };

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  try {
    const response = await axios.put(url, param, config);
    console.log("رد السيرفر:", response.data);
  } catch (error) {

    }

}
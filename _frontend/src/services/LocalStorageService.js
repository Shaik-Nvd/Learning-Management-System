const storeToken = (value) => {
  if (value) {
    // console.log("Store Token")
    const { access, refresh } = value
    localStorage.setItem('access_token', access)
    localStorage.setItem('refresh_token', refresh)
  }
}

const getToken = () => {
  let access_token = localStorage.getItem('access_token')
  let refresh_token = localStorage.getItem('refresh_token')
  return { access_token, refresh_token }
}

const removeToken = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

const storeSessionKey = (value) => {
  if (value) {
    // console.log("Store Token")
    // const { session_key } = value
    localStorage.setItem('session_key', value)
  }
}

const getSessionKey = () => {
  let session_key = localStorage.getItem('session_key')
  return { session_key }
}

const removeSessionKey = () => {
  localStorage.removeItem('session_key')
}

export { storeToken, getToken, removeToken, storeSessionKey, getSessionKey, removeSessionKey }
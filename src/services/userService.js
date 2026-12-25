const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

export async function getUsers(signal) {
  const response = await fetch(USERS_URL, { signal })
  if (!response.ok) {
    throw new Error('Unable to load users. Please try again.')
  }
  return response.json()
}

export async function getUserById(id, signal) {
  const response = await fetch(`${USERS_URL}/${id}`, { signal })
  if (!response.ok) {
    throw new Error('Unable to load this user. Please try again.')
  }
  return response.json()
}
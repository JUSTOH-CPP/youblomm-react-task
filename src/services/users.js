const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export async function fetchUsers() {
  const response = await fetch(USERS_URL);

  if (!response.ok) {
    throw new Error('We could not load the member directory.');
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('The member directory returned an unexpected response.');
  }

  return data;
}

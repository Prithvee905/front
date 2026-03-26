const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Fetches all users from the API.
 * @returns {Promise<Array>} List of user objects.
 */
export const fetchUsers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) {
      throw new Error(`Cloud connection failed: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};

/**
 * Fetches a single user by ID.
 * @param {string|number} id User ID.
 * @returns {Promise<Object>} User details.
 */
export const fetchUserDetail = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/users/${id}`);
    if (!response.ok) {
      throw new Error("Could not find user profile.");
    }
    return await response.json();
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
};


const API_URL = "http://localhost:5000/api";

export const getEmployees = async () => {
  try {
    const response = await fetch(`${API_URL}/employees`);

    if (!response.ok) {
      throw new Error("Failed to fetch employees");
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error("Employee API Error:", error);
    throw error;
  }
};

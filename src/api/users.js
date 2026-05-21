import axiosInstance from "./auth-api/axiosConnect";

export const registerUser = async (data) => {
  try {
    const response = await axiosInstance.post("/auth/register", data);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Register API Error:", error);

    return {        
      success: false,
      message: error.response?.data?.message || "Registration failed",
    };
  }
};

export const loginUser = async (data) => {
  try {
    const response = await axiosInstance.post("/auth/login", data);

    return {
      success: true,
      data: response.data.user,
      message: response.data.message,
    };
  } catch (error) {
    console.error("Login API Error:", error.response?.data || error.message);

    return {
      success: false,
      message: error.response?.data?.message || "Something went wrong",
    };
  }
};

export const updateUser = async (id, data) => {
  try {
    const response = await axiosInstance.patch(`/users/${id}`, data);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Update User API Error:", error);

    return {
      success: false,
      message: "Profile update failed",
    };
  }
};

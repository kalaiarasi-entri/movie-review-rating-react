import axios from "axios";
const BASE_URL = "https://movie-review-rating-express.onrender.com";

const apiRequest = async ({ method, endPoint, payload, queryStrings }) => {
  try {
    const response = await axios({
      method,
      url: `${BASE_URL}${endPoint}`, // combine backend URL + endpoint
      data: payload,
      params: queryStrings,
      headers: {
        authorization: `Bearer ${localStorage.getItem("token") || ""}`,
      },
        withCredentials: true, // ✅ needed if credentials: true on backend

    });

    return response.data;
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || error.message || "Something went wrong"
    );
  }
};

export default apiRequest;

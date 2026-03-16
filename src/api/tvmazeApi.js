import axios from "axios";

const tvmazeApi = axios.create({
  baseURL: "http://localhost:8080/api/v1",
});

export async function getSchedule(page, size) {
  const response = await tvmazeApi.get("/schedule/paginated", {
    params: { page, size },
  });
  return response.data;
}

export async function getShowDetails(id) {
  const response = await tvmazeApi.get(`/shows/${id}`);
  return response.data;
}

import axios from "axios";
import config from "@/config";
import useSession from "@/stores/session";

const client = axios.create({ baseURL: config.api });

client.interceptors.request.use((request) => {
  const { token } = useSession.getState();
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

export default client;

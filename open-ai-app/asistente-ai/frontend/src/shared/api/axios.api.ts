import axios from "axios";

const assistantAIBackend = axios.create({
  baseURL: import.meta.env.VITE_GPT_API,
});

export { assistantAIBackend };

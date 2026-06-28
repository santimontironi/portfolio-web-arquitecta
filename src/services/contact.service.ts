import axios from "axios";
import type { ContactFormData } from "@/types";

export const sendContactForm = async (data: ContactFormData) => {
  const response = await axios.post("/api/contact", data);
  return response.data;
};

import axios from "axios";

export const API_BASE = "https://whatsapp-automation-y6mp.onrender.com";

export const api = axios.create({ baseURL: API_BASE });

export interface Lead {
  id?: number | string;
  Name?: string;
  Email?: string;
  Mobile?: string;
  WhatsApp?: string;
  Service?: string;
  "Preferred DateTime"?: string;
  Status?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  pdf_link: string;
}

export interface ChatbotSetting {
  key: string;
  value: string;
}

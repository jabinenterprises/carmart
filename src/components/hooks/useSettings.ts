import { useState, useEffect } from "react";
import { api } from "@/utils/api";

interface General {
  id: string;
  site_name: string;
  contact_email: string;
  phone: string;
  city: string;
  town: string;
  description: string;
  keywords: string;
  copy_rights: string;
  url_fb: string;
  url_insta: string;
  url_twitter: string;
  url_tiktok: string;
  updated_at: string;
}

export const useSettings = () => {
  const [settings, setSettings] = useState<General>();

  useEffect(() => {
    fetchGeneralSettings();
  }, []);

  const fetchGeneralSettings = async () => {
    try {
      const response = await api.get("/settings", {
        withCredentials: true,
      });

      console.log("settings response: ", response.data);
      setSettings(response.data);
    } catch (error) {
      console.error("Error fetching settings: ", error);
    }
  };

  return {
    settings,
  };
};

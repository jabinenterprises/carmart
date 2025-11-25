import { useState, useEffect } from "react";
import { api } from "@/utils/api";

interface CarMake {
  id: string;
  title: string;
}

interface Model {
  id: string;
  title: string;
  make_id: string;
}

export const useCar = () => {
  const [makes, setMakes] = useState<CarMake[]>([]);
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState({
    makes: false,
    models: false,
  });

  useEffect(() => {
    fetchMakes();
  }, []);

  const fetchMakes = async () => {
    setLoading((prev) => ({ ...prev, makes: true }));

    try {
      const response = await api.get("/makes", {
        withCredentials: true,
      });
      setMakes(response.data.val || []);
      console.log("makes: ", makes);
    } catch (error) {
      console.error("Error fetching car makes: ", error);
    } finally {
      setLoading((prev) => ({ ...prev, makes: false }));
    }
  };

  const fetchModel = async () => {
    setLoading((prev) => ({ ...prev, models: true }));

    try {
      const response = await api.get("/models", {
        withCredentials: true,
      });

      setModels(response.data.val || []);
    } catch (error) {
      console.error("Error fetching models: ", error);
    }
  };

  const fetchModelByMake = async (makeId: string) => {
    if (!makeId) {
      setModels([]);
      return;
    }

    setLoading((prev) => ({ ...prev, models: true }));

    try {
      const response = await api.get(`/makes/${makeId}/models`, {
        withCredentials: true,
      });

      setModels(response.data || []);
      console.log("models: ", models);
    } catch (error) {
      console.error("Error fetching models: ", error);
    }
  };

  return {
    makes,
    models,
    fetchModelByMake,
  };
};

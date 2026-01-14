import api from "@/lib/axios";

export type StoreDto = {
  id: string;
  name: string;
  short?: string;
  categories?: string[];
  slug?: string;
  address?: string;
};

export const getStores = async (): Promise<StoreDto[]> => {
  const { data } = await api.get("/shops"); 
  return data;
};


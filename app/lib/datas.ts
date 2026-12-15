import { isAxiosError } from "axios";
import axiosInstance from "@/app/utils/axiosInstance";
import { logError } from "@/app/utils/log-error";
import { OPEN_DATA_METADATA_URL } from "@/constants/index";
import {
  PartnerDataType,
  AdditiveDataType,
  RestaurantDataType,
  RestaurantSelectionDataType,
  OpenDataMetadataType,
} from "@/types/definitions";

export const fetchPartners = async (): Promise<PartnerDataType[]> => {
  try {
    const { data } = await axiosInstance.get("/partners");
    return data;
  } catch (error) {
    logError("Error fetching partners", error);
    return [];
  }
};

export const fetchAdditives = async (): Promise<AdditiveDataType[]> => {
  try {
    const { data } = await axiosInstance.get("/additives");
    return data;
  } catch (error) {
    logError("Error fetching additives", error);
    return [];
  }
};

// Null when the restaurant isn't validated or doesn't exist
export const fetchRestaurant = async (
  id: number,
): Promise<RestaurantDataType | null> => {
  try {
    const { data } = await axiosInstance.get(`/website/restaurants/${id}`);
    return data;
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 404)
      logError("Error fetching restaurant", error);
    return null;
  }
};

// Null when the selection isn't public or doesn't exist
export const fetchRestaurantSelection = async (
  id: number,
): Promise<RestaurantSelectionDataType | null> => {
  try {
    const { data } = await axiosInstance.get(
      `/website/restaurant-selections/${id}`,
    );
    return data;
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 404)
      logError("Error fetching restaurant selection", error);
    return null;
  }
};

// Null when the file can't be read: the page still offers the download.
// Rebuilt once a month: read again every hour.
export const fetchOpenDataMetadata =
  async (): Promise<OpenDataMetadataType | null> => {
    try {
      const response = await fetch(OPEN_DATA_METADATA_URL, {
        next: { revalidate: 3600 },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      logError("Error fetching open data metadata", error);
      return null;
    }
  };

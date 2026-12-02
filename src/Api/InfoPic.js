import { api } from "./Client";

// Uploads a picture for information (sent as a file, not JSON)
export const uploadInfoPic = (informationId, file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post(`/infopic/${informationId}`, formData);
};
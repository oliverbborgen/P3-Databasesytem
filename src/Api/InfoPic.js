import {api, request} from "./Client";

// Uploads a picture for information (sent as a file, not JSON)
export const uploadInfoPic = (informationId, file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post(`/infopic/${informationId}`, formData);
};

// Gets the picture for information and returns a URL you can use as <img src>
export const getInforPicByInforID = async (informationId) => {
    const res = await api.get(`/infopic/${informationId}`, { responseType: "blob" });
    return URL.createObjectURL(res.data);
};
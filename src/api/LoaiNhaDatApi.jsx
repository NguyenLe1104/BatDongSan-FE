import axios from "axios";

const API_URL = "http://localhost:5000/api/loaiNhaDat";

const loaiNhaDatApi = {
    getAll: async (params) => axios.get(API_URL, { params }),
    getById: async (id) => axios.get(`${API_URL}/${id}`),

};

export default loaiNhaDatApi;

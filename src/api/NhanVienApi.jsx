import axios from 'axios';
const API_URL = 'http://localhost:5000/api/nhanVien';
const nhanVienApi = {
    getAll: async () => axios.get(API_URL),
    getById: async (id) => axios.get(`${API_URL}/${id}`),

}
export default nhanVienApi;
import axios from 'axios';

const instance = axios.create({
    // Sử dụng đường dẫn tương đối để tận dụng Proxy trong package.json
    baseURL: '', 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
});

// Hàm hỗ trợ lấy giá trị cookie theo tên
const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
    return null;
};

// Interceptor để tự động gắn XSRF-TOKEN vào header (Dành cho Laravel Sanctum)
instance.interceptors.request.use((config) => {
    const token = getCookie('XSRF-TOKEN');
    if (token) {
        config.headers['X-XSRF-TOKEN'] = token;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default instance;

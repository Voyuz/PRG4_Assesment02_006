import axios from "axios";

const REST_API_BASE_URL = "https://asm.roniprsty.com/spp/";

export const listTransaksiSpp = () => axios.get(REST_API_BASE_URL + "read.php");

export const addTransaksiSpp = (newData) => {
    // PHP biasanya menggunakan POST untuk create
    return axios.post(REST_API_BASE_URL + "create.php", newData);
};

export const getTransaksiSppById = (id) => {
    // Pastikan response data sesuai format
    return axios.get(`${REST_API_BASE_URL}detail.php?id=${id}`);
};

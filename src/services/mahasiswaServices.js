import axios from "axios";

const REST_API_BASE_URL = "https://asm.roniprsty.com/mahasiswa/";

export const listMahasiswa = () => axios.get(REST_API_BASE_URL + "read.php");

export const addMahasiswa = (newMahasiswa) => {
    return axios.post(REST_API_BASE_URL + "create.php", newMahasiswa);
};

export const deleteMahasiswa = (id) => {
    return axios.delete(`${REST_API_BASE_URL}delete.php?id=${id}`);
};

export const getMahasiswaById = (id) => {
    return axios.delete(`${REST_API_BASE_URL}detail.php?id=${id}`);
};

export const updateMahasiswa = (newMahasiswa) => {
    return axios.put(REST_API_BASE_URL + "update.php", newMahasiswa);
};
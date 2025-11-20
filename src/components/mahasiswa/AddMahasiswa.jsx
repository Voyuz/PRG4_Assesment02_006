import React, { useEffect, useState } from "react";
import {
    addMahasiswa,
} from "../../services/mahasiswaServices.js";
import { Link, useParams } from "react-router-dom";

function AddMahasiswa() {
    const [nim, setNim] = useState("");
    const [nama, setNama] = useState("");
    const [prodi, setProdi] = useState("");
    const [beasiswa, setBeasiswa] = useState("");
    const [status, setStatus] = useState("");
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { id } = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage(null);
        setIsLoading(true);

    try {
        const newMahasiswa = {
            mhs_nim: nim,
            mhs_nama: nama,
            mhs_prodi: prodi,
            mhs_beasiswa: beasiswa,
            mhs_status: "1", //Default
        };

    const response = await addMahasiswa(newMahasiswa);
    const msg = response.data?.message?.toLowerCase() || "";

    // if (!msg.includes("berhasil")) {
    //     setError("Gagal menyimpan data: " + response.data.message);
    //     return;
    // }

    setSuccessMessage("Mahasiswa berhasil ditambahkan!");
    setNim("");
    setNama("");
    setProdi("");
    setBeasiswa("");

    } catch (error) {
        console.error("Error adding mahasiswa:", error);
        setError("Gagal menyimpan data. Silahkan coba lagi.");
    } finally {
        setIsLoading(false);
    }
};


    return (
        <div className="container mt-4">
            <h2>Tambah Mahasiswa</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && (
                <div className="alert alert-success">{successMessage}</div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="nim" className="form-label">
                        NIM
                    </label>
                    <input
                        type="text"
                        placeholder="Contoh: 0320240006"
                        className="form-control"
                        id="nim"
                        value={nim}
                        onChange={(e) => setNim(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="nama" className="form-label">
                        Nama
                    </label>
                    <input
                        type="text"
                        placeholder="Contoh: Alvaro"
                        className="form-control"
                        id="nama"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="prodi" className="form-label">Prodi</label>
                    <select
                        id="prodi"
                        className="form-select"
                        value={prodi}
                        onChange={(e) => setProdi(e.target.value)}
                        required
                    >
                        <option value="MI">MI</option>
                        <option value="MK">MK</option>
                        <option value="TPM">TPM</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="beasiswa" className="form-label">
                        Beasiswa
                    </label>
                        <br></br>
                        <input type="radio" name="beasiswa" value="1" required/> Beasiswa Full 
                        <br></br>
                        <input type="radio" name="beasiswa" value="2" required/> Beasiswa Parsial
                        <br></br>
                        <input type="radio" name="beasiswa" value="3" required/> Non-Beasiswa 
                </div>

                {/* <div className="mb-3">
                    <label htmlFor="status" className="form-label">Status</label>
                    <select
                        id="status"
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        required
                    >
                        <option value="1">1</option>
                        <option value="2">2</option>
                    </select>
                </div> */}
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                        {isLoading ? <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> : "Simpan"}
                    </button>
                    <Link to="/master-mahasiswa" className="btn btn-secondary">
                        Kembali
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default AddMahasiswa;




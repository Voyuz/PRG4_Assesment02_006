import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addTransaksiSpp } from "../../services/transaksiSppServices";
import { listMahasiswa } from "../../services/mahasiswaServices";

function AddTransaksiSpp() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);
    const [mahasiswaList, setMahasiswaList] = useState([]);
    const [selectedNimMahasiswa, setSelectedNimMahasiswa] = useState("");

    const jumlah = 0;

    const [formData, setFormData] = useState({
        mhs_nim: "",
        mhs_semester: "",
        spp_jumlah: jumlah,
    });

    const fetchNimAktif = async () => {
        try {
            const response = await listMahasiswa();
            console.log("Response API:", response.data); // debug

            // Jika API mengembalikan { status: ..., data: [...] }
            const data = response.data.data || response.data; 
            const nimAktif = data.filter((nim) => nim.mhs_status.toLowerCase() === "1");
            setMahasiswaList(nimAktif);
        } catch (error) {
            console.error("Error fetching NIM:", error);
            setError("Gagal mengambil daftar NIM.");
        }
    };


    useEffect(() => {
        fetchNimAktif();
    }, []);

    useEffect(() => {
        if (selectedNimMahasiswa) {
            const selectedNIM = mahasiswaList.find((nim) => nim.mhs_nim === selectedNimMahasiswa);
            if (selectedNIM) {
                setFormData((prev) => ({
                    ...prev,
                    mhs_nim: selectedNimMahasiswa,
                    mhs_nama: selectedNIM.mhs_nama,
                }));
            }
        } else {
            setFormData((prev) => ({ ...prev, mhs_nama: "" }));
        }
    }, [selectedNimMahasiswa, mahasiswaList]);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage(null);
        setIsLoading(true);

        const requiredFields = ["mhs_nim", "mhs_semester", "spp_jumlah"];

        try {
            await addTransaksiSpp(formData);
            setSuccessMessage("Transaksi SPP berhasil ditambahkan!");

            setFormData({
               mhs_nim: "",
               mhs_semester: "",
               spp_jumlah: "",
            });
            setSelectedNimMahasiswa("");

            setTimeout(() => {
                navigate("/transaksi-spp");
            }, 1500);

            const response = await addTransaksiSpp(formData);
            const msg = response.data?.message?.toLowerCase() || "";
            
            // if (!msg.includes("berhasil")) {
            //    setError("Gagal menyimpan data: " + response.data.message);
            //    return;
            // }
        } catch (err) {
            console.error("Error adding transaksi spp:", err);
            setError("Gagal menambahkan transaksi spp. Detail: " + (err.response?.data?.message || err.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h2>Transaksi SPP</h2>
            <hr />
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">NIM</label>
                    <select className="form-select" value={selectedNimMahasiswa} onChange={(e) => setSelectedNimMahasiswa(e.target.value)} required>
                        <option value="">NIM</option>
                        {mahasiswaList.map((mahasiswa) => (
                            <option key={mahasiswa.mhs_nim} value={mahasiswa.mhs_nim}>
                                {mahasiswa.mhs_nim}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="mhs_semester" className="form-label">SPP Semester</label>
                    <select
                        id="mhs_semester"
                        className="form-select"
                        value={formData.mhs_semester}
                        onChange={handleInputChange}
                        required
                    >
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                    </select>
                </div>

               <div className="mb-3">
                    <label htmlFor="spp_jumlah" className="form-label">
                        Jumlah
                    </label>
                    <input type="text" placeholder="Contoh: 10000000" className="form-control" id="spp_jumlah" value={formData.spp_jumlah} onChange={handleInputChange} required />
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                        {isLoading ? <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> : "Tambah Transaksi"}
                    </button>
                    <Link to="/transaksi-spp" className="btn btn-secondary">
                        Kembali
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default AddTransaksiSpp;
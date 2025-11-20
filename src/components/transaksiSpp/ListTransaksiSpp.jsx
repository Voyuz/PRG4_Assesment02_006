import React, { useEffect, useState } from "react";
import { listTransaksiSpp } from "../../services/transaksiSppServices";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function ListTransaksiSpp() {
    const [transaksiSppData, setTransaksiSppData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTransaksiSpp = async () => {
        try {
            const response = await listTransaksiSpp();
            setTransaksiSppData(response.data);
        } catch (error) {
            console.error("Error fetching transaksi spp data: ", error);
            setError("Gagal mengambil data transaksi spp.");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchTransaksiSpp();
    }, []);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Data Transaksi SPP</h2>
            <Link to="/add-transaksi-spp" className="btn btn-primary mb-3">
                Tambah Transaksi SPP
            </Link>
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th className="text-left">No</th>
                        <th className="text-left">NIM</th>
                        <th className="text-left">Nama</th>
                        <th className="text-left">Prodi</th>
                        <th className="text-left">Semester</th>
                        <th className="text-center">Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    {transaksiSppData.length > 0 ? (
                        transaksiSppData.map((item) => (
                            <tr key={item.spp_id}>
                                <td className="text-end">{item.spp_id}</td>
                                <td className="text-left">{item.mhs_nim}</td>
                                <td className="text-left">{item.mhs_nama}</td>
                                <td className="text-left">{item.mhs_prodi}</td>
                                <td className="text-left">{item.spp_semester}</td>
                                <td className="text-left">{item.spp_jumlah}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">
                                Tidak ada transaksi spp yang ditemukan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListTransaksiSpp;


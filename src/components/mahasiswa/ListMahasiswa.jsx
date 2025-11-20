import React, { useEffect, useState } from "react";
import { listMahasiswa } from "../../services/mahasiswaServices";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function ListMahasiswa() {
    const [mahasiswaData, setMahasiswaData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMahasiswa = async () => {
        try {
            const response = await listMahasiswa();
            setMahasiswaData(response.data);
        } catch (error) {
            console.error("Error fetching mahasiswa data: ", error);
            setError("Gagal mengambil data mahasiswa.");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchMahasiswa();
    }, []);

    // const handleDelete = async (idJenisParkir) => {
    //     Swal.fire({
    //         title: "Anda yakin ingin menghapus data ini ?",
    //         text: "Kamu tidak bisa mengulang kembali!",
    //         icon: "warning",
    //         showCancelButton: true,
    //         confirmButtonColor: "#3085d6",
    //         cancelButtonColor: "#d33",
    //         confirmButtonText: "Ya, Hapus!",
    //     }).then(async (result) => {
    //         if (result.isConfirmed) {
    //             try {
    //                 await deleteJenisParkir(idJenisParkir);
    //                 Swal.fire({
    //                     title: "Terhapus!",
    //                     text: "Data telah berhasil dihapus.",
    //                     icon: "success",
    //                     timer: 1500,
    //                     showConfirmButton: false,
    //                 });

    //                 fetchJenisParkir();
    //             } catch (error) {
    //                 console.error("Gagal menghapus jenis parkir:", error);
    //                 Swal.fire({
    //                     title: "Gagal!",
    //                     text: "Terjadi kesalahan saat menghapus jenis parkir.",
    //                     icon: "error",
    //                 });
    //             }
    //         }
    //     });
    // };

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Master Mahasiswa</h2>
            <Link to="/add-mahasiswa" className="btn btn-primary mb-3">
                Tambah Mahasiswa
            </Link>
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th className="text-left">NIM</th>
                        <th className="text-left">Nama</th>
                        <th className="text-left">Prodi</th>
                        <th className="text-left">Beasiswa</th>
                        <th className="text-left">Status</th>
                        <th className="text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {mahasiswaData.length > 0 ? (
                        mahasiswaData.map((item) => (
                            <tr key={item.mhs_nim}>
                                <td className="text-end">{item.mhs_nim}</td>
                                <td className="text-left">{item.mhs_nama}</td>
                                <td className="text-end">{item.mhs_prodi}</td>
                                <td className="text-end">{item.mhs_beasiswa}</td>
                                <td className="text-left">{item.mhs_status}</td>
                            </tr>

                            // <tr>
                            //     {item.mhs_status === 'succes' ? (
                            //         // <td className="text-end">{item.mhs_nim}</td>
                            //         // <td className="text-left">{item.mhs_nama}</td>
                            //         // <td className="text-end">{item.mhs_prodi}</td>
                            //         // <td className="text-end">{item.mhs_beasiswa}</td>
                            //         // <td className="text-left">{item.mhs_status}</td>
                            //         <td className="text-left">
                            //             <button
                            //                 type="button"
                            //                 className="btn btn-danger btn-sm"
                            //                 onClick={() => handleDelete(item.mhs_nim)}
                            //             >
                            //                 Hapus
                            //             </button>
                            //         </td>
                            //     ) : (
                            //         <tr>
                            //             <td colSpan="7" className="text-center">
                            //                 Tidak ada status mahasiswa yang aktif.
                            //             </td>
                            //         </tr>
                            //     )}
                            // </tr>

                            // <tr key={item.mhs_nim}>
                            //     <td className="text-end">{item.mhs_nim}</td>
                            //     <td className="text-left">{item.mhs_nama}</td>
                            //     <td className="text-end">{item.mhs_prodi}</td>
                            //     <td className="text-end">{item.mhs_beasiswa}</td>
                            //     <td className="text-left">{item.mhs_status}</td>
                            //     <td className="text-left">
                            //         <button
                            //             type="button"
                            //             className="btn btn-danger btn-sm"
                            //             onClick={() => handleDelete(item.mhs_nim)}
                            //         >
                            //             Hapus
                            //         </button>
                            //     </td>
                            // </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">
                                Tidak ada data mahasiswa yang ditemukan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListMahasiswa;


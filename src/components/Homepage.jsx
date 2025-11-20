import React from "react";
import { Link } from "react-router-dom";

function Homepage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Menu Home</h1>

      <div style={styles.menuContainer}>
        <Link to="/master-mahasiswa" style={styles.card}>
          <h2>Mahasiswa</h2>
          <p>Masuk ke halaman data mahasiswa.</p>
        </Link>

        <Link to="/transaksi-spp" style={styles.card}>
          <h2>Transaksi SPP</h2>
          <p>Masuk ke halaman data transaksi SPP.</p>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  title: {
    fontSize: "32px",
    marginBottom: "30px",
    fontWeight: "bold",
  },
  menuContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
  },
  card: {
    padding: "20px",
    borderRadius: "12px",
    width: "250px",
    textDecoration: "none",
    color: "black",
    background: "#f1f1f1",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },
};

export default Homepage;

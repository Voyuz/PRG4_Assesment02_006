import React from "react";

function HeaderComponent() {
    return (
        <nav className="navbar navbar-expand-lg nvabar-light bg-light">
            <div className="container">
                <a href="/" className="navbar-brand">
                    Mahasiswa 006
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collpase navbar-collapse" id="narbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a href="/homepage" className="nav-link">
                                Home
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/master-mahasiswa" className="nav-link">
                                Mahasiswa
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/transaksi-spp" className="nav-link">
                                Transaksi SPP
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default HeaderComponent;

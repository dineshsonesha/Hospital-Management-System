import React, { Component } from 'react'

export default class NavbarComponent extends Component {
    render() {
        return (
            <div className="sticky-top">
                <nav className="navbar navbar-expand-sm navbar-dark bg-dark p-3 pl-5">
                    <a className="navbar-brand " style={{ fontSize: '18px' }} href="/">Hospital Management System</a>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-center pr-5" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <a className="nav-link " style={{ fontSize: '16px' }}  href="/patients">Patients</a>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle gap-3" style={{ fontSize: '16px' }} href="/" id="navbarDropdownMenuLink" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                Manage Patients
                                </a>
                                <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                    <a className="dropdown-item "  href="/patients">Patients</a>
                                    <a className="dropdown-item"  href="/add-patient">Add Patient</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        )
    }
}

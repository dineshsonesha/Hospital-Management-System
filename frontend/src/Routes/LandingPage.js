import React from "react";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";

export default function LandingPage() {
  return (
    <div className="vh-100 d-flex flex-column justify-content-center align-items-center ">
      <div className="card shadow-lg p-4 text-center" style={{ maxWidth: "400px" }}>
        {/* Centered Image */}
        <img
          src="https://www.phuketinternationalhospital.com/en/wp-content/themes/pih/images/logo-nonetext.png"
          alt="Hospital Logo"
          className="img-fluid mx-auto d-block mb-3"
          style={{ width: "120px" }}
        />

        <h1 className="h4 text-dark mb-3">Welcome to Hospitex</h1>
        <p className="text-secondary mb-4">
          Manage patients, staff, and hospital operations efficiently — securely powered by Clerk authentication.
        </p>

        {/* Signed Out Buttons */}
        <SignedOut>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <SignInButton mode="modal">
              <button className="btn btn-dark btn-block mb-2 mb-sm-0">
                Sign In
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="btn btn-outline-dark btn-block">
                Sign Up
              </button>
            </SignUpButton>
          </div>
        </SignedOut>

        {/* Signed In View */}
        <SignedIn>
          <div className="d-flex flex-column align-items-center gap-2">
            <p className="text-success fw-bold mb-2">You are signed in!</p>
            <UserButton afterSignOutUrl="/" />
            <a
              href="/patients"
              className="btn btn-dark btn-block mt-3"
              style={{ width: "100%" }}
            >
              Go to Dashboard
            </a>
          </div>
        </SignedIn>
      </div>

      <footer className="mt-4 text-muted text-center">
        © 2025 MediCore Hospital Management System
      </footer>
    </div>
  );
}

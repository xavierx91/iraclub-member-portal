"use client";

import { useState } from "react";

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {visible && <path d="M3 3l18 18" />}
    </svg>
  );
}

export default function PasswordFields() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const mismatch =
    confirmation.length > 0 && password !== confirmation;

  return (
    <>
      <div className="field">
        <label htmlFor="signup-password">Password</label>
        <div className="signup-password-wrap">
          <input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            minLength={8}
            required
            autoComplete="new-password"
            value={password}
            onChange={(event) => {
              const value = event.target.value;
              setPassword(value);

              const confirmInput =
                event.currentTarget.form?.elements.namedItem(
                  "confirmPassword"
                ) as HTMLInputElement | null;

              confirmInput?.setCustomValidity(
                confirmation && value !== confirmation
                  ? "Passwords do not match."
                  : ""
              );
            }}
          />
          <button
            type="button"
            className="signup-password-toggle"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(!showPassword)}
          >
            <EyeIcon visible={showPassword} />
          </button>
        </div>
        <p className="signup-password-hint">
          At least 8 characters.
        </p>
      </div>

      <div className="field">
        <label htmlFor="signup-confirm-password">
          Confirm password
        </label>
        <div className="signup-password-wrap">
          <input
            id="signup-confirm-password"
            name="confirmPassword"
            type={showConfirmation ? "text" : "password"}
            minLength={8}
            required
            autoComplete="new-password"
            value={confirmation}
            aria-invalid={mismatch}
            aria-describedby="signup-password-match"
            onChange={(event) => {
              const value = event.target.value;
              setConfirmation(value);
              event.currentTarget.setCustomValidity(
                value && value !== password
                  ? "Passwords do not match."
                  : ""
              );
            }}
          />
          <button
            type="button"
            className="signup-password-toggle"
            aria-label={
              showConfirmation
                ? "Hide confirmed password"
                : "Show confirmed password"
            }
            onClick={() => setShowConfirmation(!showConfirmation)}
          >
            <EyeIcon visible={showConfirmation} />
          </button>
        </div>

        <div id="signup-password-match" aria-live="polite">
          {confirmation.length > 0 && (
            <p
              className={
                mismatch
                  ? "signup-password-mismatch"
                  : "signup-password-match"
              }
            >
              {mismatch
                ? "Passwords do not match."
                : "Passwords match."}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
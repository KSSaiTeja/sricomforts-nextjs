import React from "react";

/** Full lockup for Payload login (light theme only). */
export function AdminLogo() {
  return (
    <div className="sc-admin-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="sc-admin-logo__img"
        src="/logo/full-logo-color.png"
        alt="Sri Comforts"
        width={280}
        height={47}
      />
      <p className="sc-admin-logo__tagline">Website content admin</p>
    </div>
  );
}

export default AdminLogo;

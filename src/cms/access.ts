import type { Access } from "payload";

/** Authenticated admin users only (Payload `req.user`). */
export const isAuthenticated: Access = ({ req }) => Boolean(req.user);

/** Public read for published website content. */
export const anyone: Access = () => true;

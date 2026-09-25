export type SocialNetwork = "facebook" | "twitter" | "instagram" | "linkedin";

type SocialIconProps = {
  network: SocialNetwork;
};

export function SocialIcon({ network }: SocialIconProps) {
  switch (network) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M14.5 8.25V6.6c0-.62.13-.86.98-.86H17V3h-2.66C11.5 3 10.5 4.7 10.5 6.86v1.39H8.25V11h2.25v10h3V11h2.45l.4-2.75H14.5Z"
          />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M17.55 3H20.4l-6.22 7.11L21.5 21h-5.73l-4.48-5.86L5.3 21H2.43l6.66-7.61L2.25 3h5.86l4.05 5.37L17.55 3Zm-1 16.12h1.58L7.5 4.79H5.8l10.75 14.33Z"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 7.35A4.65 4.65 0 1 0 16.65 12 4.66 4.66 0 0 0 12 7.35Zm0 7.67A3.02 3.02 0 1 1 15.02 12 3.02 3.02 0 0 1 12 15.02Zm6.09-7.86a1.08 1.08 0 1 1-1.08-1.08 1.08 1.08 0 0 1 1.08 1.08ZM21.5 7.08a6.2 6.2 0 0 0-1.69-4.39A6.2 6.2 0 0 0 15.42 1H8.58a6.2 6.2 0 0 0-4.39 1.69A6.2 6.2 0 0 0 2.5 7.08v6.84a6.2 6.2 0 0 0 1.69 4.39A6.2 6.2 0 0 0 8.58 23h6.84a6.2 6.2 0 0 0 4.39-1.69 6.2 6.2 0 0 0 1.69-4.39ZM19.87 14a4.57 4.57 0 0 1-4.57 4.57H8.7A4.57 4.57 0 0 1 4.13 14V8.7A4.57 4.57 0 0 1 8.7 4.13h6.6A4.57 4.57 0 0 1 19.87 8.7Z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.54 21H3.56V9.25h2.98V21ZM5.04 7.73A1.73 1.73 0 1 1 6.77 6a1.73 1.73 0 0 1-1.73 1.73ZM21 21h-2.97v-5.71c0-1.36-.02-3.11-1.9-3.11-1.9 0-2.19 1.48-2.19 3.01V21H11V9.25h2.85v1.6h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.56V21Z"
          />
        </svg>
      );
  }
}

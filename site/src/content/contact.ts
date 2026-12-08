// The small "copy the address" control beside the email button in the contact chapter.
import { links } from "./links";

/** The address on its own, for showing and for the clipboard. */
export const emailAddress = links.email.replace("mailto:", "");

export const copyEmail = {
  idle: "Copy address",
  copied: "Copied",
  failed: "Not copied",
  /** Read out by a screen reader when the state changes. */
  copiedSaid: "Email address copied.",
  failedSaid: "The address could not be copied. It is",
} as const;

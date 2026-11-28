import config from "@payload-config";
import { getPayload } from "payload";

/** Shared Payload instance for server components and scripts. */
export async function getPayloadClient() {
  return getPayload({ config });
}

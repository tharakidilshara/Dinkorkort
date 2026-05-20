export type LicenceId = "b" | "taxi";

export const licenceIds: LicenceId[] = ["b", "taxi"];

export function getLicencePath(id: LicenceId): `/${LicenceId}` {
  return `/${id}`;
}

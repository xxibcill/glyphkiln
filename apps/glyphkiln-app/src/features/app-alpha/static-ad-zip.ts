import { z } from "zod";

const HandoffFilesSchema = z.object({
  files: z
    .array(
      z.object({
        path: z.string().min(1).max(512),
        base64: z.string().regex(/^[A-Za-z0-9+/]*={0,2}$/u),
        approvalStatus: z.enum(["approved", "unapproved"]),
      }),
    )
    .min(1)
    .max(4096),
});

/** A stored ZIP preserves the parser-verified artifact bytes without re-encoding. */
export function zipCampaignHandoff(...verifiedArchives: Uint8Array[]): Uint8Array {
  const files = verifiedArchives.flatMap((bytes, index) =>
    parseHandoffFiles(bytes).files.map((file) => ({
      ...file,
      prefix: verifiedArchives.length > 1 ? `direction-${(index + 1).toString()}/` : "",
    })),
  );
  if (files.length === 0 || files.length > 4096)
    throw new Error("The approved handoff has an invalid number of files.");
  if (files.some((file) => file.approvalStatus !== "approved"))
    throw new Error("Only approved artifacts can be packaged.");
  const local: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const file of files) {
    if (
      !/^[a-zA-Z0-9._/-]+$/.test(file.path) ||
      file.path.startsWith("/") ||
      file.path.split("/").some((part) => part === ".." || part === "")
    )
      throw new Error("Invalid archive path.");
    const name = new TextEncoder().encode(`${file.prefix}${file.path}`);
    const data = Uint8Array.from(atob(file.base64), (value) => value.charCodeAt(0));
    const crc = crc32(data);
    const header = new Uint8Array(30 + name.length);
    const view = new DataView(header.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0x800, true);
    view.setUint16(12, 33, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, data.length, true);
    view.setUint32(22, data.length, true);
    view.setUint16(26, name.length, true);
    header.set(name, 30);
    const directory = new Uint8Array(46 + name.length);
    const dv = new DataView(directory.buffer);
    dv.setUint32(0, 0x02014b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint16(6, 20, true);
    dv.setUint16(8, 0x800, true);
    dv.setUint16(14, 33, true);
    dv.setUint32(16, crc, true);
    dv.setUint32(20, data.length, true);
    dv.setUint32(24, data.length, true);
    dv.setUint16(28, name.length, true);
    dv.setUint32(42, offset, true);
    directory.set(name, 46);
    local.push(header, data);
    central.push(directory);
    offset += header.length + data.length;
  }
  const centralSize = central.reduce((size, part) => size + part.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, central.length, true);
  ev.setUint16(10, central.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  const output = new Uint8Array(offset + centralSize + end.length);
  let cursor = 0;
  for (const part of [...local, ...central, end]) {
    output.set(part, cursor);
    cursor += part.length;
  }
  return output;
}
function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function parseHandoffFiles(bytes: Uint8Array): z.infer<typeof HandoffFilesSchema> {
  let input: unknown;
  try {
    input = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new Error("The handoff archive is not valid JSON.");
  }
  const parsed = HandoffFilesSchema.safeParse(input);
  if (!parsed.success) throw new Error("The handoff archive has an unexpected shape.");
  return parsed.data;
}

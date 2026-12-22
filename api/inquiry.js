import { createHash } from "node:crypto";
const fields = [
  "Name",
  "Phone",
  "Email",
  "Program",
  "Preferred learning mode",
  "Preferred batch timing",
];
export default async function inquiry(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (!req.headers["content-type"]?.startsWith("application/json"))
    return res.status(415).end();
  const data = req.body;
  if (
    !data ||
    data.website ||
    fields.some((key) => {
      const value = data[key];
      const required = key === "Name" || key === "Phone";
      if (value === undefined) return required;
      return (
        typeof value !== "string" ||
        (required && !value.trim()) ||
        value.length > 150 ||
        /[\x00-\x1f]/.test(value)
      );
    }) ||
    !/^\+?\d{10,12}$/.test(data.Phone.replaceAll(" ", "")) ||
    (data.Email && !/^\S+@[^@\s]+\.[^@\s]+$/.test(data.Email))
  )
    return res.status(400).end();
  const url = process.env.INQUIRY_URL,
    secret = process.env.INQUIRY_SECRET;
  if (!url || !secret) return res.status(503).end();
  const values = fields.map((k) => data[k]?.trim() ?? "");
  const id = createHash("sha256").update(JSON.stringify(values)).digest("hex");
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, id, values }),
      signal: AbortSignal.timeout(18000),
    });
    if (response.ok && (await response.json()).saved === true)
      return res.status(200).json({ saved: true });
  } catch {
    /* Never include personal data or deployment details in responses. */
  }
  return res.status(502).end();
}

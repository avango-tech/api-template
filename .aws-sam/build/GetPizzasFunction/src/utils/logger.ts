export function log(level: string, message: string, meta?: any) {
  const payload = { level, message, ts: new Date().toISOString(), ...meta };
  console.log(JSON.stringify(payload));
}

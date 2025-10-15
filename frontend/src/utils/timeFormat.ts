// utils/timeFormat.ts
export const formatDuration = (minutes: number | null | undefined): string => {
  if (!minutes || isNaN(minutes)) return "00:00";
  const mins = Math.floor(minutes);
  const secs = (minutes * 60) % 60; // si tu veux être prêt pour décimales
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

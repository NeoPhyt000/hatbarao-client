export const eventTypes = ["Cleanup", "Plantation", "Donation", "Medical Camp", "Education", "Blood Donation"];

const toDhakaDate = (time) => new Date(time).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

export const getTomorrow = () => toDhakaDate(Date.now() + 86400000);

export function validateEvent(data) {
  if (Object.values(data).some((value) => !value.trim())) return "All fields are required";
  if (!/^https?:\/\//.test(data.thumbnail)) return "Enter a valid image URL";
  if (data.eventDate < getTomorrow()) return "Event date must be in the future";
  return null;
}

export const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
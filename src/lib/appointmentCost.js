// Pure maths for /tools/appointment-cost-calculator. Runs only in the browser; nothing is stored or sent.
export const WEEKS_PER_YEAR = 52;
export const WORKDAY_HOURS = 8;
export const SYSTEM_YEARLY_PRICE = 900; // Matches /pricing.

export const costFields = [
  { key: "appointments", label: "תורים בשבוע", unit: "תורים", value: 40, min: 1, max: 1000 },
  { key: "minutes", label: "דקות תיאום לתור אחד", unit: "דקות", hint: "הודעות, טלפון, שינויים וביטולים. לא אורך הפגישה עצמה.", value: 5, min: 0, max: 60 },
  { key: "hourly", label: "עלות שעת עבודה", unit: "₪", hint: "של מי שמתאם את התורים, כולל אתכם.", value: 60, min: 1, max: 1000 },
  { key: "noShow", label: "אי־הגעות", unit: "%", hint: "כמה מתוך 100 תורים לא מגיעים.", value: 10, min: 0, max: 100 },
  { key: "revenue", label: "הכנסה ממוצעת מתור", unit: "₪", value: 250, min: 0, max: 20000 },
];

export const defaultCostInputs = Object.fromEntries(costFields.map(({ key, value }) => [key, String(value)]));

export function isValidCostInput({ min, max }, raw) {
  const text = String(raw).trim();
  const value = Number(text);
  return text !== "" && Number.isFinite(value) && value >= min && value <= max;
}

// inputs: { [key]: string | number }. Returns null while any field is empty or out of range.
export function calculateAppointmentCost(inputs) {
  if (!costFields.every((field) => isValidCostInput(field, inputs[field.key]))) return null;
  const { appointments, minutes, hourly, noShow, revenue } = Object.fromEntries(costFields.map(({ key }) => [key, Number(inputs[key])]));
  const weeklyHours = (appointments * minutes) / 60;
  const hours = weeklyHours * WEEKS_PER_YEAR;
  // Whole shekels, so the two parts always add up to the total on screen.
  const labor = Math.round(hours * hourly);
  const lostAppointments = (appointments * noShow * WEEKS_PER_YEAR) / 100;
  const lostRevenue = Math.round(lostAppointments * revenue);
  const priceHours = SYSTEM_YEARLY_PRICE / hourly;
  return {
    hours,
    labor,
    lostAppointments,
    lostRevenue,
    total: labor + lostRevenue,
    priceHours,
    priceDays: priceHours / WORKDAY_HOURS,
    priceWeeks: weeklyHours > 0 ? priceHours / weeklyHours : null,
  };
}

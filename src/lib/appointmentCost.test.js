import assert from "node:assert/strict";
import { calculateAppointmentCost, defaultCostInputs } from "./appointmentCost.js";

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.05, `${actual} != ${expected}`);

const example = calculateAppointmentCost(defaultCostInputs);
near(example.hours, 173.3);
near(example.labor, 10400);
near(example.lostAppointments, 208);
near(example.lostRevenue, 52000);
near(example.total, 62400);
near(example.priceHours, 15);
near(example.priceDays, 1.875);
near(example.priceWeeks, 4.5);

const rounded = calculateAppointmentCost({ appointments: 37, minutes: 7, hourly: 83, noShow: 13, revenue: 347 });
assert.deepEqual([rounded.labor, rounded.lostRevenue, rounded.total], [18631, 86792, 105423]);

const zero = calculateAppointmentCost({ ...defaultCostInputs, minutes: "0", noShow: "0" });
assert.equal(zero.total, 0);
assert.equal(zero.priceWeeks, null);

for (const bad of [{ appointments: "" }, { appointments: "0" }, { hourly: "0" }, { noShow: "101" }, { minutes: "-1" }, { revenue: "abc" }]) {
  assert.equal(calculateAppointmentCost({ ...defaultCostInputs, ...bad }), null, JSON.stringify(bad));
}
console.log("appointmentCost.test.js — OK");

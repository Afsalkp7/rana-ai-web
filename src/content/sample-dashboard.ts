/** Continues the hero's clinic call. Illustrative, not a customer record. */
export const sampleCall = {
  call: { direction: "Inbound call", source: "Clinic line" },
  summary: {
    need: "Appointment tomorrow",
    text: "The caller asked to see the doctor tomorrow. RANA took the request for the clinic.",
  },
  followUp: {
    status: "Clinic to confirm",
    action: "Call back to confirm the appointment.",
  },
  owner: { name: "Front desk", team: "Clinic team" },
};

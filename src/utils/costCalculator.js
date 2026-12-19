export const GST_RATE = 0.18;
export const BASE_COORDINATION_FEE = 3000;

export function calculatePlanEstimate({
  guests = 100,
  venueBudget = 25000,
  cateringPerPerson = 600,
  decorationCost = 22000,
  servicesTotal = 0,
  additionalCosts = 0
}) {
  const safeGuests = Math.max(10, Math.min(1000, Number(guests) || 100));
  const catering = safeGuests * Number(cateringPerPerson || 0);
  const venue = Number(venueBudget || 0);
  const decoration = Number(decorationCost || 0);
  const services = Number(servicesTotal || 0);
  const extras = Number(additionalCosts || 0);
  const subtotal = venue + catering + decoration + services + extras + BASE_COORDINATION_FEE;
  const taxes = Math.round(subtotal * GST_RATE);
  const total = subtotal + taxes;
  const perGuest = Math.round(total / safeGuests);

  return {
    guests: safeGuests,
    venue,
    catering,
    decoration,
    services,
    extras,
    other: BASE_COORDINATION_FEE,
    subtotal,
    taxes,
    total,
    perGuest
  };
}

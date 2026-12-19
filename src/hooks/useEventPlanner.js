import { useState, useMemo } from "react";
import { DECORATION_OPTIONS, ADDITIONAL_SERVICES } from "../data/services";
import { calculatePlanEstimate } from "../utils/costCalculator";

const INITIAL_PLAN = {
  eventType: "Wedding",
  eventName: "",
  date: "",
  startTime: "18:00",
  endTime: "23:00",
  location: "Pune",
  guests: 150,
  description: "",
  venueSetting: "Outdoor",
  venueType: "Courtyard / Garden",
  venueCapacity: 200,
  venueBudget: 35000,
  venueLocation: "",
  menuType: "veg",
  cateringPerPerson: 550,
  decorationTier: "standard",
  customDecoration: "",
  services: ["photography", "lighting"],
  minBudget: 120000,
  maxBudget: 300000,
  customRequirements: ""
};

export function useEventPlanner() {
  const [plan, setPlan] = useState(INITIAL_PLAN);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  const updateField = (key, value) => {
    setPlan((prev) => ({ ...prev, [key]: value }));
  };

  const toggleService = (serviceId) => {
    setPlan((prev) => {
      const exists = prev.services.includes(serviceId);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((id) => id !== serviceId)
          : [...prev.services, serviceId]
      };
    });
  };

  const estimate = useMemo(() => {
    const deco = DECORATION_OPTIONS.find((d) => d.id === plan.decorationTier);
    const servicesTotal = ADDITIONAL_SERVICES.reduce(
      (sum, s) => sum + (plan.services.includes(s.id) ? s.price : 0),
      0
    );
    return calculatePlanEstimate({
      guests: plan.guests,
      venueBudget: plan.venueBudget,
      cateringPerPerson: plan.cateringPerPerson,
      decorationCost: deco ? deco.price : 0,
      servicesTotal
    });
  }, [plan]);

  const generatePlan = () => {
    setGeneratedPlan({
      ...plan,
      estimate,
      generatedAt: new Date().toLocaleString()
    });
  };

  const resetForm = () => {
    setPlan(INITIAL_PLAN);
    setGeneratedPlan(null);
  };

  return {
    plan,
    estimate,
    generatedPlan,
    updateField,
    toggleService,
    generatePlan,
    editRequirements: () => setGeneratedPlan(null),
    resetForm
  };
}

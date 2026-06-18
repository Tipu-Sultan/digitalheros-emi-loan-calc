/**
 * lib/presets.js
 *
 * Every calculator on the site (personal loan, home loan, car loan, phone
 * EMI, education loan) is the same underlying engine — only the copy and
 * the sensible input ranges differ. Keeping that config in one object
 * means adding a new loan type later is a data change, not a new
 * component.
 *
 * All amounts are in rupees, all rates are annual percentages, and all
 * tenure bounds are stored in months (the source of truth) — the
 * years/months toggle on the page just converts for display.
 */

export const PRESETS = {
  "personal-loan": {
    slug: "personal-loan",
    icon: "Wallet",
    name: "Personal Loan",
    heading: "Personal Loan EMI Calculator",
    tagline: "For any expense — a wedding, travel, medical bill, or anything else.",
    description:
      "Works out the monthly instalment for an unsecured personal loan, the kind you'd take for any general need without putting up collateral.",
    amountLabel: "Loan amount",
    amountMin: 10000,
    amountMax: 4000000,
    amountDefault: 300000,
    amountStep: 5000,
    rateMin: 9,
    rateMax: 24,
    rateDefault: 13,
    rateStep: 0.1,
    tenureMinMonths: 3,
    tenureMaxMonths: 84,
    tenureDefaultMonths: 36,
    tenureUnitDefault: "years",
    hasDownPayment: false,
  },

  "home-loan": {
    slug: "home-loan",
    icon: "Home",
    name: "Home Loan",
    heading: "Home Loan EMI Calculator",
    tagline: "Buying or building a house — see the long-term monthly number.",
    description:
      "Home loans run for years, not months, so a small change in rate or tenure moves the EMI a lot. Use this to compare offers from different lenders.",
    amountLabel: "Home loan amount",
    amountMin: 100000,
    amountMax: 20000000,
    amountDefault: 3500000,
    amountStep: 10000,
    rateMin: 7,
    rateMax: 12,
    rateDefault: 8.5,
    rateStep: 0.05,
    tenureMinMonths: 12,
    tenureMaxMonths: 360,
    tenureDefaultMonths: 240,
    tenureUnitDefault: "years",
    hasDownPayment: false,
  },

  "car-loan": {
    slug: "car-loan",
    icon: "Car",
    name: "Car Loan",
    heading: "Car Loan EMI Calculator",
    tagline: "New or used vehicle — work out the instalment before you test-drive.",
    description:
      "Vehicle loans are usually shorter than home loans. Adjust the tenure to see how much a longer term saves per month versus what it costs in total interest.",
    amountLabel: "Car loan amount",
    amountMin: 50000,
    amountMax: 3000000,
    amountDefault: 800000,
    amountStep: 5000,
    rateMin: 7.5,
    rateMax: 15,
    rateDefault: 9.5,
    rateStep: 0.1,
    tenureMinMonths: 12,
    tenureMaxMonths: 84,
    tenureDefaultMonths: 60,
    tenureUnitDefault: "years",
    hasDownPayment: false,
  },

  "phone-emi": {
    slug: "phone-emi",
    icon: "Smartphone",
    name: "Phone & Gadget EMI",
    heading: "Phone & Gadget EMI Calculator",
    tagline: "Buying a phone, laptop, or appliance on EMI — see the real monthly cost.",
    description:
      "Most retailers quote the EMI but not the total cost. Enter the item's price, any down payment, and the rate the store offers (0% if it's a no-cost EMI plan) to see the full picture.",
    amountLabel: "Item price",
    amountMin: 3000,
    amountMax: 300000,
    amountDefault: 40000,
    amountStep: 500,
    rateMin: 0,
    rateMax: 24,
    rateDefault: 14,
    rateStep: 0.1,
    tenureMinMonths: 3,
    tenureMaxMonths: 24,
    tenureDefaultMonths: 9,
    tenureUnitDefault: "months",
    hasDownPayment: true,
    downPaymentLabel: "Down payment",
    downPaymentDefault: 0,
  },

  "education-loan": {
    slug: "education-loan",
    icon: "GraduationCap",
    name: "Education Loan",
    heading: "Education Loan EMI Calculator",
    tagline: "Tuition, hostel, or a course abroad — plan the repayment ahead of time.",
    description:
      "Education loans often start repayment only after the course ends — this calculator shows the EMI for the repayment phase itself, once instalments begin.",
    amountLabel: "Loan amount",
    amountMin: 50000,
    amountMax: 4000000,
    amountDefault: 500000,
    amountStep: 5000,
    rateMin: 8,
    rateMax: 15,
    rateDefault: 10.5,
    rateStep: 0.1,
    tenureMinMonths: 12,
    tenureMaxMonths: 180,
    tenureDefaultMonths: 84,
    tenureUnitDefault: "years",
    hasDownPayment: false,
  },
};

export const PRESET_LIST = Object.values(PRESETS);

export function getPreset(slug) {
  return PRESETS[slug] ?? null;
}

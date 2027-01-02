import type { PageContent } from "./content";
import { treatmentPackages, packagePrice } from "./packages";

/**
 * Guide to the five published packages. `/prices` remains the owner of price
 * tables; this page answers "what is included and how do they differ".
 * Only published package figures are used; nothing is divided per tooth.
 */
const list = treatmentPackages.map(item => `${item.name}: ${packagePrice(item)}, ${item.stay}${item.visits > 1 ? " (two visits)" : ""}`);
const byId = (id: string) => treatmentPackages.find(item => item.id === id)!;
const crownGap = byId("zirconium-24").price - byId("zirconium-20").price;
const veneerGap = byId("veneers-20").price - byId("veneers-16").price;

export const packageGuidePages: Record<string, PageContent> = {
  "turkey-teeth-packages-guide": {
    lastModified: "2027-01-02",
    title: "Turkey Teeth Packages: What's Included & Prices",
    description:
      "Turkey teeth packages from £2,800: what the five published Akdeniz Dental packages include, how they differ and what to confirm in writing before you book.",
    label: "TURKEY TEETH PACKAGES",
    heading: "Turkey teeth packages.",
    accent: "What is actually included.",
    intro:
      "Compare the five published treatment packages, what every package includes and what a package price does not settle. Prices are subject to clinical assessment and a written quote.",
    sections: [
      {
        title: "What does a Turkey teeth package include?",
        body: "Each published package covers the dental treatment as specified, hotel accommodation and airport and clinic transfers. The scope of treatment is confirmed in your written quote after clinical assessment, so a package name alone is not a treatment plan.",
        paragraphs: [
          "A package is a way of pricing a defined treatment with the stay arranged around it. It does not mean every patient receives the same treatment, and the dentist can change the plan after assessing your teeth, gums and bite.",
          "Ask for the written scope in full: which teeth, which materials, how many nights and what happens if the plan changes.",
        ],
        sources: ["gdc", "nhsChecklist"],
        links: [{ text: "See the price table", href: "/prices" }],
      },
      {
        title: "Which packages are published and what do they cost?",
        body: "Five packages are published. Prices are in pounds sterling and confirmed by the site owner on 21 October 2026, and they can change.",
        bullets: list,
        paragraphs: [
          "The price is for the package as described, not a quote for your mouth. Your written quote confirms the treatment scope and arrangements for your case.",
        ],
        links: [{ text: "Request a written quote", href: "/get-a-quote" }],
      },
      {
        title: "How do the crown and veneer packages differ?",
        body: `The two crown packages differ by ${crownGap > 0 ? "£" + crownGap.toLocaleString("en-GB") : "a small amount"} and the two veneer packages by £${veneerGap.toLocaleString("en-GB")}. Each is a five-night, single-visit package, so the main differences are the number of teeth treated and the material.`,
        paragraphs: [
          "Do not divide a package price by its tooth count to work out a per-tooth fee. A package is priced as a whole, and the extra teeth in a larger package do not have a separate published tariff.",
          "Crowns cover more of the tooth than veneers and are usually chosen for different reasons. Only a dentist can tell you which suits a given tooth.",
        ],
        sources: ["crowns", "ohfVeneers"],
        links: [
          { text: "Veneers Turkey cost", href: "/veneers-turkey-cost" },
          { text: "Zirconia crowns", href: "/zirconia-crowns-finance" },
        ],
      },
      {
        title: "Why does the implant package need two visits?",
        body: "The published implant package covers four Osstem implants and 24 zirconium crowns across two visits, with three nights on the first and five on the second. Implants need healing time before the final crowns, so the plan is staged.",
        paragraphs: [
          "Two visits means two sets of flights and time away from work. Add both to your budget next to the package price.",
          "This package is not an All-on-4 or All-on-6 price. Full-arch treatment needs its own assessment and written estimate.",
        ],
        sources: ["stages", "implants"],
        links: [
          { text: "Dental implants in Turkey: prices", href: "/dental-implants-turkey-prices" },
          { text: "All-on-4 in Turkey", href: "/all-on-4-finance" },
        ],
      },
      {
        title: "What is not covered by a package price?",
        body: "Flights, travel insurance, extra nights beyond the package, meals and any treatment the dentist adds after assessment are not part of the stated package. Confirm each item in writing.",
        bullets: [
          "Flights and travel insurance",
          "Extra nights if the plan or your recovery needs them",
          "Treatment added or changed after assessment",
          "Repair, review or remedial work and who pays for a return trip",
          "Meals and local travel beyond the airport and clinic transfers",
        ],
        paragraphs: ["Ask the clinic which of these it covers, and ask for the answer in the written quote."],
        sources: ["nhsChecklist", "gdc"],
        links: [{ text: "Plan the visit to Antalya", href: "/guides/plan-dental-visit-antalya" }],
      },
      {
        title: "How should I compare a package with a UK quote?",
        body: "Compare the same treatment scope, the same materials and the total cost including travel. A lower treatment price does not show better value if the scope, warranty or follow-up differs.",
        paragraphs: [
          "Ask the UK practice for an itemised plan and ask the clinic abroad for the same. Put flights, hotel nights outside the package and any repeat visit into both totals.",
          "Check who provides aftercare once you are home and what it costs.",
        ],
        sources: ["nhsChecklist", "gdc"],
        links: [{ text: "How to get a reliable price", href: "/prices" }],
      },
      {
        title: "Can I pay for a package monthly?",
        body: "You can ask about payment routes once you have a written quote. Clinic stage payments and a separate monthly loan are different arrangements, and any loan is decided by a lender, subject to status and affordability, so approval is never guaranteed.",
        paragraphs: [
          "This website does not quote rates, APRs or monthly amounts. Those come from a lender after an application. Compare the total repayable before you accept anything.",
        ],
        sources: ["personalLoans", "stages"],
        links: [
          { text: "Compare ways to pay monthly", href: "/turkey-teeth-pay-monthly-plans" },
          { text: "Estimate repayments", href: "/finance-calculator" },
        ],
      },
    ],
    faqs: [
      { question: "What is included in a Turkey teeth package?", answer: "Each published package includes the dental treatment as specified, hotel accommodation and airport and clinic transfers. The exact scope is confirmed in your written quote after clinical assessment." },
      { question: "How many packages does Akdeniz Dental publish here?", answer: "Five: two zirconium crown packages, two veneer packages and one implant and crown package. Prices are subject to clinical assessment and can change." },
      { question: "Are flights included in a Turkey teeth package?", answer: "Flights are not part of the published package. Budget for them separately, and for a second set if your plan has two visits." },
      { question: "Can I divide a package price by the number of teeth?", answer: "No. A package is priced as a whole, and dividing it does not give a fee for a single tooth or a different treatment." },
      { question: "Can I pay for a Turkey teeth package monthly?", answer: "Possibly. A separate lender may offer a monthly plan, subject to status and affordability, and approval is never guaranteed. Ask the clinic about stage payments as a separate option." },
    ],
    related: ["prices", "veneers-turkey-cost", "turkey-teeth-pay-monthly-plans", "dental-implants-turkey-prices", "get-a-quote"],
  },
};

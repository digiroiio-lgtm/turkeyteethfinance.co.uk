import type { PageContent } from "./content";

/**
 * Two focused sub-intent pages. `/finance-eligibility` and `/pay-monthly` remain the
 * owner pages for their query families; these pages answer narrower questions and
 * link back to the owners. No rate, approval, repayment or "bad credit accepted" claim.
 */
export const financeIntentPages: Record<string, PageContent> = {
  "turkey-teeth-finance-bad-credit": {
    lastModified: "2026-12-18",
    title: "Bad Credit Turkey Teeth Finance: What to Do",
    description:
      "Bad credit and Turkey teeth finance: what lenders check, what a decline means, soft versus hard searches and how to plan treatment without promising approval.",
    label: "BAD CREDIT AND TURKEY TEETH FINANCE",
    heading: "Turkey teeth finance with bad credit.",
    accent: "Know the checks first.",
    intro:
      "Read what a lender may check, what to do after a decline and how to plan treatment if borrowing is uncertain. A treatment enquiry is not a credit application, and approval is never guaranteed.",
    sections: [
      {
        title: "Can you get Turkey teeth finance with bad credit?",
        body: "Possibly, but only a lender can decide. Credit history, income, existing commitments and affordability affect whether you are accepted, how much you may borrow and the rate offered. This website cannot promise approval, and a treatment enquiry does not require a credit application.",
        paragraphs: [
          "Bad credit does not establish acceptance or rejection for every product. Different lenders use different criteria, and the same person can receive different outcomes from different providers. Do not read a phrase such as ‘bad credit considered’ as an assurance of an affordable offer.",
          "This website does not offer guaranteed approval or no-credit-check dental loans. The dental clinic provides treatment, Akdeniz Dental Consultancy UK Ltd coordinates your enquiry and a credit broker or lender makes any finance decision separately.",
        ],
        sources: ["personalLoans", "broker"],
        links: [
          { text: "Read the full eligibility guide", href: "/finance-eligibility" },
          { text: "Compare ways to pay", href: "/pay-monthly" },
        ],
      },
      {
        title: "What do lenders check besides a credit score?",
        body: "A lender typically weighs more than one number. It may look at your credit file, income, regular outgoings, existing borrowing and the amount and term requested. Ask the provider which checks apply to its product, because this website cannot tell you how any lender will assess your application.",
        paragraphs: [
          "A single missed payment, a default, a county court judgment or a thin credit file can each be treated differently by different lenders. Only the lender can explain how its decision was reached.",
          "Affordability matters as well as history. Borrowing a smaller amount, or a shorter or longer term, changes the total repayable. Compare the actual APR, fees and total repayable in the lender’s own documents before accepting anything.",
        ],
        sources: ["personalLoans"],
        links: [{ text: "Explore repayments without applying", href: "/finance-calculator" }],
      },
      {
        title: "Does checking eligibility affect my credit score?",
        body: "It depends on the provider. Some offer an initial eligibility check using a soft search, which does not affect your credit score, while a full application may involve a hard search recorded on your credit file. Read the wording at the actual application step before you continue.",
        paragraphs: [
          "A soft search is still a credit check, so it is not the same as ‘no credit check’. Reading this website, using the calculator or requesting a treatment quote does not run a credit check.",
          "Ask the provider before submitting anything if the effect on your credit file is unclear, and keep a copy of what you agreed to.",
        ],
        sources: ["personalLoans"],
        links: [{ text: "Request treatment information without applying", href: "/get-a-quote" }],
      },
      {
        title: "What should I do if my dental finance application is declined?",
        body: "Ask the provider to explain the decision and whether a review is possible before applying elsewhere. Check your credit report for errors, and avoid repeated applications until you understand the reasons. A larger deposit or a different lender does not guarantee approval.",
        paragraphs: [
          "Each application can leave a record on your credit file, so a run of applications can make later decisions harder. Pause, find the reason and decide whether to correct, wait or change the plan.",
          "If essential bills or existing debts are difficult to manage, seek independent money guidance before adding borrowing. The coordination team can explain treatment enquiries but cannot overturn a lender’s decision.",
        ],
        sources: ["personalLoans"],
        links: [{ text: "Read the finance FAQ", href: "/finance-faq" }],
      },
      {
        title: "Does paying the clinic in stages avoid a credit check?",
        body: "Not necessarily, and it is a separate arrangement from a loan. Clinic stage payments are set by the clinic and tied to appointments. Ask for the schedule, deposit, cancellation terms and refund terms in writing, and do not treat stage payments as a way around a lender’s checks.",
        paragraphs: [
          "Terms depend on the clinic and the treatment plan, and they can change if the plan changes after your assessment. Confirm who receives each payment and what happens if you postpone or cancel.",
          "A stage-payment plan still has to be affordable. Add flights, hotel nights outside any package and a contingency for a changed plan to your own budget.",
        ],
        sources: ["stages", "gdc"],
        links: [{ text: "Read deposits and payment-plan guidance", href: "/guides/turkey-teeth-deposits-and-payment-plans" }],
      },
      {
        title: "How can I plan treatment if borrowing is uncertain?",
        body: "Start with a written, itemised estimate so you know the real cost before any credit decision. Then compare the options: save first, treat in clinically appropriate stages, choose a smaller scope or postpone elective work. Borrow only what you can comfortably repay.",
        paragraphs: [
          "Ask the dentist which parts of a plan are clinically urgent and which are elective. Do not agree to extra treatment only to fit a finance amount.",
          "Compare an equivalent UK estimate and include travel and any second visit. A lower treatment fee alone does not establish better value once the whole trip and aftercare are counted.",
        ],
        sources: ["gdc", "personalLoans"],
        links: [
          { text: "Compare written quotes", href: "/guides/compare-dental-quotes" },
          { text: "See published package prices", href: "/prices" },
        ],
      },
    ],
    faqs: [
      { question: "Is bad credit finance guaranteed for Turkey teeth?", answer: "No. Only the lender decides, based on credit history, income, commitments and affordability. This website does not offer guaranteed approval or no-credit-check dental loans." },
      { question: "Can I apply for Turkey teeth finance with a low credit score?", answer: "You may be able to apply, but a low score can affect whether you are accepted, the amount offered and the rate. Ask the provider about its criteria and which type of search it runs before you apply." },
      { question: "Will a treatment enquiry or quote request check my credit?", answer: "No. Requesting treatment information, reading these pages or using the calculator does not run a credit check. A credit check only happens if you choose to apply to a broker or lender." },
      { question: "What is the difference between a soft and a hard search?", answer: "A soft search does not affect your credit score and is often used for an initial eligibility check. A hard search is recorded on your credit file and can be used for a full application. Check which one applies before continuing." },
      { question: "Can I pay the clinic in stages instead of taking a loan?", answer: "Stage payments are set by the clinic and are separate from a lender’s monthly loan. They are not guaranteed and should be confirmed in writing, including deposit, cancellation and refund terms." },
      { question: "Should I borrow the full cost of treatment?", answer: "Not automatically. Borrow only what you can comfortably repay, and compare total repayable, not just the monthly figure. Consider a smaller scope, saving first or postponing elective work if repayments would be difficult." },
    ],
    related: ["finance-eligibility", "pay-monthly", "finance-faq", "finance-calculator", "get-a-quote"],
  },
  "turkey-teeth-pay-monthly-plans": {
    lastModified: "2026-12-18",
    title: "Turkey Teeth Payment Plans: Types Compared",
    description:
      "Compare Turkey teeth payment plans for UK patients: clinic stage payments versus a monthly loan, what to ask, when payments start and how to estimate costs.",
    label: "TURKEY TEETH PAYMENT PLANS",
    heading: "Turkey teeth payment plans.",
    accent: "Compare the types.",
    intro:
      "See how clinic stage payments differ from a monthly loan, what to compare before choosing and how to fit payments around your treatment visits. Approval and terms depend on the provider.",
    sections: [
      {
        title: "What payment plans exist for Turkey teeth?",
        body: "There are two different arrangements. Clinic stage payments are set by the clinic and tied to treatment dates. A monthly loan is a separate credit agreement with a lender. Neither is automatically available, so ask for each in writing and compare the total cost before choosing.",
        paragraphs: [
          "For treatment coordinated through this website, Akdeniz Dental supplies the clinical plan and clinic payment dates. Any finance application is separate, through a credit broker when available, and the lender decides.",
          "A third option is simply to save first or treat in clinically appropriate stages. That is worth weighing against borrowing if repayments would be tight.",
        ],
        sources: ["broker", "personalLoans", "stages"],
        links: [{ text: "Read the main pay-monthly guide", href: "/pay-monthly" }],
      },
      {
        title: "How do stage payments differ from a monthly loan?",
        body: "Stage payments go to the clinic on dates linked to appointments, while loan repayments go to a lender on a fixed monthly timetable. The two have different terms, protections and consequences if your plan changes. Do not assume that rescheduling treatment changes a loan schedule.",
        bullets: [
          "Who you pay: the clinic for stage payments, the lender for a loan.",
          "When you pay: appointment dates for stages, monthly dates for a loan.",
          "If the plan changes: ask each provider separately about cancellation, refunds and repayment.",
          "Who decides: the clinic sets stage terms, and the lender decides on credit.",
        ],
        paragraphs: [
          "Put both schedules on one calendar, including any healing interval and return trip, before you commit to either.",
        ],
        sources: ["stages", "personalLoans"],
        links: [{ text: "Read deposits and stage-payment guidance", href: "/guides/turkey-teeth-deposits-and-payment-plans" }],
      },
      {
        title: "What should I compare before choosing a monthly plan?",
        body: "Compare the APR, fees, repayment term and total amount repayable in each lender’s own documents, not just the monthly figure. A lower monthly amount over a longer term usually costs more overall. Ask whether early repayment is allowed and what any charges would be.",
        bullets: [
          "The APR and any fees, as stated in the lender’s own documents.",
          "The repayment term and the total amount repayable.",
          "The date of the first repayment, and whether it falls before treatment ends.",
          "Early repayment rules and any charges.",
          "What happens if you miss a payment.",
        ],
        paragraphs: [
          "This website does not quote a rate, a monthly amount or an approval outcome. Any figure you see comes from the provider after it has assessed your application.",
        ],
        sources: ["personalLoans", "broker"],
        links: [{ text: "Check eligibility questions", href: "/finance-eligibility" }],
      },
      {
        title: "How do I estimate monthly payments for Turkey teeth?",
        body: "Use the calculator with your own assumptions for amount, rate and term. It is an illustration, not a lender quotation, and it does not show that any amount will be approved. Start from a written itemised treatment estimate so the amount you model is realistic.",
        paragraphs: [
          "Model more than one scenario. Compare a shorter term with a longer one, and see how the total repayable changes as well as the monthly figure.",
          "Keep the treatment invoice, the total trip budget and any borrowing amount separate. A provider may fund only eligible treatment costs even when a clinic sells a combined package.",
        ],
        sources: ["personalLoans"],
        links: [
          { text: "Open the dental finance calculator", href: "/finance-calculator" },
          { text: "See published package prices", href: "/prices" },
        ],
      },
      {
        title: "How do I fit payments around two visits?",
        body: "List every payment date next to your travel dates. Implant plans often use two visits with healing time in between, and repayments can start before treatment is finished. Ask the lender for every payment date and the clinic for its separate deposit and stage dates.",
        paragraphs: [
          "Budget for two sets of flights and time away from work if the plan has two visits. Include a contingency for a changed plan.",
          "Ask what happens if an appointment moves. A clinic reschedule does not automatically change a lender’s timetable, and a coordinator cannot promise a repayment holiday.",
        ],
        sources: ["stages", "personalLoans", "gdc"],
        links: [{ text: "Plan your visits to Antalya", href: "/guides/plan-dental-visit-antalya" }],
      },
      {
        title: "When is saving or waiting better than a payment plan?",
        body: "Waiting can be better when repayments would strain your budget or the treatment is elective. Borrowing adds interest and a commitment that continues after you return home. Compare the total cost of borrowing with saving first, and seek independent money guidance if you are unsure.",
        paragraphs: [
          "A smaller treatment scope, treatment in stages or postponing elective work can reduce what you need to borrow. Ask the dentist which parts are urgent.",
          "Never borrow more than you need just to reach a package price. The right amount is the one you can comfortably repay.",
        ],
        sources: ["personalLoans", "gdc"],
        links: [{ text: "Read the finance FAQ", href: "/finance-faq" }],
      },
    ],
    faqs: [
      { question: "Can you pay monthly for teeth in Turkey?", answer: "Eligible UK residents may explore a separate monthly loan, subject to lender criteria and approval, or ask the clinic about stage payments. Neither is guaranteed, and each needs written terms." },
      { question: "Is a Turkey teeth payment plan the same as a loan?", answer: "No. A clinic payment plan divides the clinic bill across appointments. A loan is a separate credit agreement with a lender. Their terms, protections and consequences differ." },
      { question: "When do monthly payments start?", answer: "The first repayment date comes from the credit agreement, not your travel dates. Payments may start before treatment is finished, so ask the lender for every date." },
      { question: "Does this website quote monthly amounts or rates?", answer: "No. Any rate, APR or monthly figure comes from the lender after it assesses your application. The calculator on this website uses your own assumptions and is not a quotation." },
      { question: "Can I change my plan if my treatment changes?", answer: "Ask the clinic and the lender separately. A revised treatment plan does not automatically change a loan, so get the revised estimate in writing before agreeing." },
    ],
    related: ["pay-monthly", "finance-calculator", "finance-eligibility", "turkey-teeth-finance-bad-credit", "prices"],
  },
};

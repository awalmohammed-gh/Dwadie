import type { FaqEntry } from "@/lib/types";

// Questions for the landing page's FAQ (3.26).

/** PLACEHOLDER COPY: sample questions and answers for the project owner to
    confirm or replace. The pricing answer must stay in step with the real
    prices once they replace the mock ones in lib/pricing.ts. */
export const sampleFaqs: FaqEntry[] = [
  {
    question: "What is Dwadie?",
    answer:
      "Dwadie gives your business its own online storefront. Customers browse your products and send their orders straight to your WhatsApp.",
  },
  {
    question: "How much does it cost to start?",
    answer:
      "You can start for free. Paid plans add more products and features as your business grows.",
  },
  {
    question: "Do my customers need an account?",
    answer:
      "No. Customers can browse your store and order on WhatsApp without signing up.",
  },
  {
    question: "How do I receive orders?",
    answer:
      "When a customer orders, WhatsApp opens with their order already written out, ready to send to you.",
  },
  {
    question: "Can I run my store from my phone?",
    answer:
      "Yes. You can set up and manage your store from any phone with a web browser.",
  },
];

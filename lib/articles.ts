// apps/frontend/lib/articles.ts

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string; // contenu complet (HTML)
  date: string;        // "2026-02-26"
};

export const articles: Article[] = [
  {
    slug: "membership-applications-are-now-open",
    title: "Membership applications are now open",
    excerpt:
      "ONS membership applications are now open for neurosurgeons and trainees. Learn eligibility, fees and how to apply.",
    date: "2026-02-26",
    contentHtml: `
      <p>We are pleased to announce that membership applications are now open.</p>

      <h2>Eligibility</h2>
      <ul>
        <li>Consultant neurosurgeons</li>
        <li>Residents and fellows</li>
        <li>Allied professionals involved in neurosurgical care (associate membership)</li>
      </ul>

      <h2>How to apply</h2>
      <ol>
        <li>Complete the membership form</li>
        <li>Upload required documents</li>
        <li>Submit your application for review</li>
      </ol>

      <p>If you have questions, please contact the Society Secretariat.</p>
    `,
  },
];
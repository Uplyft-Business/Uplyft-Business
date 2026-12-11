// Everything listed on /resources, in display order within each group.
// To add a PDF or template: put the file in public/downloads/ and add an entry with its
// file name and group. PDFs open in a viewer on the page; templates download.
// (Not public/resources/: a folder with the same name as the /resources page makes
// GitHub Pages redirect the page to the folder.)
export type Group = "worksheet" | "checklist" | "framework" | "video";

type FileResource = {
  group: "worksheet" | "checklist" | "framework";
  title: string;
  description: string;
  file: string;
  from?: string; // the Move by Move episode it goes with
};

export type Resource =
  | { kind: "video"; group: "video"; title: string; description: string; url: string }
  | ({ kind: "pdf" } & FileResource)
  | ({ kind: "template" } & FileResource);

export const YOUTUBE_URL = "https://www.youtube.com/@MoveByMoveGTM";

// Headings for each group on /resources, in page order.
export const groups: { id: Group; title: string; intro: string }[] = [
  {
    id: "worksheet",
    title: "Worksheets",
    intro: "Fill-in sheets that go with each episode. Print them or type straight into the PDF.",
  },
  {
    id: "checklist",
    title: "Checklists",
    intro: "Quick checks to run with your team when something feels off.",
  },
  {
    id: "framework",
    title: "Frameworks",
    intro: "Step-by-step ways to work through a problem, start to finish.",
  },
  {
    id: "video",
    title: "Videos",
    intro: "How companies won their market, one move at a time.",
  },
];

export const resources: Resource[] = [
  {
    kind: "pdf",
    group: "worksheet",
    title: "Easy to check. Easy to share.",
    description:
      "Pick the one question your buyers always ask, answer it in public, and make the answer good enough that they forward it to a colleague. About 30 minutes.",
    file: "move-by-move-easy-to-check-easy-to-share.pdf",
    from: "Zerodha episode",
  },
  {
    kind: "pdf",
    group: "worksheet",
    title: "Run the Replaceability Test.",
    description:
      "Score how hard you would be to replace on time, rework and who can overrule the decision. Then pick your Monday move and size it to your team. About 20 minutes.",
    file: "MBM - Replaceability Test Worksheet.pdf",
    from: "BlackBerry episode",
  },
  {
    kind: "pdf",
    group: "worksheet",
    title: "Hear the lost deal.",
    description:
      "Pull ten lost deals, find the moment the buyer's tone shifted, and name the pattern. Then size it to your team and check your recording rules before you press record. About 30 minutes.",
    file: "MBM - Hear the Lost Deal.pdf",
    from: "Gong episode",
  },
  {
    kind: "video",
    group: "video",
    title: "Move by Move GTM",
    description:
      "Our YouTube channel. Videos from the operators on building and fixing go-to-market engines.",
    url: YOUTUBE_URL,
  },
];

// public/ files are served under the site's base path, which is /<repo>/ on GitHub Pages.
export const resourceFileUrl = (file: string) => `${import.meta.env.BASE_URL}downloads/${file}`;

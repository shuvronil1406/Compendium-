export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  external?: boolean;
};

export const social = {
  email: "gangulyjaya0@gmail.com",
  links: [
    {
      label: "Email",
      handle: "gangulyjaya0@gmail.com",
      href: "mailto:gangulyjaya0@gmail.com",
    },
    {
      label: "GitHub",
      handle: "shuvronil1406",
      href: "https://github.com/shuvronil1406",
      external: true,
    },
    {
      label: "LinkedIn",
      handle: "shuvronil-ganguly",
      href: "https://www.linkedin.com/in/shuvronil-ganguly",
      external: true,
    },
    {
      label: "X",
      handle: "@Shuvronil_1406",
      href: "https://x.com/Shuvronil_1406",
      external: true,
    },
  ] satisfies SocialLink[],
  resume: {
    label: "Résumé",
    handle: "PDF",
    href: "/resume.pdf",
  },
  // TODO(leetcode): add the real username + profile URL when supplied.
  leetcode: {
    label: "LeetCode",
    handle: "TODO",
    href: "",
  },
};

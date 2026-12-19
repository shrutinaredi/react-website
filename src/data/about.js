// The About page. Leave a value as "" (or a list empty) to hide that part.
export const about = {
  title: "I build systems by day and write poems by night.",
  lede: "I studied IT in Pune, spent 3 years at Mastercard, and came to Madison for my MS. The parts a résumé leaves out are below.",
  photo: "", // e.g. "/about.jpg" in /public, a picture you love
  photoAlt: "",

  // One poem, shown as you would read it aloud. Lines are kept as written.
  poem: {
    title: "",
    text: "",
    note: "", // where or when you wrote it
  },

  cares: [
    { k: "Teaching", title: "TA for CS571, Building User Interfaces.", body: "I taught React and React Native, and mentored 8 interns at Mastercard." },
    { k: "Community", title: "Women in ACM at UW–\u2060Madison.", body: "" },
    { k: "Madison", title: "Sunsets on a frozen lake.", body: "" },
  ],
};

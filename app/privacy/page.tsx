import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy policy | Amaris" };

const sections = [
  {
    title: "What we collect",
    text: [
      "When you sign in with Google, we receive your account details, such as your name, email address and profile picture.",
      "You can add your name, body measurements and a reference photo. We also save your try-on results to your gallery.",
    ],
  },
  {
    title: "Why we use it",
    text: ["To sign you in, estimate sizes, create try-ons and show your gallery. We don’t sell your data or use it for ads."],
  },
  {
    title: "Who processes it",
    text: [
      "Google Firebase handles sign-in and stores your profile and gallery.",
      "ImgBB hosts your reference photo and try-on results. Anyone who has a link can view that image.",
      "Clothsy AI receives your reference photo and the clothing image to create a try-on.",
      "If you create a “Which one?” link, anyone who has it can see the two photos you chose. Friends sign in to vote, and we store their choice with their account ID. You can stop sharing from the fitting room before leaving the page.",
      "Channel3 receives the information needed to search for and show products. Vercel may host the app and keep basic server logs.",
    ],
  },
  {
    title: "Cookies and browser storage",
    text: ["We use browser storage, and our sign-in provider may use cookies, to keep you signed in, reuse recent try-on results and remember that you closed the cookie notice. We add no advertising or third-party analytics trackers."],
  },
  {
    title: "Your choices",
    text: [
      "You can edit your profile and delete images from your try-on gallery. Removing a gallery entry doesn’t necessarily delete copies held by the services above.",
      "Clearing your browser data removes what’s stored on your device. To ask for your account, photo or other data to be deleted, contact us.",
    ],
  },
  {
    title: "Feedback, counts and pilot requests",
    text: [
      "If you answer “Would you wear this?”, we store your answer with your account ID and the product.",
      "We count try-ons, shares and store clicks with the product and time, without your name or account ID.",
      "Retailers who request a pilot give us a store name, email and optional website, which we use only to reply.",
    ],
  },
  {
    title: "Age and purchases",
    text: ["Try-on is only for people aged 18 or older, using a photo of themselves. Purchases happen on the retailer’s site under its own policy. Amaris collects no payment details and may earn a commission."],
  },
];

export default function PrivacyPage() {
  return (
    <article className="legal">
      <h1 className="section-title">Privacy policy</h1>
      <p className="section-text">Last updated 26 December 2026</p>
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>
      ))}
      <section>
        <h2>Contact</h2>
        <p>
          Open an issue on{" "}
          <a className="text-link" href="https://github.com/abrahamebij/amaris/issues" target="_blank" rel="noopener noreferrer">
            our GitHub page
          </a>
          . Issues are public, so don’t include photos or personal details.
        </p>
      </section>
    </article>
  );
}

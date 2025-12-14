import { React, useState } from "react";
import Article from "./Article";

function Dashboard() {
  // Article array focused on common, widely discussed "Girl Talk" themes
  // Content is written in a neutral, generalized style inspired by popular blog topics

  const [articles, setArticles] = useState([
    {
      topic: "Body Confidence & Self-Image",
      content:
        "Girl Talk often centers on building body confidence in a world shaped by filters, trends, and comparison culture. Popular discussions encourage embracing natural changes, setting healthy boundaries with social media, and redefining beauty on personal terms rather than external validation.",
      imageOne: "https://i.pinimg.com/originals/59/7f/19/597f198ddcf960fcb634f9c2fcba288a.gif",
      imageTwo: "https://25.media.tumblr.com/30ee1fa0f22f83dca1d0f06c1a63f969/tumblr_mfnfv2lgyP1qmw7bgo1_500.gif",
    },
    {
      topic: "Friendships & Boundaries",
      content:
        "Many Girl Talk articles explore how friendships evolve over time. Common themes include setting boundaries, recognizing one-sided dynamics, and learning when to let go. Honest communication and mutual respect are often highlighted as the foundation of lasting connections.",
      imageOne: "https://media.tenor.com/MG7VTQtFbY0AAAAM/kjnfenty.gif",
      imageTwo: "https://media.tenor.com/ejW_cI9pwkUAAAAM/ryan-destiny-ryan-smile.gif",
    },
    {
      topic: "Dating, Red Flags & Emotional Safety",
      content:
        "Dating-focused Girl Talk content frequently discusses emotional safety, red flags, and self-worth. Popular advice emphasizes trusting intuition, avoiding over-romanticizing potential, and prioritizing partners who show consistency, respect, and accountability.",
      imageOne: "https://i.pinimg.com/originals/c2/dd/bf/c2ddbf79fb78b6654daa16e8fad9d51b.gif",
      imageTwo: "https://i.pinimg.com/originals/ed/35/02/ed35026175c002e8dad2866721e80d20.gif",
    },
    {
      topic: "Mental Health & Burnout",
      content:
        "Mental health is a major pillar of modern Girl Talk blogs. Topics often include burnout, anxiety, and the pressure to always be productive. Writers commonly advocate for rest without guilt, therapy normalization, and creating routines that support emotional well-being.",
      imageOne: "https://media.tenor.com/KFvITd9EgVkAAAAM/girl-snoring.gif",
      imageTwo: "https://media.licdn.com/dms/image/v2/D4E22AQFjOR61971MhA/feedshare-shrink_1280/B4EZeOAbcCHYAs-/0/1750434173872?e=2147483647&v=beta&t=AjX2WlaEXZL1KSkXiVHT_NEIWF-xZ5pl5ROzpKogbag",
    },
    {
      topic: "Career Growth & Imposter Syndrome",
      content:
        "Career-focused Girl Talk discussions frequently address imposter syndrome, negotiating pay, and navigating male-dominated spaces. Popular narratives encourage documenting achievements, seeking mentors, and rejecting the idea that confidence must be earned through overwork.",
      imageOne: "/images/girl-talk/career-1.jpg",
      imageTwo: "/images/girl-talk/career-2.jpg",
    },
    {
      topic: "Healing, Self-Love & Personal Growth",
      content:
        "Self-love and healing content often reframes growth as nonlinear. Girl Talk blogs highlight journaling, inner-child work, and unlearning harmful patterns. The emphasis is on progress over perfection and choosing oneself without apology.",
      imageOne: "/images/girl-talk/self-love-1.jpg",
      imageTwo: "/images/girl-talk/self-love-2.jpg",
    },
  ]);

  return (
    <>
      {articles.map((story, i) => (
        <Article key={i} object={story} />
      ))}
    </>
  );
}

export default Dashboard;

import type { JournalEntry } from "./journalEntries";

const base = "/journal/remember-names-and-details";
const coverSrc = `${base}/61-remember-names-cover.webp`;
const coverAlt = "A blank name badge beside a paper note card with three lines.";

export const rememberNamesArticle: JournalEntry = {
  slug: "remember-names-and-details",
  week: "Product Notes",
  date: "Dec 10, 2026",
  isoDate: "2026-12-10",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "7 min read",
  title: "How to Remember Names and Details After Meeting Someone",
  summary:
    "Most people forget a new name within seconds, and the details of a good conversation fade by the next day. Here are simple habits for remembering names when you hear them, and for keeping track of what people told you.",
  seoTitle: "How to Remember Names and Details After Meeting Someone",
  metaDescription:
    "How to remember names when you meet someone, and the details they share: simple habits for introductions, events, and sales, plus notes that respect privacy.",
  canonicalPath: "/journal/remember-names-and-details/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it appears in one section of this guide. The tips here are everyday habits, not medical or psychological advice. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
  intro: [
    {
      type: "image",
      src: coverSrc,
      alt: coverAlt,
      width: 2000,
      height: 1250,
    },
    {
      type: "paragraph",
      text: "How to remember names comes down to two moments. When you first hear a name, give it your full attention and use it once or twice. Within the next hour, write down the name with one or two details about the person. The first step gets the name into memory. The second gives you something to look back at before you meet again.",
    },
    {
      type: "paragraph",
      text: "This guide covers both steps, what helps at busy events and sales meetings, and how to keep notes about people in a way they would be comfortable with.",
    },
  ],
  sections: [
    {
      id: "why",
      heading: "Why do names slip away so fast?",
      blocks: [
        {
          type: "paragraph",
          text: "Introductions are short, and they arrive at the moment you are busiest. You are shaking hands, thinking about what to say, and often meeting several people at once. A name is also hard to hold on to by itself: it usually has no link to anything you already know about the person.",
        },
        {
          type: "paragraph",
          text: "That is why the fixes below are about attention and connection, not about a better memory. Anyone can use them.",
        },
      ],
    },
    {
      id: "in-the-moment",
      heading: "How do you remember a name when you first hear it?",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Pause on the name.** Before you say your own name, take a second to listen to theirs. If you did not catch it, ask again right away. It is much easier than asking a week later.",
            "**Say it back.** Use the name naturally once: “Nice to meet you, Priya.” Saying it gives you a second chance to hear it, and lets them correct you if you got it wrong.",
            "**Ask a small question about it.** How to spell it, how to pronounce it, or where it comes from. Most people are happy to answer, and it gives you a few more seconds with the name.",
            "**Connect it to something.** Link the name to someone you know with the same name, to something they said, or to where you met.",
            "**Use it once more when you leave.** “Good to meet you, Priya. Good luck with the move.” A goodbye is a second chance to fix the name in place.",
          ],
        },
      ],
    },
    {
      id: "after",
      heading: "How do you remember details about someone after you meet?",
      blocks: [
        {
          type: "paragraph",
          text: "Details fade faster than names. The habit that helps most is a short note soon after the conversation, while it is still fresh. Keep it to three lines:",
        },
        {
          type: "list",
          items: [
            "**Who:** their name, and how you met or who introduced you.",
            "**One detail:** something they care about, such as a project, a trip, or a child starting school.",
            "**Next step:** anything you promised, or a reason to follow up.",
          ],
        },
        {
          type: "image",
          src: `${base}/62-three-line-note.webp`,
          alt: "An example three-line note for remembering Priya, a detail she shared, and a follow-up action.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Where you keep the note matters less than doing it quickly. The notes field of a contact card works well, because it is right there the next time they call. If your hands are full, say the note out loud to your watch. Our guide to [Apple Watch voice notes](https://memova.ai/journal/apple-watch-voice-notes/) covers four ways to do that.",
        },
      ],
    },
    {
      id: "situations",
      heading: "What helps at events, sales meetings, and a new job?",
      blocks: [
        {
          type: "list",
          items: [
            "**Networking events.** Meet fewer people properly rather than many people briefly. Step aside after a few conversations and jot down names before the next round.",
            "**Sales and client meetings.** Write the note before you open the next email. A detail like a customer’s upcoming launch date is often what makes the next call feel personal.",
            "**A new job.** Ask for a team list or an org chart, and add a line next to each name after you meet. Nobody minds being asked their name twice in the first week.",
            "**Big family gatherings.** Ask someone you know to tell you who is who before you arrive.",
          ],
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people say about remembering names?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit threads from the past two years show where names get lost and what people do about it. These are individual users describing their own experience, not a survey.",
        },
        {
          type: "list",
          items: [
            "**Thinking about the next line.** In [r/ADHD](https://www.reddit.com/r/ADHD/comments/1wok6kq/why_am_i_so_bad_with_remembering_peoples_names/), one commenter realized they were planning what to say next while the other person said their name, so it never went in. Others said they use the name once right away, or write a line with the name and something they did together.",
            "**Say it twice, write it once.** In [r/socialskills](https://www.reddit.com/r/socialskills/comments/1n2rhee/finally_found_a_way_to_remember_peoples_names/), one person repeats the name in the greeting and again when saying goodbye, then notes it on their phone right after. They also picture the name above the person’s face.",
            "**A new job with 100 names.** In [r/MomForAMinute](https://www.reddit.com/r/MomForAMinute/comments/1w6o1bo/mom_how_do_i_remember_peoples_names/), someone moving to a workplace of about 80 staff got advice to learn one coworker per shift, check names against a staff directory, and simply ask again when they forget.",
            "**Notes can feel like too much.** In [r/NoStupidQuestions](https://www.reddit.com/r/NoStupidQuestions/comments/1sdjjpe/would_it_be_weird_to_start_keeping_note_on_my/), someone worried that keeping notes on friends was strange. After telling their friends, the friends were fine with it and even added details. Another commenter said a hairdresser remembering details about their siblings felt like being studied.",
          ],
        },
        {
          type: "paragraph",
          text: "The pattern: names stick when you give them a moment of attention and write them down soon after. Notes about people work best when they are small, useful, and something the other person would be comfortable with.",
        },
      ],
    },
    {
      id: "recording",
      heading: "When can a recording help?",
      blocks: [
        {
          type: "paragraph",
          text: "Short introductions do not need a recording. Longer conversations sometimes do: a mentor’s advice, a client walking through their requirements, or a long first meeting with a new manager. With the other person’s agreement, a recording lets you check what they actually said instead of relying on a summary you wrote later.",
        },
        {
          type: "image",
          src: `${base}/03-memova-search-english-v8.png`,
          alt: "Memova Search on iPhone showing English results for “trip.”",
          width: 980,
          height: 2000,
          caption: "Memova · Prototype preview · Sample content",
        },
        {
          type: "paragraph",
          text: "[Memova](https://memova.ai/) lets you tap to record on Apple Watch, transcribe on your iPhone without a connection, and search by a few words you remember, such as a name or a place. Recordings and transcripts are saved on your phone by default, according to Memova’s [privacy policy](https://memova.ai/privacy/). Recording, on-device transcription, and offline search are free and need no account; see [Memova plans](https://memova.ai/#pro) for the rest. For more on tools that remember what people said, see [Personal AI Memory](https://memova.ai/journal/personal-ai-memory/).",
        },
      ],
    },
    {
      id: "respect",
      heading: "How do you keep notes about people respectfully?",
      blocks: [
        {
          type: "paragraph",
          text: "Remembering what someone told you is a kindness. Keeping a file on them without their knowledge is not. A few simple rules keep notes on the right side of that line:",
        },
        {
          type: "list",
          items: [
            "Write down what people chose to share with you, not things you overheard.",
            "Keep notes private, and do not pass personal details on without asking.",
            "Delete notes you no longer need.",
            "Ask before you record a conversation, and stop if the other person prefers you did not. Recording laws differ by country and state, and some places require everyone’s consent.",
          ],
        },
        {
          type: "note",
          text: "This is general information, not legal advice. If you are unsure whether you can record a conversation, check the rules where you are or ask a lawyer.",
        },
      ],
    },
    {
      id: "faq",
      heading: "Frequently Asked Questions",
      blocks: [
        {
          type: "paragraph",
          text: "**What is the fastest way to remember someone’s name?**",
        },
        {
          type: "paragraph",
          text: "Listen to it fully, say it back once in conversation, and use it again when you say goodbye.",
        },
        {
          type: "paragraph",
          text: "**Is it rude to ask for someone’s name again?**",
        },
        {
          type: "paragraph",
          text: "Not right away. Asking in the first minute is normal. The longer you wait, the more awkward it feels, so ask early.",
        },
        {
          type: "paragraph",
          text: "**How do I remember details about people I meet at work?**",
        },
        {
          type: "paragraph",
          text: "Write a three-line note soon after: who they are, one detail they shared, and any follow-up. Keep it where you will see it before you next talk to them.",
        },
        {
          type: "paragraph",
          text: "**Should I record conversations to remember them?**",
        },
        {
          type: "paragraph",
          text: "For a quick introduction, no. For a long conversation where the details matter, a recording can help, but ask the other person first.",
        },
        {
          type: "paragraph",
          text: "**Do I need an account to use Memova?**",
        },
        {
          type: "paragraph",
          text: "No. Recording, on-device transcription, and offline search work without a Memova account.",
        },
      ],
    },
  ],
  relatedUpdates: [
    {
      label: "Available today",
      title: "Download Memova for Apple Watch and iPhone",
      href: "https://apps.apple.com/us/app/memova-ai/id6796284954",
    },
  ],
};

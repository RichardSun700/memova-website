import type { JournalEntry } from "./journalEntries";

const base = "/journal/apple-watch-voice-journal";
const coverSrc = `${base}/43-apple-watch-voice-journal-cover.webp`;
const coverAlt = "An Apple Watch showing Memova Recording beside a full iPhone displaying the My Day Daily Recap summary.";

export const watchVoiceJournalArticle: JournalEntry = {
  slug: "apple-watch-voice-journal",
  week: "Product Notes",
  date: "Dec 4, 2026",
  isoDate: "2026-12-04",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "7 min read",
  title: "Apple Watch Voice Journal: How to Journal by Talking",
  summary:
    "If writing a journal never sticks, try speaking it. Here is how to keep a voice journal from your Apple Watch, with Apple’s own apps or a recording app, plus prompts and a simple way to look back.",
  seoTitle: "Apple Watch Voice Journal: How to Journal by Talking",
  metaDescription:
    "How to keep a voice journal on Apple Watch: record a short entry from your wrist, read it as text on iPhone, use simple prompts, and look back each week.",
  canonicalPath: "/journal/apple-watch-voice-journal/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the options described here. Details of Apple’s apps come from Apple’s support guides as of December 2026 and may change. Reddit examples are individual users’ experiences, not a survey. This article is not medical or legal advice.",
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
      text: "An Apple Watch voice journal is a journal you speak instead of write: you tap record on your wrist, talk for a minute or two about your day, and read it back later as text on your iPhone. It takes less effort than typing, and it works on a walk or at the end of the day when a pen feels like too much.",
    },
    {
      type: "paragraph",
      text: "You can do it with Apple’s own apps or with a recording app built for the Watch. Below we compare the options, give you a few prompts, and show how to look back so the entries do not just pile up.",
    },
  ],
  sections: [
    {
      id: "options",
      heading: "How can you keep a voice journal with Apple Watch?",
      blocks: [
        {
          type: "table",
          caption: "Three ways to keep a voice journal with Apple Watch and iPhone",
          headers: ["Option", "How you record", "What you get back"],
          rows: [
            [
              "Voice Memos",
              "Record on the Watch, then find it on iPhone",
              "An audio file, with a transcript on supported iPhones",
            ],
            [
              "Apple’s Journal app",
              "Record audio inside an entry on iPhone",
              "A journal entry with audio; transcription in English",
            ],
            [
              "A Watch recording app such as Memova",
              "Tap to start on the Watch; recording continues with the screen off",
              "A transcript on iPhone you can search, with optional daily recaps",
            ],
          ],
        },
        {
          type: "list",
          items: [
            "**Voice Memos.** The quickest built-in way to record from your wrist. We cover the steps in [Apple Watch Voice Memos: How to Record, Sync, and Transcribe](https://memova.ai/journal/apple-watch-voice-memos-guide/).",
            "**Apple’s Journal app.** Apple’s guide to [adding photos, audio, and more in Journal](https://support.apple.com/guide/iphone/add-formatting-photos-and-more-iph492ee70a8/ios) says you can record audio in an entry on iPhone and add the transcript to the entry. Audio transcription is available in English only, excluding the Singapore and India locales. Apple’s [Journal getting-started guide](https://support.apple.com/guide/iphone/get-started-iph0e5ca7dd3/ios) adds journaling suggestions, reflection prompts, search, and a lock with Face ID, Touch ID, or your passcode.",
            "**Memova.** [Memova](https://memova.ai/), an Apple Watch voice recorder, records on the Watch, transcribes on your iPhone even offline, and lets you search entries by the words you said.",
          ],
        },
      ],
    },
    {
      id: "steps",
      heading: "How do you start a voice journal on Apple Watch?",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Pick a regular moment.** The walk home, after dinner, or before bed. Tying it to something you already do can make it easier to keep going.",
            "**Choose one prompt.** Starting with a question beats staring at a blank recording. See the prompts below.",
            "**Tap record on your wrist and talk.** Keep it short. A minute or two is plenty on most days.",
            "**Say the date or the main topic first.** It makes entries easier to find later, even before a transcript exists.",
            "**Read it back once a week.** Skim the transcripts, and note anything you want to act on.",
          ],
        },
      ],
    },
    {
      id: "prompts",
      heading: "What should you say in a voice journal?",
      blocks: [
        {
          type: "paragraph",
          text: "Anything you would write, but a few starters help:",
        },
        {
          type: "list",
          items: [
            "What happened today that I want to remember?",
            "What is on my mind right now?",
            "Who did I talk to, and what did they say that stuck with me?",
            "What went well, and what would I do differently?",
            "What is one thing I want to do tomorrow?",
          ],
        },
        {
          type: "paragraph",
          text: "If you also use your Watch for quick ideas and reminders, keep those separate. We cover capturing ideas in [Apple Watch Voice Notes: 4 Ways to Capture Ideas from Your Wrist](https://memova.ai/journal/apple-watch-voice-notes/).",
        },
      ],
    },
    {
      id: "look-back",
      heading: "How do you look back on a voice journal?",
      blocks: [
        {
          type: "paragraph",
          text: "Audio is easy to record and hard to review. Listening back takes as long as the recording. Text fixes that: you can skim a week of entries in minutes and search for a word you remember.",
        },
        {
          type: "image",
          src: `${base}/44-voice-journal-week.webp`,
          alt: "Seven journal cards from Monday through Sunday, with two highlighted lines and a reminder to search for a remembered word.",
          width: 2000,
          height: 1250,
        },
        {
          type: "image",
          src: `${base}/03-search-your-entries.png`,
          alt: "Memova Search results on iPhone for the keyword “trip.”",
          width: 980,
          height: 2000,
          caption: "Memova · Prototype preview · Sample content",
        },
        {
          type: "list",
          items: [
            "**Search.** Apple’s Journal app lets you search entries by text or pick a date on a calendar. In Memova, you search transcripts by the words you said, even offline.",
            "**A weekly skim.** Read the week’s transcripts in one sitting and mark what matters.",
            "**A daily recap.** With optional cloud processing, Memova’s Daily recap, called My Day, shows a summary, highlights, feedback, and memories from your day, with the original words close at hand. Memova describes those memories as candidates you review before saving.",
          ],
        },
        {
          type: "image",
          src: `${base}/daily-recap-ready-english-v8.webp`,
          alt: "Memova on iPhone showing a Daily Recap ready notification with an illustrated recap card in an envelope.",
          width: 980,
          height: 2000,
          caption: "Memova · Prototype preview · Sample content",
        },
        {
          type: "image",
          src: `${base}/daily-recap-my-day-summary-english-v8.webp`,
          alt: "The My Day recap in Memova on iPhone, showing the daily summary and tabs for Moments, Feedback, and Memories.",
          width: 980,
          height: 2000,
          caption: "Memova · Prototype preview · Sample content",
        },
        {
          type: "paragraph",
          text: "If you want to go further and keep what people said, not just your own reflections, see [Personal AI Memory: Tools That Remember What People Said](https://memova.ai/journal/personal-ai-memory/).",
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people say about journaling by voice?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit discussions from the past two years show why people switch to speaking, and where it gets stuck. These are individual users describing their own experience, not a survey.",
        },
        {
          type: "list",
          items: [
            "**Speaking fits more moments.** In an [r/digitaljournaling thread about voice journaling instead of writing](https://www.reddit.com/r/digitaljournaling/comments/1n067d1/does_anyone_here_do_voice_journaling_instead_of/), commenters described recording while walking the dog or lying in bed, and one said arthritis made handwriting hard. One commenter mostly recorded when alone.",
            "**Audio is hard to search.** In an [r/Journaling thread on audio journaling](https://www.reddit.com/r/Journaling/comments/1nkwz3z/thoughts_on_audio_journaling/), people said they disliked hearing their own voice, and one thought it would be harder to go back and find things in recordings.",
            "**Search matters after recording.** In an [r/digitaljournaling thread about hating typing](https://www.reddit.com/r/digitaljournaling/comments/1rjq08d/does_anyone_else_hate_typing_their_journal/), the poster said voice memos helped preserve their train of thought when opening a typing app took too long. One commenter said they would only be interested if the recordings were turned into searchable text.",
            "**Not everyone wants AI to comment.** In an [r/digitaljournaling thread about audio journaling without AI](https://www.reddit.com/r/digitaljournaling/comments/1ilgqye/audio_journaling_without_ai/), the poster was happy for AI to transcribe but uncomfortable with it commenting on their day or telling them how to respond.",
          ],
        },
        {
          type: "paragraph",
          text: "The pattern is clear: speaking makes it easier to start, and text makes it possible to look back. Choose tools that let you decide how much AI is involved.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "How do you keep a voice journal private?",
      blocks: [
        {
          type: "paragraph",
          text: "A journal is personal, so check where the audio and text go before you start.",
        },
        {
          type: "list",
          items: [
            "**Lock it.** Apple says you can protect Journal with Face ID, Touch ID, or your passcode.",
            "**Know what is uploaded.** In Memova, recordings and transcripts are saved on your phone, on-device transcription works offline, and no account is needed. Original audio follows your cleanup setting and is retained for up to 30 days. Cloud processing is optional and only for content you authorize; it uses temporary processing and delivery rather than cloud content synchronization or backup. The [Memova privacy policy](https://memova.ai/privacy/) explains what happens to it.",
            "**Mind where you speak.** Talking into your wrist is audible to people nearby. Record somewhere you are comfortable being overheard, or keep sensitive entries for home.",
          ],
        },
        {
          type: "image",
          src: `${base}/10-where-your-audio-goes.webp`,
          alt: "Diagram of two audio paths: on-device, where you record, transcribe on your iPhone, and text stays on your phone; and cloud, where audio is uploaded, transcribed on a server, and text is sent back.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free in Memova. Daily recap uses optional cloud processing; see [Memova plans](https://memova.ai/#pro) for current Pro and trial availability. New to recording on the Watch? Start with [How to Record Audio and Conversations on Apple Watch](https://memova.ai/journal/how-to-record-audio-on-apple-watch/).",
        },
      ],
    },
    {
      id: "consent",
      heading: "What if other people are in your voice journal?",
      blocks: [
        {
          type: "paragraph",
          text: "A journal of your own voice raises few questions. If you record conversations with other people as part of your day, recording rules apply. In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions, and some states require everyone’s consent. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state. The simplest habit is to get everyone’s permission before you start recording.",
        },
        {
          type: "note",
          text: "This is general information, not legal advice. If a recording matters for work or a dispute, check the rules where you are or ask a lawyer.",
        },
      ],
    },
    {
      id: "faq",
      heading: "Frequently Asked Questions",
      blocks: [
        {
          type: "paragraph",
          text: "**Can I use Apple’s Journal app for voice entries?**",
        },
        {
          type: "paragraph",
          text: "Yes, on iPhone. Apple’s guide describes recording audio in an entry and adding the transcript, with transcription in English. To record from your wrist, use Voice Memos or a Watch recording app.",
        },
        {
          type: "paragraph",
          text: "**Is a voice journal as good as writing?**",
        },
        {
          type: "paragraph",
          text: "It is different. Speaking is faster and easier to do on the move; writing makes you slow down. The best journal is the one you keep doing, and some people mix both.",
        },
        {
          type: "paragraph",
          text: "**How long should a voice journal entry be?**",
        },
        {
          type: "paragraph",
          text: "As long as you like, but short entries are easier to keep up and to review. A minute or two is a good start.",
        },
        {
          type: "paragraph",
          text: "**Should I keep the audio or just the text?**",
        },
        {
          type: "paragraph",
          text: "Text is easier to search and skim. Audio keeps your tone of voice. Keep the audio for entries that matter to you, and check your app’s settings for how long it keeps recordings.",
        },
        {
          type: "paragraph",
          text: "**Do I need an account to keep a voice journal in Memova?**",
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

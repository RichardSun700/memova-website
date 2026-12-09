import type { JournalEntry } from "./journalEntries";

const base = "/journal/lifelogging-apple-watch";
const coverSrc = `${base}/55-lifelogging-apple-watch-cover.webp`;
const coverAlt = "Memova Recording on Apple Watch beside a timeline with symbols for morning, conversations, exercise, and evening.";

export const lifeloggingWatchArticle: JournalEntry = {
  slug: "lifelogging-apple-watch",
  week: "Product Notes",
  date: "Dec 9, 2026",
  isoDate: "2026-12-09",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "7 min read",
  title: "Life Logging with Apple Watch: Keep a Record of Your Days",
  summary:
    "Life logging means keeping a record of your days so you can look back on them. Your Apple Watch and iPhone already capture part of that. Here is what they keep, what they miss, and how to add the conversations that make up most of a day.",
  seoTitle: "Life Logging with Apple Watch: Keep a Record of Your Days",
  metaDescription:
    "Life logging with Apple Watch: what your Watch and iPhone already keep, how to add voice and conversations, and how to keep your record private.",
  canonicalPath: "/journal/lifelogging-apple-watch/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the tools described here. Apple details come from Apple’s own guides and battery page, checked on December 9, 2026. The only test of our own is one Memova battery check on an Apple Watch Series 12. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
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
      text: "Life logging is keeping a record of your days so you can look back on them later: where you went, what you did, and what was said. With an Apple Watch, part of that record already builds itself. With Journaling Suggestions enabled, your iPhone groups photos, outings, and workouts into moments you can write about, and Voice Memos on the Watch can capture a thought in a few seconds.",
    },
    {
      type: "paragraph",
      text: "What most life logs miss is the part of the day that happens in conversation. This guide covers what Apple’s built-in apps keep, where a lifelogging app that records audio fits, and how to keep the habit going without recording everything or everyone.",
    },
  ],
  sections: [
    {
      id: "what",
      heading: "What is life logging?",
      blocks: [
        {
          type: "paragraph",
          text: "A life log is any ongoing record of your own days. Some people keep it for memory, so a good week does not blur into the next one. Some keep it to notice patterns in sleep, mood, or work. Others want something to hand down to family. The method matters less than the habit: a record you actually look back on.",
        },
        {
          type: "paragraph",
          text: "Modern life logs usually mix several sources: photos, location, health and workout data, short notes, and sometimes audio. Each one keeps a different part of the day. Photos keep what you saw. Workouts keep what your body did. Words keep what you thought and what people said.",
        },
      ],
    },
    {
      id: "apple",
      heading: "What do Apple Watch and iPhone already log for you?",
      blocks: [
        {
          type: "paragraph",
          text: "Apple’s own apps cover more of a life log than many people realize. Here is what Apple’s guides describe, as of December 2026:",
        },
        {
          type: "image",
          src: "/journal/lifelogging-apple-watch/56-what-a-day-leaves-behind.webp",
          alt: "Three cards: photos keep what you saw, workouts keep what you did, and conversations keep what was said.",
          width: 2000,
          height: 1250,
        },
        {
          type: "table",
          caption: "Built-in Apple options for life logging, from Apple’s user guides",
          headers: ["What you want to keep", "Built-in option", "What it keeps"],
          rows: [
            ["Outings, photos, and workouts", "Journaling Suggestions in the Journal app on iPhone", "Grouped moments you can turn into a written entry"],
            ["A quick thought during the day", "Voice Memos on Apple Watch", "An audio recording that can sync to your iPhone, iPad, and Mac through iCloud"],
            ["The words in a recording", "Voice Memos transcription on a supported iPhone", "A transcript you can search by title or spoken words"],
            ["Longer conversations you want to find later", "Voice Memos with transcription on a supported iPhone", "Searchable individual recordings. A dedicated app can help organize conversations across your day."],
          ],
        },
        {
          type: "paragraph",
          text: "Apple’s [Journal guide](https://support.apple.com/guide/iphone/write-in-your-journal-iph9824e83ce/ios) says Journaling Suggestions group outings, photos, workouts, and more to help you remember and reflect. You can also touch and hold the Journal app on the Home Screen to start a new entry, add photos, or record audio. With Apple Intelligence on a supported iPhone, Journal can suggest writing prompts based on what you write.",
        },
        {
          type: "paragraph",
          text: "Apple’s [Voice Memos guide for Apple Watch](https://support.apple.com/guide/watch/voice-memos-apd441786282/watchos) describes the app as a way to record personal notes, with recordings syncing to devices signed in to the same Apple Account when Voice Memos is enabled in iCloud. On iPhone 12 or later, in supported languages and regions, Voice Memos can [transcribe a recording](https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios), and search finds recordings by words in the title or the transcript.",
        },
        {
          type: "paragraph",
          text: "If you mostly want to talk to yourself at the end of the day, a voice diary may be all you need. Our guide to [keeping a voice journal on Apple Watch](https://memova.ai/journal/apple-watch-voice-journal/) covers that habit.",
        },
      ],
    },
    {
      id: "audio",
      heading: "Why add conversations to a life log?",
      blocks: [
        {
          type: "paragraph",
          text: "Photos and workouts show where you were. They rarely show what you decided, what a friend recommended, or what your child said at dinner. Those moments happen in conversation, and they are the first to fade.",
        },
        {
          type: "image",
          src: "/journal/ai-second-brain/22-notes-vs-conversation-record.webp",
          alt: "Two columns compare notes you write, good for ideas and research, with a record of what was said, good for meetings and exact words.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Written notes are a summary in your own words, made after the fact. A recording keeps what was actually said. For a life log, that difference matters most when you later want the exact words: a name, a number, a promise, or a line you want to remember. We explain the same idea for knowledge work in [AI Second Brain: How to Build a Memory of What Actually Happened](https://memova.ai/journal/ai-second-brain/).",
        },
      ],
    },
    {
      id: "how",
      heading: "How do you start life logging with Apple Watch?",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Decide what you want to look back on.** A life log for memory needs different things than one for health or work. Pick one or two goals before you pick apps.",
            "**Let the automatic parts run.** Once enabled, Journaling Suggestions can surface moments from sources such as your photo library and workouts. Check them once a week instead of every day.",
            "**Record moments, not whole days at first.** Ask people first, then start a recording for a walk with a friend, a family dinner, or a planning session. Short, chosen recordings are easier to review and easier to explain to the people around you.",
            "**Plan for battery.** Apple’s [battery page](https://www.apple.com/watch/battery/) lists up to 24 hours for Apple Watch Series 12 in its mixed daily-use test, which is not a recording test. In one check [first reported in our AI conversation recorder guide](https://memova.ai/journal/ai-conversation-recorder-apple-watch/), a fully charged Series 12 still had 53% battery left after 12 hours of recording with Memova. That is a single result on one model. See [How Long Can Apple Watch Record?](https://memova.ai/journal/how-long-can-apple-watch-record/) for more.",
            "**Review on a schedule.** A life log is only useful if you open it. Ten minutes on Sunday to search the week or reread a few moments is enough to keep the habit alive.",
          ],
        },
      ],
    },
    {
      id: "memova",
      heading: "How does Memova keep a record of your day?",
      blocks: [
        {
          type: "paragraph",
          text: "[Memova](https://memova.ai/) is built around this idea: an Apple Watch voice recorder that remembers your day. Here is what its website and [privacy policy](https://memova.ai/privacy/) describe:",
        },
        {
          type: "list",
          items: [
            "**Record from the wrist.** Tap to start recording on Apple Watch. Recording can continue after the display turns off. You can also record on iPhone.",
            "**A timeline of your day.** When you authorize cloud AI, Memova can organize eligible transcripts into events on the Days timeline. You can open a moment, read a summary, and check the original words.",
            "**Offline transcription and search.** Transcribe and search on your iPhone without a connection, and find a conversation by a few words you remember.",
            "**An optional daily recap.** With authorized cloud processing, My Day offers a summary, highlights, communication feedback, and memories you review before saving.",
            "**Health context only if you allow it.** Memova can read heart rate and heart rate variability from Apple Health, only with your separate permission. Sending health measurements for cloud processing requires additional authorization.",
          ],
        },
        {
          type: "image",
          src: "/journal/lifelogging-apple-watch/01-memova-watch-recording-iphone-days-en.webp",
          alt: "Memova Recording on Apple Watch alongside the English iPhone Days timeline, using prototype sample content.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free and need no account. See [Memova plans](https://memova.ai/#pro) for what each plan includes.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "Where should a life log live?",
      blocks: [
        {
          type: "paragraph",
          text: "A life log is about as personal as data gets, so where it is stored matters as much as what it keeps. Ask three questions of any lifelogging app: where are recordings saved, is anything uploaded without you choosing it, and is your content used to train AI models.",
        },
        {
          type: "image",
          src: "/journal/offline-transcription-apps/10-where-your-audio-goes.webp",
          alt: "Diagram of two audio paths: on-device, where you record, transcribe on your iPhone, and text stays on your phone; and cloud, where audio is uploaded, transcribed on a server, and text is sent back.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "For Memova, the [privacy policy](https://memova.ai/privacy/) says recordings stay on your device by default and on-device transcription stays on your device. If you choose and authorize cloud transcription, Microsoft Azure processes the selected audio, and the uploaded copy is deleted as soon as transcription finishes. The app keeps your content on your device without cloud sync or backup. App-managed original recordings are kept for up to 30 days, depending on your cleanup setting. Copies you export are separate. Memova says it does not use your private recordings, transcripts, or generated content for advertising or to train general-purpose AI models.",
        },
        {
          type: "paragraph",
          text: "For a broader look at tools that remember what people said, see [Personal AI Memory](https://memova.ai/journal/personal-ai-memory/).",
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people say about life logging?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit threads from the past two years show why people keep a life log and why many stop. These are individual users describing their own experience, not a survey, and their product claims are not verified.",
        },
        {
          type: "list",
          items: [
            "**Too much to revisit.** In [r/Lifelogging](https://www.reddit.com/r/Lifelogging/comments/1sgxrks/is_lifelogging_just_too_much_effort_to_actually/), one person had hours of footage they rarely watched because it was spread across files and hard to search. Another kept only a few photos plus location history and looked back at them often.",
            "**Voices worth keeping.** In an [r/digitaljournaling thread about audio journals](https://www.reddit.com/r/digitaljournaling/comments/1uu20ds/do_you_keep_an_audio_journal/), a parent said recording instead of writing made the habit stick, and kept their children’s voices from when they were small. Years later, they search the recordings to check a memory.",
            "**Burnout from logging everything.** In [another r/digitaljournaling thread](https://www.reddit.com/r/digitaljournaling/comments/1vxh50p/does_anyone_else_document_basically_their_entire/), someone who had written about every day for six years said catching up had become exhausting. Replies suggested one line a day, a weekly review, or short timestamped notes that are easy to search.",
            "**Other people notice.** In [r/AiNoteTaker](https://www.reddit.com/r/AiNoteTaker/comments/1xghpzf/recorder_card_or_wearable_pendantwhich_one_do_you/), one user gave up an always-on recording pendant within a month because people kept asking whether they were being recorded. They switched to starting recordings by hand, after asking first.",
          ],
        },
        {
          type: "paragraph",
          text: "The pattern: life logs last when they are easy to search and light to keep up, and when the people around you know what you are recording.",
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record the people around you?",
      blocks: [
        {
          type: "paragraph",
          text: "Often, yes. A life log that includes audio also records other people, and they did not sign up for your project. Recording laws differ by country and state. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) explains how consent requirements vary by U.S. state. Some places require everyone in a conversation to agree, and workplaces, schools, and venues may have their own rules.",
        },
        {
          type: "list",
          items: [
            "Ask before you start recording, including when you are with family, friends, or coworkers you see often.",
            "Stop recording when someone asks, or when a conversation turns private.",
            "Keep recordings of other people for yourself, and do not share them without asking.",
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
          text: "**What is the best lifelogging app for Apple Watch?**",
        },
        {
          type: "paragraph",
          text: "It depends on what you want to keep. Apple’s Journal app on iPhone works well for photos, outings, and workouts. Voice Memos is built in for quick thoughts. If you want conversations with transcripts and search, a recording app such as Memova adds that.",
        },
        {
          type: "paragraph",
          text: "**Can Apple Watch record all day?**",
        },
        {
          type: "paragraph",
          text: "Apple does not publish a figure for all-day recording. In one check of our own, a fully charged Series 12 still had 53% battery after 12 hours of Memova recording. Test your own Watch before you rely on it.",
        },
        {
          type: "paragraph",
          text: "**Is life logging the same as journaling?**",
        },
        {
          type: "paragraph",
          text: "Not quite. A journal is something you write or say to yourself. A life log keeps a record of what happened, including things you would not think to write down.",
        },
        {
          type: "paragraph",
          text: "**Does a life log have to be private?**",
        },
        {
          type: "paragraph",
          text: "It should be private by default. Choose tools that save on your own device and let you decide what, if anything, is uploaded.",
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

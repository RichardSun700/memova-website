import type { JournalEntry } from "./journalEntries";

const base = "/journal/watchos-27-audio-features";
const coverSrc = `${base}/49-watchos-27-audio-features-cover.webp`;
const coverAlt =
  "An Apple Watch showing Memova Recording alongside the editorial labels Sounds, Songs, Rewind, and Recap.";

export const watchos27AudioFeaturesArticle: JournalEntry = {
  slug: "watchos-27-audio-features",
  week: "Product Notes",
  date: "Dec 7, 2026",
  isoDate: "2026-12-07",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "7 min read",
  title: "watchOS 27 Features: What’s New for Audio on Apple Watch",
  summary:
    "watchOS 27 adds a new group of audio features to Apple Watch: Sound Recognition, automatic Shazam, Live Rewind, and Siri Recap. Here is what each one does, which devices you need, and what still requires a recording app.",
  seoTitle: "watchOS 27 Features: What’s New for Audio on Apple Watch",
  metaDescription:
    "The watchOS 27 features that listen for you: Sound Recognition, Shazam, Live Rewind, and Siri Recap. What each does, what you need, and what it does not save.",
  canonicalPath: "/journal/watchos-27-audio-features/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is mentioned here as one way to keep recordings. Apple feature details come from Apple’s support pages, checked on December 7, 2026; Apple published its Audio Intelligence page on November 3, 2026. Apple lists Live Rewind and Siri Recap for watchOS 27.3 beta on eligible devices; availability depends on rollout and region, and details may change. Reddit examples are individual users’ experiences, not a survey.",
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
      text: "The biggest watchOS 27 features for audio are a set Apple calls Audio Intelligence: Sound Recognition, automatic Music Recognition with Shazam, Live Rewind, and Siri Recap. They use the Watch’s microphones to alert you to important sounds, name the song playing, show what was just said, and summarize your conversations. All four need Apple Watch Series 12 or Apple Watch Ultra 4.",
    },
    {
      type: "paragraph",
      text: "One thing they do not do is record. Apple says these features do not create audio recordings. Below is a one-paragraph guide to each, what you need, and where to go for the details.",
    },
  ],
  sections: [
    {
      id: "overview",
      heading: "What are the new watchOS 27 audio features?",
      blocks: [
        {
          type: "table",
          caption: "watchOS 27 audio features at a glance, from Apple’s support pages",
          headers: ["Feature", "What it does", "What you need"],
          rows: [
            ["Sound Recognition", "Alerts you to sounds like sirens, alarms, and doorbells", "Series 12 or Ultra 4, with iPhone 11 or later or iPhone SE (2nd generation or later)"],
            ["Music Recognition with Shazam", "Shows the song playing nearby in the Smart Stack", "Series 12 or Ultra 4, with iPhone 11 or later or iPhone SE (2nd generation or later)"],
            ["Live Rewind", "Shows the last 15 seconds of speech as text", "Series 12 or Ultra 4, a supported iPhone, and watchOS 27.3 beta"],
            ["Siri Recap", "Writes short summaries of your conversations", "Series 12 or Ultra 4, a supported iPhone, and watchOS 27.3 beta"],
          ],
        },
        {
          type: "image",
          src: `${base}/50-listen-catch-remember.webp`,
          alt: "Four cards explain Sound Recognition, Shazam, Live Rewind, and Siri Recap, and note that none keeps an audio recording.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Apple describes all four on its page [About Audio Intelligence features on Apple Watch Series 12 and Apple Watch Ultra 4](https://support.apple.com/en-us/148354). Each one is opt-in.",
        },
      ],
    },
    {
      id: "listen",
      heading: "What do Sound Recognition and Shazam do on Apple Watch?",
      blocks: [
        {
          type: "list",
          items: [
            "**Sound Recognition** listens for important sounds, such as sirens, alarms, and doorbells, and notifies you, even when your iPhone is not with you. Apple notes it is especially useful for people who are deaf or hard of hearing. Turn it on in the Settings app on iPhone: Accessibility, then Sound & Name Recognition, then Sound Recognition, then “Detect using Apple Watch.”",
            "**Music Recognition with Shazam** detects the song playing in the background and shows the title and artist in the Smart Stack, without tapping a widget. On Apple Watch, open Settings, tap Smart Stack, and turn on Music Detection. Apple says only an acoustic signature of the song is sent to Shazam, not the audio.",
          ],
        },
      ],
    },
    {
      id: "live-rewind",
      heading: "What is Live Rewind in watchOS 27?",
      blocks: [
        {
          type: "paragraph",
          text: "Live Rewind shows what was said in the last 15 seconds as a text snippet when you double-press the Digital Crown. You can ask Siri about the snippet or save it to the Siri app. Apple says it only works when you double-press, does not keep transcribing in the background, and runs on your Watch and iPhone. A chime plays and an animation appears on the screen so people nearby know it is on. Unless you save it or tap “Ask Siri,” the snippet disappears about 30 seconds after the display dims.",
        },
        {
          type: "image",
          src: `${base}/24-what-each-one-keeps.webp`,
          alt: "Live Rewind keeps a short text snippet, while a voice recorder keeps replayable audio.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "To turn it on, open the Watch app on iPhone, tap Siri, tap Live Rewind, and turn on “Double Click Digital Crown.” For how it compares with keeping a recording, see [Apple Watch Live Rewind vs. a Voice Recorder: What Gets Saved?](https://memova.ai/journal/live-rewind-vs-voice-recorder-app/)",
        },
      ],
    },
    {
      id: "siri-recap",
      heading: "What is Siri Recap in watchOS 27?",
      blocks: [
        {
          type: "paragraph",
          text: "Siri Recap takes notes on your conversations during the day and creates short, high-level summaries you can look at later. Apple says it does not produce a transcript and does not identify who said what. You choose when it runs: on a schedule by time or place, or by turning it on and off in Control Center. Summaries live in the Recaps tab of the Siri app, where you can view, edit, delete, or export them to apps such as Notes and Journal. You can set them to delete automatically after up to 7 days unless you save them.",
        },
        {
          type: "image",
          src: `${base}/07-siri-recap-summary-vs-recording.webp`,
          alt: "Siri Recap summary compared with original audio and a searchable transcript.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "We go deeper in three articles: what a summary leaves out in [Apple Watch Live Rewind and Siri Recap: A Summary Is Only the Beginning](https://memova.ai/journal/apple-watch-live-rewind-siri-recap/), the full device list in [Siri Recap Supported Devices: Which Apple Watch and iPhone Work?](https://memova.ai/journal/siri-recap-supported-devices/), and fixes in [Siri Recap Not Working? Common Reasons and What to Try](https://memova.ai/journal/siri-recap-not-working/).",
        },
      ],
    },
    {
      id: "requirements",
      heading: "Which devices get the watchOS 27 audio features?",
      blocks: [
        {
          type: "paragraph",
          text: "All four features need Apple Watch Series 12 or Apple Watch Ultra 4. The iPhone you pair it with matters too:",
        },
        {
          type: "list",
          items: [
            "**Sound Recognition and Shazam:** iPhone 11 or later, or iPhone SE (2nd generation or later), with iOS 27.",
            "**Live Rewind and Siri Recap:** Apple lists iPhone 16, iPhone 16 Plus, iPhone 16 Pro, iPhone 16 Pro Max, iPhone 17, iPhone 17e, iPhone 17 Pro, iPhone 17 Pro Max, iPhone Air, iPhone 18 Pro, iPhone 18 Pro Max, and iPhone Duo. They also need Apple Intelligence and Siri AI (Beta).",
            "**Availability:** Apple lists Live Rewind and Siri Recap for watchOS 27.3 beta, in English first; availability depends on rollout and region. They are not available for users under 18, will not initially be available in the EU, and are not available in China. Apple also says features that rely on server-side models, including these two, have daily usage limits.",
          ],
        },
        {
          type: "paragraph",
          text: "If your Watch is older, see [How to Get Rewind Features on an Older Apple Watch](https://memova.ai/journal/rewind-on-an-older-apple-watch/).",
        },
      ],
    },
    {
      id: "siri",
      heading: "What else changed in watchOS 27 for Siri and calls?",
      blocks: [
        {
          type: "paragraph",
          text: "Apple’s [What’s new in watchOS 27](https://support.apple.com/guide/watch/whats-new-in-watchos-27-apdb93ea3872/watchos) page lists a few related changes:",
        },
        {
          type: "list",
          items: [
            "**Siri AI (Beta)**, a conversational assistant powered by Apple Intelligence, with a new Siri app where you can view and continue previous conversations.",
            "**Call Context**, which can surface relevant information from your apps when you call a business, such as a confirmation code from Mail when you call an airline.",
            "**A Siri Modular watch face** for quick requests to Siri.",
          ],
        },
        {
          type: "paragraph",
          text: "Siri AI is a separate feature from Siri Recap. Remembering what you said to Siri is not the same as summarizing the conversations around you.",
        },
      ],
    },
    {
      id: "recording",
      heading: "Do the watchOS 27 audio features record conversations?",
      blocks: [
        {
          type: "paragraph",
          text: "No. Apple says Audio Intelligence features do not create audio recordings, and there is no recording to share or replay. Live Rewind keeps text of the last 15 seconds only if you save it or ask Siri about it. Siri Recap keeps a summary, not a transcript.",
        },
        {
          type: "image",
          src: `${base}/01-watch-recording.webp`,
          alt: "Memova Recording on Apple Watch alongside the English iPhone Days view.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "If you need the exact words, the audio, or a full transcript, you still need a recording app. Apple’s Voice Memos records on the Watch. [Memova](https://memova.ai/), an Apple Watch voice recorder, lets you tap to start recording on the Watch, then continue recording with the screen off, transcribes on your iPhone, even offline, and lets you search what was said. It works without an account. Recording, on-device transcription, and offline search are free; daily recaps use optional cloud processing (see [Memova plans](https://memova.ai/#pro) for current Pro and trial availability). The [Memova privacy policy](https://memova.ai/privacy/) explains what stays on your phone.",
        },
      ],
    },
    {
      id: "reddit",
      heading: "What are early users saying about the watchOS 27 audio features?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit threads from September to November 2026 show mixed early impressions. These are individual users describing their own experience, not a survey, and their claims are not verified.",
        },
        {
          type: "list",
          items: [
            "**Finding a detail later.** In an [r/AppleWatch thread praising Siri Recap](https://www.reddit.com/r/AppleWatch/comments/1xxu1yx/ok_siri_recap_is_a_game_changer/), the poster said they found a flight detail and a store name by searching their summaries. They also said the summaries did not show who said what.",
            "**Summaries can pick up the wrong things.** In an [r/AppleWatch thread about off-topic summaries](https://www.reddit.com/r/AppleWatch/comments/1y1d6k7/siri_recap_is_all_over_the_place_i_was_checking/), the poster found summaries of conversations they were not part of, and others said TV audio got in while real conversations were missed. One person said theirs worked well.",
            "**Live Rewind on demand.** In an [r/apple discussion of a hands-on review](https://www.reddit.com/r/apple/comments/1xo6wxk/hands_on_siri_recaps_live_rewind_are/), one commenter who tried Siri Recap for a day was uneasy about how much it summarized, and preferred Live Rewind because they choose when to use it.",
            "**Device confusion.** In an [r/AppleWatch thread about iPhone 15 Pro support](https://www.reddit.com/r/AppleWatch/comments/1wfo3rr/where_have_the_15_pros_gone/), people were surprised that their iPhone was not on the list for Live Rewind and Siri Recap.",
          ],
        },
        {
          type: "paragraph",
          text: "Apple itself notes that summaries and snippets may be incomplete or inaccurate, and suggests confirming important details with the people involved.",
        },
      ],
    },
    {
      id: "consent",
      heading: "Should you tell people when these features are on?",
      blocks: [
        {
          type: "paragraph",
          text: "Apple asks you to be mindful of the people around you where conversations may be private or sensitive. Apple describes a chime and an on-screen animation for Live Rewind, but it does not describe a similar signal to people nearby when Siri Recap is on. If you record a conversation with an app instead, recording laws apply. In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions, and some states require everyone’s consent. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state. The simplest habit is to tell people and get their permission before you start recording.",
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
          text: "**Which Apple Watch models get the new audio features in watchOS 27?**",
        },
        {
          type: "paragraph",
          text: "Apple Watch Series 12 and Apple Watch Ultra 4. Apple does not list older models for these four features.",
        },
        {
          type: "paragraph",
          text: "**Are Live Rewind and Siri Recap available now?**",
        },
        {
          type: "paragraph",
          text: "Apple lists them for watchOS 27.3 beta on eligible devices, in English first and not initially in the EU. Availability depends on rollout and region; check Apple’s page for the current status.",
        },
        {
          type: "paragraph",
          text: "**Does Siri Recap save audio?**",
        },
        {
          type: "paragraph",
          text: "No. Apple says no audio is recorded or stored. Siri Recap keeps a short summary, which you can save or let delete automatically.",
        },
        {
          type: "paragraph",
          text: "**Does Live Rewind work all the time?**",
        },
        {
          type: "paragraph",
          text: "No. It only works when you double-press the Digital Crown, and it shows the last 15 seconds of speech.",
        },
        {
          type: "paragraph",
          text: "**How can I keep a full recording on Apple Watch?**",
        },
        {
          type: "paragraph",
          text: "Use Voice Memos or a recording app. Memova records on the Watch and transcribes on your iPhone, without an account.",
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

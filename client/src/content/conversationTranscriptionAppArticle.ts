import type { JournalEntry } from "./journalEntries";

const coverSrc = "/journal/conversation-transcription-app/27-conversation-transcription-cover.webp";
const coverAlt = "Three color-coded speaker markers around a blue table converge on an Apple Watch beside a paper transcript with matching speaker labels.";

export const conversationTranscriptionAppArticle: JournalEntry = {
  slug: "conversation-transcription-app",
  week: "Product Notes",
  date: "Dec 1, 2026",
  isoDate: "2026-12-01",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "8 min read",
  title: "Best Conversation Transcription Apps for In-Person Talks",
  summary:
    "Many transcription tools are built for video calls. For a conversation across a table, what matters is whether the app can tell speakers apart, whether you can record without opening a laptop, and where the audio goes.",
  seoTitle: "Conversation Transcription Apps for In-Person Talks",
  metaDescription:
    "Compare conversation transcription apps for in-person talks: which say they label speakers, which record from a phone or watch, and where audio goes.",
  canonicalPath: "/journal/conversation-transcription-app/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the five apps compared here. Details for other apps come from their own websites and help pages as of December 2026 and may change. We did not run accuracy tests. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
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
      text: "A good conversation transcription app for in-person talks does three things a meeting bot does not have to: it records from a device you already carry, it copes with several people in one room, and it tells you where the audio goes afterward. Many apps that rank for this search are built for Zoom, Teams, and Google Meet. That is a different job.",
    },
    {
      type: "paragraph",
      text: "This guide compares five apps you can use across a table, in a classroom, or on a walk: Apple’s Voice Memos, Just Press Record, Otter, Notta, and Memova, an Apple Watch voice recorder. Each description comes from the app’s own pages, so you can check the source before you choose.",
    },
  ],
  sections: [
    {
      id: "compare",
      heading: "Which conversation transcription apps work in person?",
      blocks: [
        {
          type: "table",
          caption: "Five apps for transcribing in-person conversations, based on each app’s own pages",
          headers: ["App", "Telling speakers apart", "Recording without a laptop"],
          rows: [
            [
              "Voice Memos (Apple)",
              "Apple’s transcription guide does not mention speaker labels",
              "Records on iPhone or Apple Watch; transcripts appear on iPhone 12 or later in supported languages",
            ],
            [
              "Just Press Record",
              "Its website does not mention speaker labels",
              "Records on Apple Watch, even without your iPhone nearby; transcribe after the recording reaches your iPhone",
            ],
            [
              "Otter",
              "Lists speaker recognition among its features",
              "Its iOS and Android apps record in-person meetings",
            ],
            [
              "Notta",
              "Supports speaker labels on all plans; availability depends on the recording method and language",
              "Its mobile app records in-person conversations; an optional clip-on device attaches to your phone",
            ],
            [
              "Memova",
              "Optional My Voice uses on-device voiceprint matching to help identify your own speech",
              "Records on Apple Watch or iPhone; transcribes and searches offline on iPhone",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "If you mostly need clean labels for every person in a meeting, start with an app that names speakers in the transcript. If you mostly need to catch a conversation without setting anything up, start with what is already on your wrist or in your pocket.",
        },
      ],
    },
    {
      id: "what-matters",
      heading: "What matters when you transcribe a conversation in person?",
      blocks: [
        {
          type: "image",
          src: "/journal/conversation-transcription-app/28-in-person-transcription-checklist.webp",
          alt: "Checklist for choosing an in-person transcription app: speaker labels, microphone placement, no setup, where audio goes, and search.",
          width: 2000,
          height: 1250,
        },
        {
          type: "list",
          items: [
            "**Speaker labels.** A transcript of three people is hard to use if every line looks the same. Check whether the app labels speakers, and whether you can rename them afterward.",
            "**Where the microphone is.** A phone face down at one end of a table hears the nearest voice best. Put the device between speakers, or close to the person whose words matter most.",
            "**No setup.** In person, there is no calendar invite for a bot to join. The app you can start in two taps is the one you will actually use.",
            "**Where the audio goes.** Some apps transcribe in the cloud, some on your device, some let you choose. If the conversation is sensitive, read the privacy page before you record.",
            "**Finding it later.** A transcript only helps if you can search it. Check whether search covers the words in the transcript, not just recording titles.",
          ],
        },
        {
          type: "paragraph",
          text: "If keeping audio on your device is your first concern, our guide to [offline transcription apps for iPhone and Apple Watch](https://memova.ai/journal/offline-transcription-apps/) goes deeper on that question.",
        },
      ],
    },
    {
      id: "app-details",
      heading: "What does each app say it can do?",
      blocks: [
        {
          type: "paragraph",
          text: "**Voice Memos.** Apple’s built-in app records on Apple Watch, and recordings sync to devices signed in to the same Apple Account with Voice Memos enabled in iCloud, according to Apple’s [Voice Memos guide for Apple Watch](https://support.apple.com/guide/watch/voice-memos-apd441786282/watchos) and [iCloud syncing guide](https://support.apple.com/guide/iphone/keep-recordings-up-to-date-iph38b91c7af/ios). On iPhone, Apple’s [transcription guide](https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios) says you can watch the transcript live while recording or view it afterward, on iPhone 12 or later in English, Spanish, Portuguese, Italian, French, German, Japanese, Korean, and Simplified and Traditional Chinese, though not in every country or region. You can search titles and transcripts. The guide does not mention speaker labels. For the full walkthrough, see our [Apple Watch Voice Memos guide](https://memova.ai/journal/apple-watch-voice-memos-guide/).",
        },
        {
          type: "paragraph",
          text: "**Just Press Record.** Its [website](https://www.openplanetsoftware.com/just-press-record/) says the Apple Watch app records even when your iPhone is not around, offers unlimited recording time, and can record in the background. Recordings transfer to your iPhone automatically, where they can be transcribed and synced through iCloud. The page does not mention speaker labels.",
        },
        {
          type: "paragraph",
          text: "**Otter.** Otter’s [homepage](https://otter.ai/) lists live transcription in multiple languages and speaker recognition, plus summaries and action items. Its [apps page](https://otter.ai/apps) says the iOS and Android apps record both in-person and virtual meetings. Much of Otter’s feature list is built around calls, such as a bot that joins Zoom, Google Meet, and Microsoft Teams, and a desktop app.",
        },
        {
          type: "paragraph",
          text: "**Notta.** Notta’s [homepage](https://www.notta.ai/en) says you can record in-person conversations through its iPhone and Android app. Its [help center](https://support.notta.ai/hc/en-us/articles/4403163792027-Does-Notta-support-speaker-identification) says numbered speaker labels are available on all plans. Live microphone recording supports them in Japanese, and file uploads support them in all transcription languages when enabled. The free plan has limits on minutes and transcript length. Notta also sells Notta Memo, a device that attaches to the back of a phone and syncs recordings to your Notta account.",
        },
        {
          type: "paragraph",
          text: "**Memova.** Memova’s [homepage](https://memova.ai/) says you can record on Apple Watch or iPhone, transcribe and search offline on iPhone, and use the app without an account. Cloud transcription is optional and needs your permission. Its [privacy policy](https://memova.ai/privacy/) describes optional My Voice, which uses on-device voiceprint matching to help identify your own speech. Voiceprint models are not uploaded.",
        },
      ],
    },
    {
      id: "phone-watch-device",
      heading: "Should you record on a phone, a watch, or a separate device?",
      blocks: [
        {
          type: "image",
          src: "/journal/conversation-transcription-app/13-dedicated-recorder-vs-apple-watch.webp",
          alt: "Comparison card: a dedicated recorder has its own battery for long sessions, while an Apple Watch app is already on your wrist and quick to start.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "A phone on the table is the easiest way to give the microphone a clear view of everyone. A watch is the easiest way to start recording when a conversation begins unexpectedly, such as in a hallway or over coffee. A dedicated recorder has its own battery, but it is one more thing to carry and charge.",
        },
        {
          type: "paragraph",
          text: "If you are deciding whether to buy an AI recorder at all, see [AI Conversation Recorder: Do You Need One If You Have an Apple Watch?](https://memova.ai/journal/ai-conversation-recorder-apple-watch/). For a broader comparison of wrist recorders, see [Best Voice Recorder for Apple Watch](https://memova.ai/journal/best-voice-recorder-for-apple-watch/).",
        },
      ],
    },
    {
      id: "what-people-say",
      heading: "What do people say about transcribing in-person conversations?",
      blocks: [
        {
          type: "paragraph",
          text: "In Reddit threads from the past two years, people asked how to transcribe conversations in a room rather than on a call. These are individual experiences, not a survey, but the same problems kept coming up.",
        },
        {
          type: "list",
          items: [
            "**Lines get assigned to the wrong person.** In an [r/AiNoteTaker thread](https://www.reddit.com/r/AiNoteTaker/comments/1x8zqxm/any_good_ai_note_takers_for_in_person_meetings/), someone whose meetings are usually three or four people at a table said one-on-one transcripts were fine, but with more people many sentences went to the wrong speaker, so they had to listen back. One reply suggested testing a short recording in the real room, with interruptions, before choosing an app.",
            "**The phone becomes something you manage.** A writer interviewing a band in [r/Journalism](https://www.reddit.com/r/Journalism/comments/1lm82yw/for_those_who_interview_people_do_you_use_a_voice/) described holding the phone between two people on a bench and turning it toward whoever was speaking, and wished they could put it away during the interview.",
            "**Long conversations on a small budget.** In [r/disability](https://www.reddit.com/r/disability/comments/1ih8gk4/best_free_app_for_transcribing/), a person whose doctor appointments often run over an hour wanted a free way to record, with the doctor’s permission, and read the conversation later instead of writing during it.",
            "**Built-in apps are good enough for some.** In an [r/Professors thread](https://www.reddit.com/r/Professors/comments/1q0nv62/transcription_of_lectures/) about transcribing a semester of lectures, two commenters said they record with iPhone Voice Memos, while others raised accuracy, classroom noise, and microphone placement when walking around.",
          ],
        },
        {
          type: "paragraph",
          text: "The pattern: the hard part in person is rarely starting the transcript. It is getting clean audio from several voices and fixing who said what afterward. Test any app with a short conversation in the room you will use it in, with everyone’s permission.",
        },
      ],
    },
    {
      id: "memova-steps",
      heading: "How do you transcribe an in-person conversation with Memova?",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Install Memova on your iPhone and Apple Watch. You do not need an account.",
            "Before you record, tell the other participants and get their permission. Then begin recording on your Apple Watch or iPhone.",
            "On your iPhone, transcribe the recording on your device. If you want cloud transcription instead, select the recording and give permission.",
            "Search a few remembered words to find the passage later, even offline.",
          ],
        },
        {
          type: "image",
          src: "/journal/conversation-transcription-app/01-memova-watch-recording-iphone-days-en.webp",
          alt: "Memova recording on an Apple Watch next to an iPhone showing the day’s recorded conversations.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "According to Memova’s homepage, recording, on-device transcription, and offline search are free. For cloud transcription allowances, see [Memova plans](https://memova.ai/#pro) or check in the app. For the full recording walkthrough, see [How to Record Audio and Conversations on Apple Watch](https://memova.ai/journal/how-to-record-audio-on-apple-watch/), and for what happens after the recording reaches your iPhone, see [Apple Watch Transcription Apps](https://memova.ai/journal/apple-watch-transcription-app/).",
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record an in-person conversation?",
      blocks: [
        {
          type: "paragraph",
          text: "Often, yes. Recording a conversation captures other people’s words, and the rules depend on where you are.",
        },
        {
          type: "paragraph",
          text: "In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions. Some states require consent from everyone involved. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state, and other countries have their own rules. Ask everyone for permission before you start, keep the device visible, and stop if anyone objects.",
        },
        {
          type: "note",
          text: "This is general information, not legal advice. If a recording matters for work, health care, or a dispute, check the rules where you are or ask a lawyer.",
        },
      ],
    },
    {
      id: "faq",
      heading: "Frequently Asked Questions",
      blocks: [
        {
          type: "paragraph",
          text: "**Which conversation transcription app labels who is speaking?**",
        },
        {
          type: "paragraph",
          text: "Of the apps here, Otter lists speaker recognition and Notta documents numbered speaker labels, with availability depending on how the audio is captured and the language. Apple’s Voice Memos guide and the Just Press Record website do not mention speaker labels. Memova’s privacy policy describes optional My Voice for identifying your own speech on your device.",
        },
        {
          type: "paragraph",
          text: "**Can I transcribe an in-person conversation without an internet connection?**",
        },
        {
          type: "paragraph",
          text: "Some apps can. Memova says it records, transcribes, and searches offline on iPhone. Cloud-based services need a connection to transcribe. Check each app’s help pages if you often record somewhere without signal.",
        },
        {
          type: "paragraph",
          text: "**Is Otter good for in-person meetings?**",
        },
        {
          type: "paragraph",
          text: "Otter says its iOS and Android apps record in-person meetings, and it lists speaker recognition. Much of its feature set is designed around video calls, so try it on a real conversation before you rely on it.",
        },
        {
          type: "paragraph",
          text: "**Do I need a laptop to transcribe a conversation?**",
        },
        {
          type: "paragraph",
          text: "No. Every app in this guide records from a phone, and Voice Memos, Just Press Record, and Memova can also record on Apple Watch.",
        },
        {
          type: "paragraph",
          text: "**Is there a free conversation transcription app?**",
        },
        {
          type: "paragraph",
          text: "Voice Memos is built into iPhone and Apple Watch. Otter’s homepage invites you to start for free, and Notta’s FAQ describes a free plan with limits on minutes and transcript length. Memova’s homepage says recording, on-device transcription, and offline search are free; see [Memova plans](https://memova.ai/#pro) for cloud features.",
        },
        {
          type: "paragraph",
          text: "**How is this different from transcribing a Zoom call?**",
        },
        {
          type: "paragraph",
          text: "On a call, an app can capture audio directly from the computer or send a bot into the meeting. In person, the app depends on a microphone in the room, so where you put the device matters, and the app has to separate voices from a single recording.",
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

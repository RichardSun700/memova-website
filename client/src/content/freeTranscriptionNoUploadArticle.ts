import type { JournalEntry } from "./journalEntries";

const base = "/journal/free-ai-transcription-without-uploading";
const coverSrc = `${base}/31-free-transcription-no-upload-cover.webp`;
const coverAlt = "A phone with a conceptual waveform and lines of text, with a crossed-out cloud above it.";

export const freeTranscriptionNoUploadArticle: JournalEntry = {
  slug: "free-ai-transcription-without-uploading",
  week: "Product Notes",
  date: "Dec 2, 2026",
  isoDate: "2026-12-02",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "8 min read",
  title: "Free AI Audio Transcription on iPhone, Without Uploading Your Audio",
  summary:
    "Many free transcription tools ask you to upload a file. This guide is for the opposite: turning speech into text on your iPhone, for free, with the audio staying on your phone. Here is what each option says about cost and where your audio goes.",
  seoTitle: "Free AI Audio Transcription on iPhone Without Uploading",
  metaDescription:
    "Free AI audio transcription on iPhone without uploading your audio: built-in Apple options, on-device apps, and how to check where your recording goes.",
  canonicalPath: "/journal/free-ai-transcription-without-uploading/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the options described here. Details for other apps come from their own pages as of December 2026 and may change. We did not test transcription accuracy. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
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
      text: "Free AI audio transcription often means a website where you upload a file and get text back. If that is what you want, this guide is not for you. It covers the other case: turning speech into text on your iPhone, for free, without sending the recording to a website.",
    },
    {
      type: "paragraph",
      text: "That matters when the audio is an interview, a doctor’s appointment, or a meeting your employer would rather keep in-house. Below are the free options on iPhone, what each one says about where your audio goes, and how to check an app yourself.",
    },
  ],
  sections: [
    {
      id: "compare",
      heading: "Which free transcription options keep audio on your iPhone?",
      blocks: [
        {
          type: "table",
          caption: "Transcription options on iPhone, based on each option’s own pages",
          headers: ["Option", "Cost", "Where the audio is processed"],
          rows: [
            [
              "Voice Memos transcripts (Apple)",
              "Built in on iPhone 12 or later, in supported languages",
              "Apple’s guide does not say",
            ],
            [
              "Notes audio recordings (Apple)",
              "Built in on iPhone 12 or later, in supported languages",
              "Apple’s guide does not say",
            ],
            [
              "Memova",
              "Recording, on-device transcription, and offline search are free",
              "On your iPhone by default; cloud transcription only if you choose it",
            ],
            [
              "Aiko",
              "One-time purchase after a 14-day free trial, so not free long term",
              "On your device; its site says audio is never uploaded",
            ],
            [
              "Upload websites",
              "Varies by site",
              "On the service’s servers, since you upload the file",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Apple’s options are free and already on your phone, but Apple’s guides do not say whether transcription happens on the iPhone or on Apple’s servers. If you need an app that states its audio stays on the device, choose one that says so on its own pages.",
        },
      ],
    },
    {
      id: "why-local",
      heading: "Why transcribe without uploading?",
      blocks: [
        {
          type: "image",
          src: `${base}/10-where-your-audio-goes.webp`,
          alt: "Diagram of two paths: on-device, you record and transcribe on your iPhone and the text stays on your phone; in the cloud, the audio is uploaded, transcribed on a server, and the text is sent back.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "When you upload a recording, a copy of it leaves your phone, and the service’s retention and privacy rules decide what happens next. That may be fine for a podcast clip. It is a bigger question for an interview where you promised confidentiality, a medical conversation, or a work meeting covered by company policy.",
        },
        {
          type: "paragraph",
          text: "Keep in mind that the audio is only one part. If you transcribe on your phone and then paste the transcript into a chatbot to summarize it, the text leaves your phone at that step. Decide where each part, audio, transcript, and summary, is allowed to go. For a deeper comparison of offline apps, see [Best Offline Transcription Apps for iPhone and Apple Watch](https://memova.ai/journal/offline-transcription-apps/).",
        },
      ],
    },
    {
      id: "apple",
      heading: "How do you transcribe for free with Apple’s built-in apps?",
      blocks: [
        {
          type: "paragraph",
          text: "**Voice Memos.** Apple’s [transcription guide](https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios) says you can watch a transcript appear while recording or view it afterward, then copy part or all of it. You can search for words in titles and transcripts. Transcription works on iPhone 12 or later in English, Spanish, Portuguese, Italian, French, German, Japanese, Korean, and Simplified and Traditional Chinese, and is not available in every country or region. With Voice Memos enabled in iCloud, recordings made on Apple Watch can sync to your iPhone, where you can view the transcript. See our [Apple Watch Voice Memos guide](https://memova.ai/journal/apple-watch-voice-memos-guide/) for the full walkthrough.",
        },
        {
          type: "paragraph",
          text: "**Notes.** Apple’s [Notes guide](https://support.apple.com/guide/iphone/record-and-transcribe-audio-iphbe11247b5/ios) says you can record audio inside a note and see a live transcript. Afterward, you can tap the text to jump to that point in the audio, search the transcript, or add it to the note. On iPhones that support Apple Intelligence, Notes can also summarize the recording. Apple notes that deleting the audio also deletes the transcript. Apple lists iPhone 12 or later and requires a supported device language for transcription.",
        },
        {
          type: "paragraph",
          text: "Neither guide says where transcriptions or summaries are processed. If that matters for your recording, check Apple’s privacy information or choose an app that states it.",
        },
      ],
    },
    {
      id: "memova",
      heading: "How do you transcribe on your iPhone with Memova?",
      blocks: [
        {
          type: "paragraph",
          text: "Memova’s [homepage](https://memova.ai/) says recording, on-device transcription, and offline search are free, and the app works without an account. Recordings and transcripts stay on your phone by default. If you choose and authorize cloud transcription for a recording, the selected audio is sent to Microsoft Azure for processing. The uploaded copy is deleted as soon as transcription completes, according to Memova’s [privacy policy](https://memova.ai/privacy/).",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Install Memova on your iPhone. You can also install it on Apple Watch to record from your wrist.",
            "Record on your iPhone or Apple Watch.",
            "Transcribe the recording on your iPhone. Choose on-device transcription to keep the audio on your device.",
            "Search a few remembered words to find the passage later, even offline.",
          ],
        },
        {
          type: "image",
          src: `${base}/11-memova-offline-search-iphone.webp`,
          alt: "Memova search on iPhone with a flight icon beside the offline headline, shown as sample content.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Optional cloud text AI uses the transcript text and context you authorize for the task. Memova does not provide cloud synchronization or backup of app content. Any copies you export are managed separately. For cloud features and their allowances, see [Memova plans](https://memova.ai/#pro) or check in the app. If you record on Apple Watch, [Apple Watch Transcription Apps](https://memova.ai/journal/apple-watch-transcription-app/) explains how a wrist recording becomes text.",
        },
      ],
    },
    {
      id: "aiko",
      heading: "What if you are willing to pay once?",
      blocks: [
        {
          type: "paragraph",
          text: "[Aiko](https://sindresorhus.com/aiko) is not free, but it is a clear example of an app that states its processing location. Its site says transcription runs on your device using OpenAI’s Whisper model, your audio is never uploaded, and it supports audio in 100 languages, with quality varying by language. It is a one-time purchase after a 14-day free trial and requires iOS 26.6 or later. Some users remember Aiko as free; it is not anymore, so check before you rely on it.",
        },
      ],
    },
    {
      id: "what-people-say",
      heading: "What do people say about free transcription without uploading?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit threads from the past two years show why people look for this, and where they get stuck. These are individual experiences, not a survey.",
        },
        {
          type: "list",
          items: [
            "**Free apps do not always stay free.** In [r/ios](https://www.reddit.com/r/ios/comments/1hm20wh/is_there_any_free_offline_transcribe_app/), someone who remembered Aiko as free looked for a replacement after it started charging. Others pointed to Apple Notes, but the poster could not find the feature at first and then found their older iPhone did not qualify.",
            "**The text step can break the promise.** A popular [r/productivity post](https://www.reddit.com/r/productivity/comments/1hubw0g/stop_taking_meeting_notes_use_ios_181_voice_memos/) suggested transcribing meetings in Voice Memos and pasting the text into ChatGPT for a summary. Several commenters said that would send confidential work content to an outside service or break their company’s rules, and one reminded others to get attendees’ consent.",
            "**Free minutes run out fast.** A student in [r/ufl](https://www.reddit.com/r/ufl/comments/1mrha05/looking_for_a_free_ai_transcription_app_or/) wanted to transcribe full lectures and said the tools they found either capped recording time or put transcription behind a paid plan.",
            "**Privacy is the reason, not just price.** In [r/privacy](https://www.reddit.com/r/privacy/comments/1uou946/is_there_such_a_thing_as_a_live_transcription/), a person who takes notes by talking asked for a tool that would not hand their voice and thoughts to an unknown service. Most suggestions were for computers rather than iPhone.",
          ],
        },
        {
          type: "paragraph",
          text: "The pattern: people want three things at once, free, private, and long enough for a real lecture or meeting. Check all three before you commit to an app.",
        },
      ],
    },
    {
      id: "check",
      heading: "How can you check whether an app uploads your audio?",
      blocks: [
        {
          type: "image",
          src: `${base}/32-check-before-you-transcribe.webp`,
          alt: "Checklist for whether an app uploads your audio: its own words, model download, Airplane Mode test, what free means, and where the text goes.",
          width: 2000,
          height: 1250,
        },
        {
          type: "list",
          items: [
            "**Read the app’s own words.** Look for a plain statement such as “on your device” or “never uploaded” on its website or privacy policy. Vague phrases like “secure” do not tell you where processing happens.",
            "**Separate a model download from an upload.** Some apps download a speech model once. That is data coming to your phone, not your audio leaving it.",
            "**Try it with Airplane Mode on.** Make sure Wi-Fi is off, then record a short test and transcribe it without a connection.",
            "**Check what “free” means.** Free can mean built in, a monthly allowance, or a trial. Look for limits on minutes, recording length, and export.",
            "**Follow the text, too.** Find out where transcripts and summaries are stored, and whether any sync or AI step sends them elsewhere.",
          ],
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record and transcribe someone?",
      blocks: [
        {
          type: "paragraph",
          text: "Often, yes. Transcribing on your own phone does not change the rules for recording other people.",
        },
        {
          type: "paragraph",
          text: "In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions. Some states require consent from everyone involved. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state, and other countries have their own rules. The simplest habit is to say you are recording and stop if anyone objects.",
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
          text: "**Is iPhone transcription free?**",
        },
        {
          type: "paragraph",
          text: "Yes. Voice Memos and Notes can transcribe recordings at no extra cost on iPhone 12 or later, in supported languages and regions.",
        },
        {
          type: "paragraph",
          text: "**Does Voice Memos upload my audio to transcribe it?**",
        },
        {
          type: "paragraph",
          text: "Apple’s transcription guide does not say where the transcription is processed. Separately, [Voice Memos recordings can sync through iCloud](https://support.apple.com/guide/iphone/keep-recordings-up-to-date-iph38b91c7af/ios) if you turn that setting on. If you need a written statement that audio stays on the device, use an app that makes one.",
        },
        {
          type: "paragraph",
          text: "**Can I transcribe audio offline on iPhone for free?**",
        },
        {
          type: "paragraph",
          text: "Memova says its on-device transcription and offline search are free and work without a connection. Test any app with Airplane Mode on and Wi-Fi off to confirm.",
        },
        {
          type: "paragraph",
          text: "**Is there a free transcription app with no time limit?**",
        },
        {
          type: "paragraph",
          text: "Free plans often limit minutes per month or recording length. [Notta’s free plan](https://www.notta.ai/en/pricing), for example, limits both monthly transcription minutes and the length of each recording it transcribes. Read each app’s plan page, and look for limits on export as well.",
        },
        {
          type: "paragraph",
          text: "**Can I transcribe an existing audio file without uploading it?**",
        },
        {
          type: "paragraph",
          text: "Aiko says it transcribes files on your device, after a free trial. Upload websites, by design, send the file to their servers.",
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

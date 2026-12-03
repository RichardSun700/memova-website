import type { JournalEntry } from "./journalEntries";

const base = "/journal/personal-knowledge-base-from-conversations";
const coverSrc = `${base}/37-conversation-knowledge-base-cover.webp`;
const coverAlt = "Paper speech bubble, long transcript, and short note arranged in order, with a link back to the transcript.";

export const personalKnowledgeBaseArticle: JournalEntry = {
  slug: "personal-knowledge-base-from-conversations",
  week: "Product Notes",
  date: "Dec 3, 2026",
  isoDate: "2026-12-03",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "9 min read",
  title: "How to Build a Personal Knowledge Base From Your Conversations",
  summary:
    "Most personal knowledge bases are built from what you read. This guide shows how to build one from what you say and hear: which conversations to capture, how to turn a transcript into a note, and how to keep it findable.",
  seoTitle: "How to Build a Personal Knowledge Base From Conversations",
  metaDescription:
    "How to build a personal knowledge base from meetings, talks, and voice notes: capture, transcribe, write short notes, and link back to the source.",
  canonicalPath: "/journal/personal-knowledge-base-from-conversations/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and we use it here as one example of the capture step. Details for other tools come from their makers’ own pages as of December 2026 and may change. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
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
      text: "To build a personal knowledge base from your conversations, capture the conversations that matter, turn them into searchable transcripts, then write a short note for each one with the decision, idea, or detail worth keeping and a link back to the source. The transcript is your raw material. The short note is your knowledge.",
    },
    {
      type: "paragraph",
      text: "Most guides to building a personal knowledge base start with books, articles, and highlights. But much of what you learn arrives out loud: a decision in a meeting, a tip from a colleague, an idea you talk through on a walk. This guide covers that second source, step by step, with the mistakes people describe when they try it.",
    },
  ],
  sections: [
    {
      id: "what-is-it",
      heading: "What is a personal knowledge base?",
      blocks: [
        {
          type: "paragraph",
          text: "Wikipedia’s entry on the [personal knowledge base](https://en.wikipedia.org/wiki/Personal_knowledge_base) defines it as an electronic tool an individual uses to express, capture, and later retrieve personal knowledge. It adds an important distinction: a personal knowledge base is mainly the distilled knowledge you extract from sources, not a collection of the sources themselves.",
        },
        {
          type: "paragraph",
          text: "That distinction matters for conversations. A folder of 50 transcripts is a pile of sources. It becomes a knowledge base when you pull out what you learned and make it easy to find again.",
        },
      ],
    },
    {
      id: "why-conversations",
      heading: "Why build a personal knowledge base from conversations?",
      blocks: [
        {
          type: "paragraph",
          text: "Because what you read is already written down, and what you hear usually is not. Tiago Forte’s [overview of Building a Second Brain](https://fortelabs.com/blog/basboverview/) lists meeting notes and action items from calls among the material worth keeping, and includes audio and voice transcription apps among capture tools.",
        },
        {
          type: "table",
          caption: "Building from reading compared with building from conversations",
          headers: ["Question", "Built from reading", "Built from conversations"],
          rows: [
            [
              "Where does it start?",
              "Books, articles, highlights, and documents",
              "Meetings, calls, talks, and your own voice notes",
            ],
            [
              "Is the source already organized?",
              "Usually, the author structured it",
              "Rarely, ideas and decisions come out in any order",
            ],
            [
              "What is the hard part?",
              "Choosing what to highlight",
              "Capturing it at all, then condensing a long transcript",
            ],
            [
              "Who else is involved?",
              "Mostly no one",
              "Other people’s words, so consent matters",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "If you are deciding whether you need a record of conversations at all, start with [AI Second Brain for Conversations: How to Find What Was Said](https://memova.ai/journal/ai-second-brain/). This guide assumes you do, and focuses on how to build it.",
        },
      ],
    },
    {
      id: "what-you-need",
      heading: "What do you need to build one?",
      blocks: [
        {
          type: "paragraph",
          text: "Four pieces, which can be separate apps or one app plus your usual notes tool:",
        },
        {
          type: "table",
          caption: "The pieces of a conversation-based knowledge base",
          headers: ["Piece", "What it does", "Examples"],
          rows: [
            [
              "Recorder",
              "Captures the conversation with little effort",
              "A phone or Apple Watch app, or a wearable",
            ],
            [
              "Transcript",
              "Turns speech into text you can read and search",
              "On-device or cloud transcription",
            ],
            [
              "Search",
              "Finds the conversation from a few words you remember",
              "Search in your recorder or notes app",
            ],
            [
              "Notes home",
              "Holds the short, distilled notes and links them",
              "Apple Notes, Notion, Obsidian, or similar",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "On iPhone, Apple’s Notes app can already cover several pieces. Apple’s guide to [recording and transcribing audio in Notes](https://support.apple.com/guide/iphone/record-and-transcribe-audio-iphbe11247b5/ios) explains how to search a transcript, tap text to play the audio at that point, and add the transcript to a note. Apple notes that deleting the audio recording also deletes the transcript.",
        },
      ],
    },
    {
      id: "steps",
      heading: "How to build a personal knowledge base from conversations, step by step",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Pick the conversations worth keeping.** Start small: recurring meetings, one-to-ones, interviews, or talks where decisions and explanations come up. Your own voice notes count too.",
            "**Ask before you record.** Tell people why you want to record and get permission before you start. See the consent section below.",
            "**Record with as little friction as possible.** The best recorder is the one you will actually start. A watch or phone you already carry helps.",
            "**Transcribe soon after.** A transcript makes the conversation searchable. On-device transcription keeps the audio on your phone.",
            "**Write a short note while it is fresh.** A few lines: what was decided, what you learned, what is still open. Link it to the transcript or note the date and time.",
            "**File it where you will look.** Give it a clear title, the date, and the people or project involved, so you can find it by any of them.",
            "**Move action items out.** Put tasks in your to-do list with the owner and date that were actually agreed.",
            "**Prune.** Delete recordings and transcripts you no longer need, especially ones with other people’s private details.",
          ],
        },
        {
          type: "image",
          src: `${base}/02-conversation-transcript.webp`,
          alt: "The English Memova prototype on iPhone showing the transcript for an Apple Watch recording.",
          caption: "Memova · Prototype preview · Sample content",
          width: 980,
          height: 2000,
        },
      ],
    },
    {
      id: "transcript-to-note",
      heading: "How do you turn a transcript into a knowledge base note?",
      blocks: [
        {
          type: "paragraph",
          text: "Do not paste the whole transcript into your knowledge base and call it done. Write a short note that points back to it. A simple template:",
        },
        {
          type: "list",
          items: [
            "**Title:** the topic or decision, in words you would search for later.",
            "**When and who:** date, time, and who was there.",
            "**Key points:** the decision, the explanation, or the detail worth keeping.",
            "**Exact words:** one or two quotes, checked against the audio or transcript.",
            "**Open questions:** what was left unresolved, to raise next time.",
            "**Source:** where the full transcript lives, so you can check the context.",
          ],
        },
        {
          type: "image",
          src: `${base}/38-transcript-to-note.webp`,
          alt: "A long transcript with two highlighted lines is distilled into a short note with a decision, key point, exact words, open question, and link back to the transcript.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "If you use AI to tidy or summarize a transcript, compare the result with the original. Summaries can drop the condition attached to a decision or shorten what someone actually said.",
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people run into when they try this?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit discussions from the past two years show a few common sticking points. These are individual users describing their own experience, not a survey.",
        },
        {
          type: "list",
          items: [
            "**Transcripts pile up.** In an [r/productivity thread about 50+ meeting transcripts](https://www.reddit.com/r/productivity/comments/1ksi2rh/after_recording_every_work_meeting_for_2_months/), the poster said the archive became hard to manage after a few dozen, and answers across meetings were still hard to pull together. Commenters suggested moving action items to a task list right away and trying a small batch of the most important meetings first.",
            "**Full text or short notes?** In an [r/PKMS thread asking whether conversations are the missing part of a knowledge system](https://www.reddit.com/r/PKMS/comments/1uneyhk/does_anyone_else_treat_conversations_as_the/), one commenter felt a long transcript just swaps listening again for reading again, while another argued that a summary written in advance can miss the offhand explanation you later need. The poster leaned toward a few lines of notes, keeping the source to check wording.",
            "**AI can shorten more than you asked.** In an [r/ObsidianMD thread on turning voice capture into notes](https://www.reddit.com/r/ObsidianMD/comments/1ndc0jq/workflows_for_capturing_voice_and_transcribing_to/), one user said a chatbot shortened the text even when asked only to proofread it.",
            "**When you cannot record, record yourself.** In an [r/ADHD thread about remembering in-person meetings](https://www.reddit.com/r/ADHD/comments/1utffit/how_to_retain_information_from_meetings_when_you/), where recording was not allowed, commenters described jotting down only key dates and decisions, then recording a quick voice recap in their own words right after.",
          ],
        },
        {
          type: "paragraph",
          text: "The common thread is to keep the knowledge base small and checkable: short notes you can find, with the original close by when the wording matters.",
        },
      ],
    },
    {
      id: "memova",
      heading: "How to build it with Apple Watch and Memova",
      blocks: [
        {
          type: "paragraph",
          text: "Memova, an Apple Watch voice recorder, handles the capture, transcript, and search pieces. Your notes app stays the home for the distilled notes.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Install Memova** from the App Store on your iPhone and Apple Watch. No Memova account is needed to use the app.",
            "**Record on your wrist.** Tap to start a recording on the Watch. It can continue after the display turns off. You can also record on iPhone.",
            "**Transcribe on iPhone.** On-device transcription works offline, and transcripts are saved on your phone.",
            "**Search later.** Type a few words you remember to find the conversation and when it happened, even offline.",
            "**Write your note.** Copy the key lines into your notes app with the date, so you can find the original in Memova when you need the context.",
          ],
        },
        {
          type: "image",
          src: "/journal/offline-transcription-apps/11-memova-offline-search-iphone.webp",
          alt: "Memova search on iPhone with a flight icon beside the offline headline.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free. Optional cloud features such as Daily Recap and Meeting Outcomes use Microsoft Azure to process the transcript text and context you authorize. Meeting Outcomes helps pull out decisions, owners, and next steps. If you authorize cloud transcription, the uploaded audio is deleted as soon as transcription finishes. Cloud task content and results are deleted as soon as results download to your phone and are held for at most 24 hours.",
        },
        {
          type: "paragraph",
          text: "The app stores its content on your phone without cloud sync or backup. You can set when Memova clears app-managed original recordings, up to 30 days. Transcripts and exported copies are outside that audio limit. See the [Memova privacy policy](https://memova.ai/privacy/) and [Memova plans](https://memova.ai/#pro).",
        },
        {
          type: "paragraph",
          text: "If you have not recorded on your Watch before, start with [How to Record Audio and Conversations on Apple Watch](https://memova.ai/journal/how-to-record-audio-on-apple-watch/). To compare transcription options that keep audio on your phone, see [Best Offline Transcription Apps for iPhone and Apple Watch](https://memova.ai/journal/offline-transcription-apps/). More about Memova is on the [Memova home page](https://memova.ai/).",
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record conversations for your knowledge base?",
      blocks: [
        {
          type: "paragraph",
          text: "Often, yes. A knowledge base built from conversations holds other people’s words, so recording rules apply, even if the notes are only for you.",
        },
        {
          type: "paragraph",
          text: "In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions. Some states require consent from everyone involved. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state, and other countries have their own rules. The simplest habit is to say you are recording, keep the device visible, and stop if anyone objects.",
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
          text: "**What is the best app for a personal knowledge base?**",
        },
        {
          type: "paragraph",
          text: "The one you will keep using. A common setup is a notes app such as Apple Notes, Notion, or Obsidian for the distilled notes, and a separate recorder for conversations.",
        },
        {
          type: "paragraph",
          text: "**Should I keep full transcripts in my knowledge base?**",
        },
        {
          type: "paragraph",
          text: "Keep them somewhere searchable, but put short notes in the knowledge base itself. Link the note to the transcript so you can check the exact words when you need them.",
        },
        {
          type: "paragraph",
          text: "**How do I start building a personal knowledge base if I have no system yet?**",
        },
        {
          type: "paragraph",
          text: "Pick one recurring conversation, such as a weekly meeting, and write a short note after each one for a month. Add more sources once that habit sticks.",
        },
        {
          type: "paragraph",
          text: "**Can AI organize my conversation notes for me?**",
        },
        {
          type: "paragraph",
          text: "AI can transcribe, summarize, and suggest tags, but it can leave things out or get them wrong. Check anything you plan to rely on against the original.",
        },
        {
          type: "paragraph",
          text: "**What if I am not allowed to record a meeting?**",
        },
        {
          type: "paragraph",
          text: "Take brief notes of dates and decisions, then record a short voice recap in your own words right after. That recording contains only your voice.",
        },
        {
          type: "paragraph",
          text: "**Is a conversation-based knowledge base private?**",
        },
        {
          type: "paragraph",
          text: "That depends on where the audio and text are stored. In Memova, recordings and transcripts are saved on your phone, and cloud processing happens only when you choose it. Check the privacy policy of any tool you use.",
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

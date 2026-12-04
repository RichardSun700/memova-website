import type { JournalEntry } from "./journalEntries";

const base = "/journal/in-person-meeting-notes-apple-watch";
const coverSrc = `${base}/39-in-person-meeting-notes-cover.webp`;
const coverAlt = "A meeting table with no laptop, with an Apple Watch showing Memova Recording beside a paper checklist.";

export const inPersonMeetingNotesArticle: JournalEntry = {
  slug: "in-person-meeting-notes-apple-watch",
  week: "Product Notes",
  date: "Dec 4, 2026",
  isoDate: "2026-12-04",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "8 min read",
  title: "Automatic Meeting Notes for In-Person Meetings (No Laptop)",
  summary:
    "Many AI note-takers join video calls. For a face-to-face meeting, start recording on the phone or Apple Watch you already carry, then let AI draft the notes afterward.",
  seoTitle: "Automatic Meeting Notes for In-Person Meetings (No Laptop)",
  metaDescription:
    "How to get automatic meeting notes from in-person meetings without a laptop: record on your phone or Apple Watch, transcribe, and check action items.",
  canonicalPath: "/journal/in-person-meeting-notes-apple-watch/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the options described here. Details for other tools come from their makers’ own pages as of December 2026 and may change. The battery figure is a single check of our own, not a lab test. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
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
      text: "To get automatic meeting notes from an in-person meeting, ask for permission and start recording on a device in the room, such as your phone on the table or an Apple Watch on your wrist. After the meeting, let an app transcribe the audio and draft the notes. Check the decisions and action items against the transcript before you send them.",
    },
    {
      type: "paragraph",
      text: "The catch is that many AI note-takers are designed for video calls: they join Zoom, Google Meet, or Microsoft Teams as a participant. In a meeting room, a client’s office, or a walk between buildings, there is no call to join. This guide covers the face-to-face case only, with no laptop open.",
    },
  ],
  sections: [
    {
      id: "why-different",
      heading: "Why don’t online note-takers work for in-person meetings?",
      blocks: [
        {
          type: "paragraph",
          text: "They work by being part of the call. Otter’s [apps page](https://otter.ai/apps), for example, says its OtterPilot will auto-join Zoom, Google Meet, and Microsoft Teams meetings to record audio and write notes. For in-person meetings, Otter points to its iOS and Android apps instead.",
        },
        {
          type: "paragraph",
          text: "That is the general rule: for a face-to-face meeting, something in the room has to hear it. The questions are which device, how close it sits to the people talking, and whether everyone knows it is recording.",
        },
      ],
    },
    {
      id: "options",
      heading: "What are your options for recording an in-person meeting?",
      blocks: [
        {
          type: "table",
          caption: "Ways to capture an in-person meeting without a laptop",
          headers: ["Option", "How it captures", "Good to know"],
          rows: [
            [
              "Phone app on the table",
              "Records from the middle of the table",
              "Otter’s mobile app and Apple’s Voice Memos both record in person",
            ],
            [
              "Apple Watch app",
              "Records from your wrist, phone stays in your pocket",
              "Works when you are walking or standing; stay near the people speaking",
            ],
            [
              "Dedicated recorder",
              "A separate device clipped on or set down",
              "Another device to charge and carry; check what its plan includes",
            ],
            [
              "Pen and paper",
              "Your own notes as the meeting goes",
              "No transcript, but nothing to set up or explain",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "On iPhone, Apple’s guide to [Voice Memos transcription](https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios) says audio transcription is available on iPhone 12 or later in supported languages, and that you can search transcripts and copy them into another document. With Apple Intelligence on supported models, Writing Tools can summarize a transcript.",
        },
        {
          type: "image",
          src: `${base}/13-dedicated-recorder-vs-apple-watch.webp`,
          alt: "Comparison card asking whether to carry a dedicated recorder or use the Watch you wear: a recorder has its own battery, a Watch app is already on your wrist.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "If you are weighing a separate device, we compare the two approaches in [AI Conversation Recorder: Do You Need One If You Wear an Apple Watch?](https://memova.ai/journal/ai-conversation-recorder-apple-watch/).",
        },
      ],
    },
    {
      id: "steps",
      heading: "How to get automatic meeting notes from an in-person meeting",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Before: ask for permission to record.** Mention it in the invite or at the start, explain what the notes are for, and get permission before you begin.",
            "**Before: check the device.** Make sure it is charged and has space, and that recording starts with one tap.",
            "**During: keep the mic close.** Put the phone in the middle of the table, or keep your wrist near the conversation. Distance and background noise can make a transcript less accurate.",
            "**During: say the key points out loud.** A quick “so we agreed…” at the end of each topic gives the transcript, and any summary, a clear sentence to find.",
            "**After: transcribe and draft.** Let the app transcribe, then generate or write a short summary.",
            "**After: check before you send.** Compare every decision, owner, and deadline with the transcript. Fix names the transcript misheard.",
            "**After: send and file.** Share the notes with attendees, move tasks to your to-do list, and delete what you do not need to keep.",
          ],
        },
        {
          type: "image",
          src: `${base}/02-meeting-transcript.webp`,
          alt: "Memova on iPhone showing an English sample conversation transcript.",
          width: 980,
          height: 2000,
          caption: "Memova · Prototype preview · Sample content",
        },
      ],
    },
    {
      id: "good-notes",
      heading: "What should automatic meeting notes include?",
      blocks: [
        {
          type: "paragraph",
          text: "Whatever tool writes the draft, useful notes answer the same questions:",
        },
        {
          type: "table",
          caption: "What to check in meeting notes before sending them",
          headers: ["Part", "What it answers", "What to check"],
          rows: [
            [
              "Decisions",
              "What did we agree?",
              "Any condition attached, such as “if the budget is approved”",
            ],
            [
              "Action items",
              "Who does what, by when?",
              "Only owners and dates that were actually agreed",
            ],
            [
              "Open questions",
              "What is still undecided?",
              "That nothing unresolved is written as settled",
            ],
            [
              "Key details",
              "Numbers, names, dates",
              "Spelling and figures against the transcript",
            ],
          ],
        },
        {
          type: "image",
          src: `${base}/40-meeting-notes-checklist.webp`,
          alt: "A checklist for verifying decisions, agreed owners and dates, open questions, and names and numbers before sending meeting notes.",
          width: 2000,
          height: 1250,
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people say about recording in-person meetings?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit discussions from the past two years show the practical snags. These are individual users describing their own experience, not a survey.",
        },
        {
          type: "list",
          items: [
            "**A laptop gets in the way.** In an [r/productivity thread about in-person meeting notes without a laptop](https://www.reddit.com/r/productivity/comments/1sah46y/my_current_setup_for_inperson_meeting_notes/), the poster said typing notes made them miss cues in the conversation. They found a phone on the table awkward and noted that a clip-on recorder can be covered by a jacket. Several commenters kept pen and paper for the key points.",
            "**Speaker labels are hard in one room.** In an [r/MicrosoftTeams thread about transcribing in-person interviews](https://www.reddit.com/r/MicrosoftTeams/comments/1ow2p9x/simple_setup_for_transcribing_inperson_meetings/), the poster asked how to get Teams to label the interviewer and candidate separately when both were in the same room.",
            "**Noise and echo cost words.** In an [r/NoteTaking thread on meeting transcription](https://www.reddit.com/r/NoteTaking/comments/1qcjcsz/meeting_notesfull_transcription_assistance/), the poster said keyboard noise and room echo caused transcripts to miss large parts of in-person meetings, and some rooms had no central table for a mic.",
            "**Ask, then follow up fast.** In an [r/sales thread about notes at a coffee meeting](https://www.reddit.com/r/sales/comments/1tato5a/day_28_of_30_the_email_worked_and_we_met_for/), one commenter asked before recording and offered the client a copy. Another recommended writing up risks, owners, deadlines, and promised follow-ups right after leaving, while it was fresh.",
          ],
        },
        {
          type: "paragraph",
          text: "The lesson is to test your setup in a real room, keep a few handwritten points, and treat automatic notes as a draft to check.",
        },
      ],
    },
    {
      id: "memova",
      heading: "How to take in-person meeting notes with Apple Watch and Memova",
      blocks: [
        {
          type: "paragraph",
          text: "Memova, an Apple Watch voice recorder, is built for the no-laptop case: you start recording on your wrist and keep your phone away.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Install Memova** from the App Store on your iPhone and Apple Watch. No account is needed.",
            "**Tap to record on the Watch** as the meeting starts. Recording continues with the screen off.",
            "**Transcribe on your iPhone** after the meeting. On-device transcription works offline.",
            "**Search later** for a few words you remember to find the moment it was said.",
            "**Get meeting outcomes** from optional cloud AI processing. Review the suggested decisions, owners, and next steps against the transcript.",
          ],
        },
        {
          type: "image",
          src: `${base}/04-apple-watch-recording-methods.webp`,
          alt: "Diagram comparing three ways to record on Apple Watch: Voice Memos keeps audio, Live Rewind and Siri Recap keep text only, and a recording app keeps audio with a searchable transcript.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "Will the battery last a day of meetings? Apple does not publish a figure for continuous recording. In [one check of our own](https://memova.ai/journal/how-long-can-apple-watch-record/), an Apple Watch Series 12 that started fully charged still had 53% battery after 12 hours of recording with Memova. That is a single check, and results vary with model, battery health, and settings.",
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free. Meeting outcomes uses optional cloud AI processing of transcript text you authorize. Free users get one full day of cloud AI processing, and Pro includes unlimited cloud AI processing. Microsoft Azure processes the selected text. Task content and results are deleted from the cloud when the results download to your phone or at the end of the temporary window of up to 24 hours. If you separately choose cloud transcription, the uploaded audio is deleted immediately when transcription completes. See the [Memova privacy policy](https://memova.ai/privacy/) and [Memova plans](https://memova.ai/#pro), or learn more on the [Memova home page](https://memova.ai/).",
        },
        {
          type: "paragraph",
          text: "New to recording on the Watch? Start with [How to Record Audio and Conversations on Apple Watch](https://memova.ai/journal/how-to-record-audio-on-apple-watch/), or compare apps in [Best Voice Recorder for Apple Watch](https://memova.ai/journal/best-voice-recorder-for-apple-watch/).",
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record an in-person meeting?",
      blocks: [
        {
          type: "paragraph",
          text: "Often, yes, and in a room it is easy to forget that a watch or phone is listening. Workplaces and clients may also have their own recording policies.",
        },
        {
          type: "paragraph",
          text: "In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions. Some states require consent from everyone involved. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state, and other countries have their own rules. Ask for permission before recording, keep the device visible, and follow the rules that apply where you are.",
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
          text: "**Can Otter take notes for in-person meetings?**",
        },
        {
          type: "paragraph",
          text: "Otter says its iOS and Android apps can record in-person meetings. Its automatic meeting bot is for Zoom, Google Meet, and Microsoft Teams calls.",
        },
        {
          type: "paragraph",
          text: "**Is an AI meeting recorder accurate in a noisy room?**",
        },
        {
          type: "paragraph",
          text: "Less so than in a quiet one. Keep the mic close to the people speaking, avoid loud spaces when you can, and check names and numbers in the transcript.",
        },
        {
          type: "paragraph",
          text: "**Can I record a meeting with my Apple Watch?**",
        },
        {
          type: "paragraph",
          text: "Yes. Voice Memos records on the Watch, and recording apps such as Memova record on the Watch and transcribe on your iPhone.",
        },
        {
          type: "paragraph",
          text: "**Do I still need to take notes by hand?**",
        },
        {
          type: "paragraph",
          text: "Not word for word. A few handwritten points, such as decisions and your own tasks, make it faster to check the automatic notes afterward.",
        },
        {
          type: "paragraph",
          text: "**What if someone does not want to be recorded?**",
        },
        {
          type: "paragraph",
          text: "Stop recording. Take brief notes instead, and record a short voice recap in your own words after the meeting.",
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

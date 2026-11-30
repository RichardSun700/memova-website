import type { JournalEntry } from "./journalEntries";

export const aiSecondBrainArticle: JournalEntry = {
  slug: "ai-second-brain",
  week: "Product Notes",
  date: "Nov 30, 2026",
  isoDate: "2026-11-30",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "8 min read",
  title: "AI Second Brain for Conversations: How to Find What Was Said",
  summary:
    "Most second brains are built from notes you write. That works for ideas, but not for what someone actually said in a meeting or a passing conversation. Here is how the two approaches differ, and how to build the second kind.",
  seoTitle: "AI Second Brain for Conversations: How to Find What Was Said",
  metaDescription:
    "An AI second brain usually starts with notes you write. Learn when you need a record of what was actually said, and how to build one you can check.",
  canonicalPath: "/journal/ai-second-brain/",
  cover: {
    src: "/journal/ai-second-brain/21-ai-second-brain-cover.webp",
    alt: "Illustration of a note card in front of a transcript card with a small waveform, connected by a line.",
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and we describe it here as one way to build a conversation-based second brain. Product details come from Memova’s website, privacy policy, and App Store listing as of November 2026. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
  intro: [
    {
      type: "image",
      src: "/journal/ai-second-brain/21-ai-second-brain-cover.webp",
      alt: "Illustration of a note card in front of a transcript card with a small waveform, connected by a line.",
      width: 2000,
      height: 1250,
    },
    {
      type: "paragraph",
      text: "An AI second brain is a digital place where you keep what you learn and use AI to search, summarize, and connect it. Most are built from notes you write or save yourself. That is ideal for ideas and research. It cannot hold what you never wrote down, such as the exact words someone used in a meeting or a detail mentioned in passing.",
    },
    {
      type: "paragraph",
      text: "A second kind of second brain starts from what was actually said: recordings and transcripts of the conversations you choose to capture. Neither replaces the other. Below, we explain how they differ, why many people find note-based systems hard to keep up, and how to build a conversation-based memory you can check against the original words.",
    },
  ],
  sections: [
    {
      id: "what-is",
      heading: "What is an AI second brain?",
      blocks: [
        {
          type: "paragraph",
          text: "One widely used definition comes from Tiago Forte. In his [introduction to Building a Second Brain](https://fortelabs.com/blog/basboverview/), he describes it as an external, centralized digital repository for the things you learn and the sources they come from. His method has four steps: Capture, Organize, Distill, and Express. He argues that “our brains are for having ideas, not storing them.”",
        },
        {
          type: "paragraph",
          text: "Forte suggests keeping everything in a notetaking app such as Evernote, Microsoft OneNote, Notion, Apple Notes, or Obsidian. Among the capture tools he lists are audio and voice transcription apps that turn spoken words into text.",
        },
        {
          type: "paragraph",
          text: "An AI second brain adds a layer on top: you can ask questions of your notes, get summaries, or have related items surfaced for you. The quality of the answers still depends on what went in.",
        },
      ],
    },
    {
      id: "two-kinds",
      heading: "How is a record of what happened different from notes?",
      blocks: [
        {
          type: "paragraph",
          text: "A note is what you decided mattered, written in your words. A recording and its transcript keep what was said, including the parts you did not think were important at the time. Both are useful, for different jobs.",
        },
        {
          type: "table",
          caption: "Two kinds of second brain compared",
          headers: ["Question", "Note-based second brain", "Conversation-based record"],
          rows: [
            [
              "What goes in?",
              "Ideas, highlights, and notes you choose to write or save",
              "Recordings and transcripts of the conversations you choose to capture",
            ],
            [
              "What does it take?",
              "Ongoing capture, filing, and review",
              "Starting a recording, then reviewing or searching later",
            ],
            [
              "What is it good at?",
              "Thinking, research, and connecting your own ideas",
              "Exact wording, decisions, and details nobody wrote down",
            ],
            [
              "What does it miss?",
              "Anything you did not write down",
              "Anything you did not record, and your own reflection on it",
            ],
            [
              "Who else is involved?",
              "Mostly your own material",
              "Other people’s voices, so consent matters",
            ],
          ],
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
          text: "Apple’s upcoming Siri Recap for Apple Watch sits somewhere in between: it keeps a brief summary, not the audio or a transcript. We compare summaries and full records in [Apple Watch Live Rewind and Siri Recap: A Summary Is Only the Beginning](https://memova.ai/journal/apple-watch-live-rewind-siri-recap/).",
        },
      ],
    },
    {
      id: "why-hard",
      heading: "Why do note-based second brains get abandoned?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit discussions from the past two years point to a few recurring frustrations. These are individual users describing their own experience at the time, not a survey, and plenty of people in the same threads said their systems work well.",
        },
        {
          type: "list",
          items: [
            "**Upkeep.** In an [r/productivity thread asking whether Second Brain and PARA systems add to the overwhelm](https://www.reddit.com/r/productivity/comments/1wqz6tf/are_second_brain_and_para_systems_making_us_more/), some users said they had spent a lot of time on a polished system they rarely looked at, while others with memory difficulties said a second brain had improved their lives.",
            "**AI that adds clutter.** In an [r/PKMS thread about a personal assistant with a second brain](https://www.reddit.com/r/PKMS/comments/1vlxojw/second_brain_in_a_personal_assistant/), one user described an AI that created dozens of person notes they did not need, and they limited what it could write.",
            "**Not knowing what is original.** In an [r/ObsidianMD thread about chatting with your notes](https://www.reddit.com/r/ObsidianMD/comments/1tkf93g/do_you_actually_find_use_ai_to_talk_to_your_vault/), a user said the model sometimes filled gaps, making it hard to tell their own notes from generated text.",
          ],
        },
        {
          type: "paragraph",
          text: "Other users described what helped. In an [r/ObsidianMD thread on AI note taking](https://www.reddit.com/r/ObsidianMD/comments/1s6y4sa/does_llm_usage_for_note_taking_defeat_the_purpose/), one person took handwritten notes in meetings to stay focused and kept a transcript for the details. In an [r/NoteTaking thread about meetings](https://www.reddit.com/r/NoteTaking/comments/1wvxpjp/my_obsidian_remembers_everything_i_write_but_what/), one commenter kept short decision notes with a link back to the original transcript.",
        },
      ],
    },
    {
      id: "when-you-need",
      heading: "When do you need a memory of what actually happened?",
      blocks: [
        {
          type: "paragraph",
          text: "A conversation-based record earns its place when the wording matters or when you cannot take notes in the moment.",
        },
        {
          type: "list",
          items: [
            "**Meetings and calls in person.** What was decided, who agreed to what, and the exact phrasing of a request.",
            "**Conversations you cannot write down.** Talking while walking, driving, or with your hands full.",
            "**Small details people share.** A name, a recommendation, a date someone mentioned once.",
            "**Reviewing your day.** Looking back on what you discussed, rather than what you remembered to note.",
          ],
        },
        {
          type: "paragraph",
          text: "A note-based system is still the better home for reading notes, research, and your own thinking. Many people will want both: notes for ideas, and a record for conversations.",
        },
      ],
    },
    {
      id: "how-to-build",
      heading: "How do you build a second brain from real conversations?",
      blocks: [
        {
          type: "paragraph",
          text: "You need three things: a way to record without fuss, a transcript you can search, and a link from any summary back to the original words. Here is how that works in Memova, an Apple Watch voice recorder.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Record from your wrist.** Install [Memova from the App Store](https://apps.apple.com/us/app/memova-ai/id6796284954) on your iPhone and Apple Watch, then tap to record on the Watch. Recording continues with the screen off. The listing requires iOS 17 and watchOS 10 or later.",
            "**Transcribe on your iPhone.** Recordings sync to your iPhone automatically in the background. You can transcribe on the device, even offline, and play the original audio while it is still available.",
            "**Search by what you remember.** Type a few words you recall to find the original conversation and the time it happened, even offline.",
            "**Review your day.** Timeline organizes Apple Watch recordings by hour. Optional cloud features in Memova Pro can create hourly notes and a My Day review of your summary, highlights, and memories, with the original words close at hand.",
            "**Keep your own notes alongside.** Use Records to capture notes and drafts, and send an idea to Spark to develop it further.",
          ],
        },
        {
          type: "image",
          src: "/journal/ai-second-brain/03-memova-search-english-prototype.png",
          alt: "The English Memova prototype on iPhone showing results for a search for “trip.”",
          width: 980,
          height: 2000,
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free and work without a Memova account. Recordings, transcripts, and AI results are saved on your phone. You can choose when Memova clears its original audio, up to a maximum of 30 days for recordings managed by the app. Cloud processing is optional, and you choose what to send. See the [Memova privacy policy](https://memova.ai/privacy/) and [Memova plans](https://memova.ai/#pro) for details.",
        },
        {
          type: "paragraph",
          text: "If you have not recorded on your Watch before, start with [How to Record Audio and Conversations on Apple Watch](https://memova.ai/journal/how-to-record-audio-on-apple-watch/). To compare other recorders, see [Best Voice Recorder for Apple Watch](https://memova.ai/journal/best-voice-recorder-for-apple-watch/).",
        },
      ],
    },
    {
      id: "trust",
      heading: "Can you trust what an AI second brain tells you?",
      blocks: [
        {
          type: "paragraph",
          text: "Only as far as you can check it. A transcript can mishear words, and an AI summary can leave things out or state them wrongly. A few habits help:",
        },
        {
          type: "list",
          items: [
            "**Keep the source.** Prefer tools that let you jump from a summary to the transcript and the audio behind it.",
            "**Separate your notes from generated text.** Know which lines you wrote and which an AI produced.",
            "**Check before you act.** For decisions, quotes, or anything you will share, confirm against the original words or with the people involved.",
          ],
        },
        {
          type: "image",
          src: "/journal/ai-second-brain/01-memova-watch-recording-iphone-days-en.webp",
          alt: "Memova recording on Apple Watch beside an iPhone timeline of recorded moments.",
          width: 2000,
          height: 1250,
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record a conversation?",
      blocks: [
        {
          type: "paragraph",
          text: "Often yes. A second brain built from conversations includes other people’s words, so recording rules apply.",
        },
        {
          type: "paragraph",
          text: "In the United States, federal law generally permits recording if you are a participant or one participant consents, subject to exceptions. Some states require consent from everyone involved. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state, and other countries have their own rules. Ask for permission before recording and follow the rules that apply where you are. Workplaces may have their own policies too.",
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
          text: "**What is the best second brain app?**",
        },
        {
          type: "paragraph",
          text: "It depends on what you want to keep. For ideas and research, Tiago Forte suggests a notetaking app such as Notion, Obsidian, or Apple Notes. For what was said in conversations, you need a recorder that transcribes and lets you search. Many people use one of each.",
        },
        {
          type: "paragraph",
          text: "**Is a second brain just a notes app?**",
        },
        {
          type: "paragraph",
          text: "The app is only the container. A second brain is the habit of capturing, organizing, and using what you keep, whichever app holds it.",
        },
        {
          type: "paragraph",
          text: "**Can AI build a second brain for me automatically?**",
        },
        {
          type: "paragraph",
          text: "AI can transcribe, summarize, and suggest connections, but it cannot capture what was never recorded or written down, and its output can be wrong. You still decide what goes in and check what comes out.",
        },
        {
          type: "paragraph",
          text: "**Should I record every conversation?**",
        },
        {
          type: "paragraph",
          text: "No. Record the conversations where the details matter and where everyone is comfortable with it. Recording less also leaves you less to review.",
        },
        {
          type: "paragraph",
          text: "**Is a conversation-based second brain private?**",
        },
        {
          type: "paragraph",
          text: "That depends on where the audio and text go. In Memova, recordings and transcripts stay on your phone by default, and cloud processing happens only when you choose it. With any app, read the privacy policy before recording private conversations.",
        },
        {
          type: "paragraph",
          text: "**How is this different from Siri Recap?**",
        },
        {
          type: "paragraph",
          text: "Apple says Siri Recap creates brief, high-level summaries and does not record or store audio. A conversation-based second brain starts with a recording and a transcript, so you can go back to the transcript and replay the original audio while it is available.",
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

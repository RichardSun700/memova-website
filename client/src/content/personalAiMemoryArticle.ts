import type { JournalEntry } from "./journalEntries";

const base = "/journal/personal-ai-memory";
const coverSrc = `${base}/35-personal-ai-memory-cover.webp`;
const coverAlt = "Two paper speech bubbles lead to a card with a waveform representing the original recording.";

export const personalAiMemoryArticle: JournalEntry = {
  slug: "personal-ai-memory",
  week: "Product Notes",
  date: "Dec 3, 2026",
  isoDate: "2026-12-03",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "8 min read",
  title: "Personal AI Memory: Tools That Remember What People Said",
  summary:
    "A personal AI memory can be a chatbot that remembers what you told it, a wearable that summarizes your day, or a recorder that keeps the words themselves. Here is how they differ from notes, and what to check before you trust one.",
  seoTitle: "Personal AI Memory: Tools That Remember What People Said",
  metaDescription:
    "What a personal AI memory is, how memory assistants like ChatGPT, Bee, Omi, and Memova differ from notes, and how to pick one you can check and control.",
  canonicalPath: "/journal/personal-ai-memory/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the tools described here. Details for other products come from their makers’ own pages as of December 2026 and may change. We did not test these products. Reddit examples are individual users’ experiences, not a survey. This article is not legal advice.",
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
      text: "A personal AI memory is a tool that keeps track of things from your life and uses AI to bring them back when you ask. Some remember what you tell a chatbot. Some listen to your day and turn it into summaries. Some keep a recording and transcript of the conversations you choose to capture, so you can find the exact words later.",
    },
    {
      type: "paragraph",
      text: "The difference from a notes app is simple: a note holds what you decided to write down, while a memory tool can hold what other people actually said. That makes it useful for names, promises, and details mentioned once. It also raises two questions a notes app never does: can you check what the AI remembers against the original, and did everyone agree to be recorded?",
    },
  ],
  sections: [
    {
      id: "what-is-it",
      heading: "What is a personal AI memory?",
      blocks: [
        {
          type: "paragraph",
          text: "The phrase covers three quite different kinds of tool. They share the promise of remembering for you, but they start from different material.",
        },
        {
          type: "table",
          caption: "Three kinds of personal AI memory",
          headers: ["Kind", "What it remembers", "Examples"],
          rows: [
            [
              "Assistant memory",
              "Preferences and details from your chats with an AI assistant",
              "ChatGPT Memory",
            ],
            [
              "Wearable memory assistant",
              "Summaries, takeaways, and to-dos from conversations a device hears",
              "Bee, Omi",
            ],
            [
              "Recorder with search",
              "Recordings and transcripts of the conversations you choose to capture",
              "Memova, Voice Memos with transcripts",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Assistant memory only knows what you typed or shared with it. A wearable or recorder can also capture what other people said, which is where the phrase “remember what people said” really applies.",
        },
      ],
    },
    {
      id: "vs-notes",
      heading: "How is an AI memory assistant different from notes?",
      blocks: [
        {
          type: "paragraph",
          text: "Notes are selective by design. You write the part you think matters, in your own words. A memory assistant works from a fuller source, then an AI decides what to surface. Both have a place.",
        },
        {
          type: "table",
          caption: "Notes compared with a personal AI memory",
          headers: ["Question", "Notes app", "Personal AI memory"],
          rows: [
            [
              "Who decides what is kept?",
              "You, when you write the note",
              "The tool, from what it heard or what you told it",
            ],
            [
              "Whose words are in it?",
              "Yours",
              "Yours, and often other people’s",
            ],
            [
              "What does it miss?",
              "Anything you did not write down",
              "Anything it did not capture, or chose not to keep",
            ],
            [
              "Can you check it?",
              "It is already your own words",
              "Only if the tool keeps a source you can open",
            ],
          ],
        },
        {
          type: "image",
          src: `${base}/22-notes-vs-conversation-record.webp`,
          alt: "Comparison card: notes hold what you chose to write, a conversation record keeps what was actually said.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "If you are building a wider system for your notes and ideas, we cover that in [AI Second Brain for Conversations: How to Find What Was Said](https://memova.ai/journal/ai-second-brain/). This article focuses on the memory tools themselves.",
        },
      ],
    },
    {
      id: "what-they-keep",
      heading: "What do personal memory assistants keep?",
      blocks: [
        {
          type: "paragraph",
          text: "The most useful question to ask about any memory tool is what it keeps after the moment has passed: a summary, a transcript, or the audio. That decides whether you can ever check what it tells you.",
        },
        {
          type: "image",
          src: `${base}/36-summary-transcript-audio.webp`,
          alt: "Three cards show what a summary, a searchable transcript, and replayable audio each preserve.",
          width: 2000,
          height: 1250,
        },
        {
          type: "table",
          caption: "What four memory tools say they keep, from their makers’ pages",
          headers: ["Tool", "What it remembers", "What you can go back to"],
          rows: [
            [
              "ChatGPT Memory",
              "Relevant preferences and details from your chats and other sources you allow",
              "A memory summary, saved memories, and Sources under some responses",
            ],
            [
              "Bee",
              "Summaries, takeaways, and to-dos from conversations; some features need Bee Pro",
              "Summaries and a timeline; Bee says audio is processed and then deleted",
            ],
            [
              "Omi",
              "Conversations, turned into notes, summaries, and to-dos",
              "Summaries and to-dos you can search and ask about; the free plan includes 5 hours of recording a month",
            ],
            [
              "Memova",
              "Recordings and transcripts from your Apple Watch or iPhone",
              "The transcript, offline search, and original audio while available in the app (up to 30 days)",
            ],
          ],
        },
        {
          type: "list",
          items: [
            "**ChatGPT Memory.** OpenAI’s [Memory help page](https://help.openai.com/en/articles/8590148-memory-faq) says Memory “does not retain every detail” and that ChatGPT decides which information is relevant. You can review a memory summary, correct it, or delete saved memories. Deleting a chat does not necessarily delete a saved memory created from it.",
            "**Bee.** [Bee](https://www.bee.computer/) describes a wearable that turns conversations into takeaways, summaries, and to-dos you can search, with a timeline of memories. It says audio is processed instantly and then deleted, so what you keep is the AI’s output rather than the recording.",
            "**Omi.** [Omi](https://www.omi.me/) sells a wearable it calls “a new way to remember.” It says Omi turns conversations into notes, to-dos, and answers you can ask for later, and it lists a free plan with 5 hours of recording a month, 2 to 3 days of battery, and offline use.",
            "**Memova.** [Memova](https://memova.ai/) records on Apple Watch or iPhone, transcribes and searches offline on iPhone, and saves transcripts and results on your phone.",
          ],
        },
        {
          type: "paragraph",
          text: "None of these is wrong. A summary-only tool keeps less about other people, which some users prefer. A recording-based tool lets you go back to the exact words, which matters when a detail is disputed or you need a quote.",
        },
      ],
    },
    {
      id: "check",
      heading: "Can you trust what a personal AI memory tells you?",
      blocks: [
        {
          type: "paragraph",
          text: "Treat it like a helpful colleague with a good but imperfect memory. Speech recognition can mishear names. A summary can drop the condition attached to a promise. An assistant may decide a detail was not worth keeping. OpenAI’s own help page says Memory can change as your context changes.",
        },
        {
          type: "list",
          items: [
            "**Ask where an answer came from.** Prefer tools that show the source, such as a past chat, a transcript line, or a timestamp.",
            "**Keep the original when it matters.** For decisions, money, or anything you will quote, check the transcript or audio, or confirm with the person.",
            "**Correct and delete.** Use the tool’s controls to fix wrong memories and remove what you no longer want kept.",
          ],
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people say about AI memory tools?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit discussions from the past two years show what people want these tools to remember, and where they fall short. These are individual users describing their own experience, not a survey.",
        },
        {
          type: "list",
          items: [
            "**Small details about people.** In an [r/salestechniques thread asking for an AI that remembers everything about people](https://www.reddit.com/r/salestechniques/comments/1mq9qvy/ai_that_remembers_everything_about_people_does_it/), the poster wanted to recall birthdays, favorite drinks, and what they last talked about, and found a sales CRM too much work to update after every chat. Others said a simple document with search was enough.",
            "**Summaries can get the point wrong.** In an [r/adhdwomen thread about meeting transcripts](https://www.reddit.com/r/adhdwomen/comments/1kayh1k/ai_made_me_realize_the_extent_of_my_inattention/), the poster found whole stretches of a meeting they had missed in the transcript. A commenter described a generated summary that treated small talk at the start of a meeting as its main topic.",
            "**Control over what is remembered.** In an [r/ChatGPT thread about memory settings](https://www.reddit.com/r/ChatGPT/comments/1uh2tb5/just_why_chatgpt_took_away_this_simple_feature/), the poster wanted ChatGPT to remember only what they chose, and said the automatic memory summary missed details they wanted while keeping ones they did not.",
            "**The people being recorded.** In an [r/privacy thread about coworkers wearing AI devices](https://www.reddit.com/r/privacy/comments/1v0q3h4/ai_wearables_situation/), the poster said only one of three colleagues using a wearable had told them, and worried that people would stop talking freely at work.",
          ],
        },
        {
          type: "paragraph",
          text: "Taken together, people want a memory they can check and control, and the people around them want to know when they are being recorded.",
        },
      ],
    },
    {
      id: "choose",
      heading: "How do you choose a personal memory assistant?",
      blocks: [
        {
          type: "paragraph",
          text: "Start with what you want to remember, then work through these questions:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Your words or other people’s?** If you only want an assistant that knows your preferences, assistant memory may be enough. For what others said, you need something that listens or records.",
            "**Summary or source?** Decide whether you need the exact words later, or only the gist.",
            "**Always on or when you choose?** A device that runs all day captures more, including conversations you did not mean to keep. A recorder you start yourself captures less but more deliberately.",
            "**Where does it live?** Check whether audio and text stay on your phone, go to the maker’s cloud, or both, and whether you need an account.",
            "**Can you correct and delete it?** Look for clear controls, not just a promise.",
            "**What does it cost?** Check each maker’s current plans. Free plans can limit hours or features: Omi’s free plan has a monthly recording limit, and some Bee features need Bee Pro.",
          ],
        },
      ],
    },
    {
      id: "memova",
      heading: "How Memova works as a personal memory assistant",
      blocks: [
        {
          type: "paragraph",
          text: "Memova, an Apple Watch voice recorder, takes the recorder-with-search approach. You decide when to record, and the transcript stays tied to the original conversation.",
        },
        {
          type: "list",
          items: [
            "**Record from your wrist or phone.** Tap to start recording on Apple Watch. Recording can continue after the screen turns off. You can also record on iPhone.",
            "**Transcribe and search on iPhone.** On-device transcription and search work offline. Search a few words you remember to find the conversation and when it happened.",
            "**Review your day.** The cloud-powered Daily Recap, called My Day, shows a summary, highlights, feedback, and memories, with the original words close at hand. Memova describes those memories as candidates you review before saving.",
            "**Recognize your own voice.** Memova’s [privacy policy](https://memova.ai/privacy/) says it uses on-device voiceprint matching to identify speech as yours, and voiceprint models are not uploaded.",
          ],
        },
        {
          type: "image",
          src: `${base}/03-memova-search-english-prototype.png`,
          alt: "The English Memova Search screen on iPhone showing results for “trip,” including Apple Watch transcript excerpts.",
          width: 980,
          height: 2000,
          caption: "Memova · Prototype preview · Sample content",
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free and work without a Memova account. Optional cloud transcription and AI features also work without an account. If you choose cloud processing, Microsoft Azure processes selected content. Uploaded audio is deleted when transcription completes. Other task content and results are deleted after the results download to your phone or after at most 24 hours. The app saves results on your phone. MCP is a separate service that requires an account and authorization. App records do not sync to it automatically. Memova does not use your recordings or transcripts to train general-purpose AI models. Pro features are listed on [Memova plans](https://memova.ai/#pro).",
        },
        {
          type: "paragraph",
          text: "New to recording on your Watch? Start with [How to Record Audio and Conversations on Apple Watch](https://memova.ai/journal/how-to-record-audio-on-apple-watch/), or compare apps in [Best Voice Recorder for Apple Watch](https://memova.ai/journal/best-voice-recorder-for-apple-watch/).",
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission for an AI memory that records people?",
      blocks: [
        {
          type: "paragraph",
          text: "Often, yes. A memory tool that captures conversations captures other people’s words, and they may not know it is listening.",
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
          text: "**Is ChatGPT Memory a personal AI memory?**",
        },
        {
          type: "paragraph",
          text: "Yes, for what you share with ChatGPT. It remembers preferences and details from your chats and other sources you allow. It does not hear conversations you have away from it.",
        },
        {
          type: "paragraph",
          text: "**Does a personal AI memory record everything?**",
        },
        {
          type: "paragraph",
          text: "It depends on the tool. Some wearables are designed to run through the day. Recorder apps such as Memova record when you start them. Even tools that hear everything keep only part of it, often as summaries.",
        },
        {
          type: "paragraph",
          text: "**Can I delete what an AI memory remembers?**",
        },
        {
          type: "paragraph",
          text: "The tools covered here offer controls, but check how deletion works. In ChatGPT, deleting a chat does not necessarily delete a saved memory created from it. In Memova, recordings and transcripts are saved on your phone, where you manage them.",
        },
        {
          type: "paragraph",
          text: "**Is a personal AI memory private?**",
        },
        {
          type: "paragraph",
          text: "Only as private as where its data goes. Read the privacy policy, check whether you need an account, and find out whether audio or text is uploaded and for how long.",
        },
        {
          type: "paragraph",
          text: "**Do I need a wearable for a personal memory assistant?**",
        },
        {
          type: "paragraph",
          text: "No. If you already wear an Apple Watch, a recording app can do the capture. A separate device makes more sense if you want all-day listening or do not use a smartwatch.",
        },
        {
          type: "paragraph",
          text: "**How is this different from an AI second brain?**",
        },
        {
          type: "paragraph",
          text: "A second brain usually means your whole system of notes and ideas. A personal AI memory is one part of it: the tool that remembers what happened and what was said.",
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

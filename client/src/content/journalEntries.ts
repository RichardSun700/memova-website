import { aiNecklaceRecorderArticle } from "./aiNecklaceRecorderArticle";
import { rememberNamesArticle } from "./rememberNamesArticle";
import { lifeloggingWatchArticle } from "./lifeloggingWatchArticle";
import { lectureRecordingWatchArticle } from "./lectureRecordingWatchArticle";
import { granolaAlternativeArticle } from "./granolaAlternativeArticle";
import { otterAlternativeArticle } from "./otterAlternativeArticle";
import { watchos27AudioFeaturesArticle } from "./watchos27AudioFeaturesArticle";
import { plaudAlternativeArticle } from "./plaudAlternativeArticle";
import { watchDictationVsRecordingArticle } from "./watchDictationVsRecordingArticle";
import { watchVoiceJournalArticle } from "./watchVoiceJournalArticle";
import { watchVsPersonalRecorderArticle } from "./watchVsPersonalRecorderArticle";
import { inPersonMeetingNotesArticle } from "./inPersonMeetingNotesArticle";
import { personalKnowledgeBaseArticle } from "./personalKnowledgeBaseArticle";
import { personalAiMemoryArticle } from "./personalAiMemoryArticle";
import { bestAiVoiceRecorderArticle } from "./bestAiVoiceRecorderArticle";
import { freeTranscriptionNoUploadArticle } from "./freeTranscriptionNoUploadArticle";
import { howLongWatchRecordArticle } from "./howLongWatchRecordArticle";
import { conversationTranscriptionAppArticle } from "./conversationTranscriptionAppArticle";
import { aiSecondBrainArticle } from "./aiSecondBrainArticle";
import { liveRewindVsRecorderArticle } from "./liveRewindVsRecorderArticle";
import { watchTranscriptionAppArticle } from "./watchTranscriptionAppArticle";
import { watchVoiceNotesArticle } from "./watchVoiceNotesArticle";
import { siriRecapNotWorkingArticle } from "./siriRecapNotWorkingArticle";
import { bestRecorderArticle } from "./bestRecorderArticle";
import { howToRecordArticle } from "./howToRecordArticle";
import { recapArticle } from "./recapArticle";
import { rewindArticle } from "./rewindArticle";
import { voiceMemosGuideArticle } from "./voiceMemosGuideArticle";
import { siriRecapDevicesArticle } from "./siriRecapDevicesArticle";
import { offlineTranscriptionArticle } from "./offlineTranscriptionArticle";
import { aiConversationRecorderArticle } from "./aiConversationRecorderArticle";
import { watchVoiceMemosToIphoneArticle } from "./watchVoiceMemosToIphoneArticle";

export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: readonly string[]; ordered?: boolean }
  | {
      type: "image";
      src: string;
      alt: string;
      width?: number;
      height?: number;
      caption?: string;
    }
  | { type: "note"; text: string }
  | {
      type: "table";
      caption: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | { type: "faq"; items: readonly { question: string; answer: string }[] };

export type JournalSection = {
  id?: string;
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  blocks?: readonly JournalBlock[];
};

export type JournalRelatedUpdate = {
  label: string;
  title: string;
  href: string;
};
export type JournalCategory =
  | "Product Notes"
  | "Case Studies"
  | "Announcements";
export type JournalEntry = {
  slug: string;
  week: string;
  date: string;
  isoDate: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  authorAvatarPosition?: "left" | "right";
  category: JournalCategory;
  readingTime: string;
  title: string;
  summary: string;
  seoTitle?: string;
  metaDescription?: string;
  canonicalPath?: string;
  cover?: { src: string; alt: string; width?: number; height?: number };
  status?: string;
  href?: string;
  featureOnHome?: boolean;
  editorialNote: string;
  intro?: readonly JournalBlock[];
  sections: readonly JournalSection[];
  relatedUpdates: readonly JournalRelatedUpdate[];
};

export const journalEntries: readonly JournalEntry[] = [
  aiNecklaceRecorderArticle,
  rememberNamesArticle,
  lifeloggingWatchArticle,
  lectureRecordingWatchArticle,
  granolaAlternativeArticle,
  otterAlternativeArticle,
  watchos27AudioFeaturesArticle,
  plaudAlternativeArticle,
  watchDictationVsRecordingArticle,
  watchVoiceJournalArticle,
  watchVsPersonalRecorderArticle,
  inPersonMeetingNotesArticle,
  personalKnowledgeBaseArticle,
  personalAiMemoryArticle,
  bestAiVoiceRecorderArticle,
  freeTranscriptionNoUploadArticle,
  howLongWatchRecordArticle,
  conversationTranscriptionAppArticle,
  watchVoiceNotesArticle,
  liveRewindVsRecorderArticle,
  aiSecondBrainArticle,
  watchTranscriptionAppArticle,
  siriRecapNotWorkingArticle,
  watchVoiceMemosToIphoneArticle,
  aiConversationRecorderArticle,
  offlineTranscriptionArticle,
  siriRecapDevicesArticle,
  voiceMemosGuideArticle,
  bestRecorderArticle,
  howToRecordArticle,
  recapArticle,
  rewindArticle,
];
// Publishing a Blog post does not opt it into a separate homepage announcement.
export const latestJournalEntry: JournalEntry | null =
  journalEntries.find(entry => entry.featureOnHome) ?? null;
export function getJournalEntry(slug: string) {
  return journalEntries.find(entry => !entry.href && entry.slug === slug);
}

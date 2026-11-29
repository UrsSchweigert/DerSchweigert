/**
 * Short stories for the story mode.
 *
 * Fifty original stories per language are told in short sentences a child can
 * read one at a time. The ten original stories were doubled in length and
 * forty new themes were added, from unicorns and astronauts to bakeries,
 * whales and friendly yetis. The corpus deliberately uses the whole alphabet
 * (including umlauts and ß) so that a partial letter selection meets unknown
 * sounds that the story renderer underlines. The characters are original
 * child detectives, pirates, dragon riders and circus friends; no existing
 * book or film characters are used.
 *
 * The corpora live in ./stories/de.mjs and ./stories/en.mjs. No DOM or storage
 * access lives here; `node:test` exercises it directly.
 */
import { DE } from "./stories/de.mjs";
import { EN } from "./stories/en.mjs";

/** All stories by language. */
export const STORIES = { de: DE, en: EN };

/** Number of stories the story mode offers per language. */
export const STORY_COUNT = DE.length;

/**
 * Stories of one language, falling back to German for unknown codes.
 * @param {string} [lang] language code ('de' or 'en')
 * @returns {Array<{id: string, title: string, sentences: string[]}>} stories
 */
export function getStories(lang = "de") {
  return STORIES[lang] || STORIES.de;
}

/**
 * Index of a story id in a story list.
 * @param {Array<{id: string}>} stories story list
 * @param {string} id story id
 * @returns {number} index, or -1 when the id is unknown
 */
export function findStoryIndex(stories, id) {
  if (!Array.isArray(stories) || typeof id !== "string") return -1;
  return stories.findIndex((entry) => entry && entry.id === id);
}

/**
 * Clamp a saved bookmark to a story position that exists.
 *
 * An unknown story id starts at the first story, a missing or non-numeric
 * sentence index starts at the first sentence, and an index past the end is
 * clamped to the last sentence.
 *
 * @param {Array<{id: string, sentences: string[]}>} stories story list
 * @param {{storyId?: string, sentenceIndex?: number}|null|undefined} bookmark saved bookmark
 * @returns {{storyIndex: number, sentenceIndex: number}} readable position
 */
export function resolveStoryPosition(stories, bookmark) {
  if (!Array.isArray(stories) || stories.length === 0) {
    return { storyIndex: 0, sentenceIndex: 0 };
  }
  let storyIndex = findStoryIndex(stories, bookmark?.storyId);
  if (storyIndex < 0) storyIndex = 0;
  const sentences = stories[storyIndex].sentences;
  const raw = Number(bookmark?.sentenceIndex);
  const sentenceIndex = Number.isInteger(raw) && raw >= 0
    ? Math.min(raw, Math.max(0, sentences.length - 1))
    : 0;
  return { storyIndex, sentenceIndex };
}

/**
 * Reading status of every story for the setup selection list.
 *
 * `done` marks a finished story, `reading` a story the child has started, and
 * `new` a story without progress. The bookmark counts as progress even before
 * the per-story map is written, so the last-selected story keeps its marker.
 *
 * @param {Array<{id: string, sentenceCount?: number, sentences: string[]}>} stories story list
 * @param {Record<string, {sentence: number, completed: boolean}>|null|undefined} progress per-story progress
 * @param {{storyId?: string, sentenceIndex?: number}|null|undefined} bookmark saved bookmark
 * @returns {Array<{story: object, status: 'done'|'reading'|'new', sentence: number}>} statuses in list order
 */
export function storyStatuses(stories, progress, bookmark) {
  const map = progress && typeof progress === "object" ? progress : {};
  return (Array.isArray(stories) ? stories : []).map((story) => {
    const entry = map[story.id];
    const selected = bookmark?.storyId === story.id;
    const bookmarkSentence = selected && Number.isInteger(Number(bookmark.sentenceIndex))
      ? Math.max(0, Number(bookmark.sentenceIndex))
      : 0;
    const entrySentence = entry && Number.isInteger(Number(entry.sentence))
      ? Math.max(0, Number(entry.sentence))
      : 0;
    // The selected story shows where reading will resume; other stories show
    // the furthest sentence reached.
    const sentence = selected ? bookmarkSentence : entrySentence;
    let status = "new";
    if (entry?.completed) status = "done";
    else if (selected ? sentence > 0 || entrySentence > 0 : sentence > 0) status = "reading";
    return { story, status, sentence };
  });
}

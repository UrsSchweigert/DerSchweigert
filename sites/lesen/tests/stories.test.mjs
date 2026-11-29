import test from "node:test";
import assert from "node:assert/strict";

import { STORIES, STORY_COUNT, getStories, findStoryIndex, resolveStoryPosition, storyStatuses } from "../static/stories.mjs";

test("stories: fifty stories per language with stable unique ids", () => {
  for (const lang of ["de", "en"]) {
    const stories = getStories(lang);
    assert.equal(stories.length, 50, lang);
    assert.equal(STORY_COUNT, 50);
    assert.equal(new Set(stories.map((story) => story.id)).size, 50, lang + " ids must be unique");
    for (const story of stories) {
      assert.ok(story.title.trim().length > 0, story.id);
      assert.ok(story.sentences.length >= 5, story.id + " is too short");
      assert.ok(story.sentences.every((sentence) => sentence.trim().length > 0), story.id);
    }
  }
});

test("stories: the ten original stories were doubled in length", () => {
  const original = ["detektive", "fussball", "drache", "zauberschule", "roboterhund", "piraten", "fahrrad", "sternenplanet", "pferd", "zirkus"];
  for (const lang of ["de", "en"]) {
    const stories = getStories(lang);
    for (const id of original) {
      const story = stories.find((entry) => entry.id === id);
      assert.ok(story, lang + " is missing " + id);
      assert.ok(story.sentences.length >= 20, lang + " " + id + " has only " + story.sentences.length + " sentences");
    }
  }
});

test("stories: every letter of the language appears in the corpus", () => {
  const alphabets = {
    de: [..."abcdefghijklmnopqrstuvwxyzäöüß"],
    en: [..."abcdefghijklmnopqrstuvwxyz"],
  };
  for (const lang of ["de", "en"]) {
    const text = getStories(lang)
      .flatMap((story) => [story.title, ...story.sentences])
      .join(" ")
      .toLowerCase();
    for (const letter of alphabets[lang]) {
      assert.ok(text.includes(letter), lang + " corpus is missing " + letter);
    }
  }
});

test("stories: the German corpus exercises the special sounds", () => {
  const text = getStories("de")
    .flatMap((story) => [story.title, ...story.sentences])
    .join(" ")
    .toLowerCase();
  for (const sound of ["sch", "ch", "ei", "au", "eu", "ie", "st", "ai"]) {
    assert.ok(text.includes(sound), "missing special " + sound);
  }
});

test("stories: an unknown language falls back to German", () => {
  assert.equal(getStories("fr"), STORIES.de);
});

test("stories: findStoryIndex only finds a known id", () => {
  const stories = getStories("de");
  assert.equal(findStoryIndex(stories, stories[3].id), 3);
  assert.equal(findStoryIndex(stories, "missing"), -1);
  assert.equal(findStoryIndex(null, "x"), -1);
});

test("stories: a bookmark resumes at its story and sentence", () => {
  const stories = getStories("de");
  assert.deepEqual(
    resolveStoryPosition(stories, { storyId: stories[2].id, sentenceIndex: 4 }),
    { storyIndex: 2, sentenceIndex: 4 },
  );
});

test("stories: unknown ids and out-of-range indexes are clamped", () => {
  const stories = getStories("de");
  assert.deepEqual(resolveStoryPosition(stories, null), { storyIndex: 0, sentenceIndex: 0 });
  assert.deepEqual(
    resolveStoryPosition(stories, { storyId: "missing", sentenceIndex: 3 }),
    { storyIndex: 0, sentenceIndex: 3 },
  );
  assert.deepEqual(
    resolveStoryPosition(stories, { storyId: stories[1].id, sentenceIndex: 999 }),
    { storyIndex: 1, sentenceIndex: stories[1].sentences.length - 1 },
  );
  assert.deepEqual(
    resolveStoryPosition(stories, { storyId: stories[1].id, sentenceIndex: -2 }),
    { storyIndex: 1, sentenceIndex: 0 },
  );
});

test("stories: the requested themes such as unicorns and astronauts are present", () => {
  for (const lang of ["de", "en"]) {
    const ids = getStories(lang).map((story) => story.id);
    for (const theme of ["einhorn", "astronautin", "dino", "meerjungfrau", "pinguin", "roboter"]) {
      assert.ok(ids.includes(theme), lang + " is missing " + theme);
    }
  }
});

test("stories: the setup list marks finished, in-progress and unread stories", () => {
  const stories = getStories("de").slice(0, 4);
  const progress = {
    [stories[1].id]: { sentence: 4, completed: false },
    [stories[2].id]: { sentence: 9, completed: true },
  };
  const bookmark = { storyId: stories[1].id, sentenceIndex: 4 };
  const statuses = storyStatuses(stories, progress, bookmark);

  assert.deepEqual(statuses.map((entry) => entry.status), ["new", "reading", "done", "new"]);
  assert.deepEqual(statuses.map((entry) => entry.sentence), [0, 4, 9, 0]);
});

test("stories: a bookmark alone marks the selected story as in progress", () => {
  const stories = getStories("de").slice(0, 2);
  const statuses = storyStatuses(stories, {}, { storyId: stories[1].id, sentenceIndex: 2 });
  assert.deepEqual(statuses.map((entry) => entry.status), ["new", "reading"]);
  assert.equal(statuses[1].sentence, 2);
});

test("stories: a selected story at its first sentence stays unread", () => {
  const stories = getStories("de").slice(0, 1);
  const statuses = storyStatuses(stories, {}, { storyId: stories[0].id, sentenceIndex: 0 });
  assert.deepEqual(statuses.map((entry) => entry.status), ["new"]);
});

test("stories: moving the bookmark back shows the current sentence, not the furthest", () => {
  const stories = getStories("de").slice(0, 1);
  const statuses = storyStatuses(
    stories,
    { [stories[0].id]: { sentence: 7, completed: false } },
    { storyId: stories[0].id, sentenceIndex: 1 },
  );
  assert.equal(statuses[0].status, "reading");
  assert.equal(statuses[0].sentence, 1);
});

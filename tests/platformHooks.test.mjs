import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("native-only settings are shown only where the player acts on them", () => {
  const settings = source("components/PlaybackPolicySettings.tsx");
  assert.match(settings, /platform\.player\.settings\?\.includes\(setting\) \?\? true/);
  assert.match(settings, /playerActsOn\("animeskip_enabled"\) && toggle\("AnimeSkip"/);
  assert.match(settings, /playerActsOn\("use_libass"\) \? toggle\("Preserve ASS\/SSA styling \(libass\)"/);
});

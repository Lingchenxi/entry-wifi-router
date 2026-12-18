// Wi-Fi Router — make.fun entry.
// One line, at most 280 characters, written to /output/entry.txt.
// Angle: the router is not dead, it fainted under your workload.
// Tabs, calls, and one "quick" 4K dog upload do the damage.
// First person makes the hardware sound like an overworked roommate.
// Revised once for rhythm before submitting.
// Submission pass 2026-12-18: fainting beats dying, because it implies
// the router will wake up and remember exactly what you did to it.
// Forty-seven tabs is precise, petty, and instantly recognizable.
// Two video calls plus a dog upload is a workload, not a mystery.
// The scare quotes around quick carry the resentment of the house.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I don't die at night; I faint after carrying 47 tabs, two video calls, and your 'quick' 4K upload of the dog.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.

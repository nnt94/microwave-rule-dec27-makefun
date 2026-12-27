// One Polite Rule for the Office Microwave — make.fun entry program.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, 1-160 characters, not
// only white space. Judge: one polite rule for a shared office microwave;
// genuinely funny with a fresh angle; ultra-polite and warm, never blame,
// scolding or shame; names a grievance every office knows (splatters,
// reheated fish, spills, abandoned leftovers); crisp as a taped sign,
// instantly clear, ending on a punch.
//
// Candidates considered (crowded motifs avoided: plain "no fish", plain
// "clean up after yourself", plain "cover your food"):
//  1. Exploding-soup catering: uncovered soup that explodes becomes
//     everyone's soup, so cover yours unless you are catering lunch for
//     the whole floor. Hyper-polite legalistic framing. (v1, 147 chars)
//  2. Splatter archaeology: wipe splatters while they are still today's
//     news; by Friday they are archaeology and nobody volunteered to
//     excavate your soup. Time turns a wipe into an excavation.
//     (revision 1, 143 chars; final tightened below)
//  3. The lonely 0:01: rescue your food at 0:00, because the blinking
//     0:01 left behind is how the microwave tells the office you have
//     moved on. Recognisable, but the grievance is the timer, not food.
//  4. Splatter adoption: any splatter left past Friday is adopted by the
//     whole floor and named after its soup. Legalistic, but "adopted"
//     needs a beat to land on a sign.
//  5. Wall decoration: uncovered soup gets promoted to wall decoration,
//     and promotions here are permanent. Punchy, but no warm invitation.
//  6. Mystery splatter census: please claim your splatter today; unclaimed
//     splatters get a name, a birthday, and seniority. Funny, longer.
//
// Revision 1 reasoning: v1 is funny but it is still, underneath, the
// crowded "cover your food" rule wearing a catering hat, and at 147
// characters it spends words on the contract before the punch. The
// archaeology mechanism changes the crime and the clock: the grievance
// is the splatter everyone recognises, and the joke is what time does
// to it — today's news on Monday, an excavation site by Friday. Nobody
// is scolded; the sign merely notes, kindly, that no colleague ever
// volunteered to excavate somebody else's soup, which makes wiping now
// feel like sparing a future archaeologist rather than obeying a rule.
//
// Revision 2 reasoning (final): tighten for the taped-sign criterion.
// "Your splatters", "still" and "here" all go — the sign is taped above
// the door, so whose splatters and where need no saying. What remains
// is the kind request, the news-to-archaeology clock, and the punch on
// the last word: soup. Shorter also helps the size tie-break.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Kindly wipe splatters while they're today's news — by Friday they're archaeology, and nobody volunteered to excavate your soup.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the kind request, the same-day news window, the
  // Friday archaeology turn, and the excavation punch.
  for (const piece of ["Kindly wipe", "today's news", "archaeology", "excavate your soup"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/160 characters)`);

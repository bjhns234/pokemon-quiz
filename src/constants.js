// constants module, split from index.html. Behavior is unchanged.

export const SUBS=["math","reading","science","roots"];
export const SNAME={math:"Math",reading:"Reading",science:"Science",roots:"Roots"};
export const SCLS={math:"tagm",reading:"tagr",science:"tags",roots:"tagx"};

// What the player can pick in the subject chooser: one subject, or "mix" for
// the shuffled-bag rotation across all three.
export const SUBJ_MIX="mix";
export const SUBJ_CHOICES=[...SUBS,SUBJ_MIX];
// Emoji chosen for colour: the heavy-plus U+2795 renders as a flat black glyph.
export const SUBJ_ICON={math:"&#128290;",reading:"&#128214;",science:"&#128300;",roots:"&#127963;",mix:"&#127922;"};
export const SUBJ_BLURB={math:"Numbers and counting",reading:"Words and letters",science:"How the world works",roots:"Word parts from long ago",mix:"A bit of everything"};
export const SUBJ_OPT_CLS={math:"optm",reading:"optr",science:"opts",roots:"optroot",mix:"optx"};
export function subjShort(s){return s===SUBJ_MIX?"Mix":SNAME[s];}
export function subjTitle(s){return s===SUBJ_MIX?"Mix it up":SNAME[s];}

// Which subjects the game offers. Reading and science stay in the bank below;
// add them back to this list to show the chooser, their questions, and their
// Gyms again. One line. An empty or unknown list falls back to math so a
// question can always be dealt.
// Tests can narrow the list with window.__PKQ_SUBJECTS, so the math-only
// checks keep running against a math-only game.
export const ENABLED_SUBJECTS=(()=>{
  const v=typeof window!=='undefined'?window.__PKQ_SUBJECTS:null;
  if(Array.isArray(v)){const ok=v.filter(x=>SUBS.indexOf(x)>=0);if(ok.length)return ok;}
  return ['math','roots'];
})();
export function enabledSubjects(){
  const list=SUBS.filter(s=>ENABLED_SUBJECTS.indexOf(s)>=0);
  return list.length?list:['math'];
}
export function subjectOn(sub){return enabledSubjects().indexOf(sub)>=0;}
export function multiSubject(){return enabledSubjects().length>1;}
// One subject at a time. Mix is no longer offered; a save still set to it
// is asked to pick when it comes back to play.
export function subjectChoices(){
  return enabledSubjects().slice();
}
export function subjectPicked(s){return !!(s&&s.subject&&s.subject!==SUBJ_MIX&&subjectOn(s.subject));}
// Which subject to ask right now. A saved choice the flag turned off is not
// rewritten; this only picks an enabled subject to deal (math, unless the
// list says otherwise).
export function activeSubject(choice){
  const on=enabledSubjects();
  if(choice&&choice!==SUBJ_MIX&&on.indexOf(choice)>=0)return choice;
  if(choice===SUBJ_MIX&&on.length>1)return SUBJ_MIX;
  return on[0];
}

// The reward line is the one place a Pokemon's name is free: it's read *after*
// answering, so unlike a question stem it adds no reading load, and it lands on
// the beat where he's already pleased with himself. It also reaches the ~250
// questions whose stems can't name a Pokemon without changing what they test
// (bare arithmetic, phonics, letter sounds).
// Only some of the time, though -- the authored encouragements are subject
// flavoured and worth keeping, and a name on every single correct answer stops
// registering as personal and turns into wallpaper.
// Every line has to read the same whether {P} is his own Pokemon or the wild one
// he's trying to catch, so nothing here assumes he owns it.
export const CHEERS=[
  "{P} is proud of you!",
  "{P} did a happy dance!",
  "{P} cheered out loud!",
  "{P} is impressed!",
  "High five from {P}!",
  "{P} believes in you!",
  "{P} loves that answer!",
  "That one made {P} smile!",
  "{P} is grinning!",
  "You just amazed {P}!",
  "{P} says wow!",
  "Nice work &#8212; {P} noticed!",
];
export const CHEER_RATE=0.35;
// Fresh draws (practice, wild catches, Gyms) will not repeat a question still
// inside this window. A Rematch is the exception, and it already waits
// REVIEW.gap — see dueReview. The window is what stops a reshuffled bag, a
// Gym built from its own shuffle, or a reload from handing back the question
// he just had on screen.
export const RECENT_WINDOW=12;

// Subjects are dealt from a shuffled bag rather than picked independently at
// random, which used to allow the same subject four or five times running.
// A weight is how many slots a subject gets per bag: raise one to see more of
// it, or set it to 0 to drop the subject from the rotation entirely.
export const SUBJECT_WEIGHTS={math:1,reading:1,science:1};
export const STARTER_START_LEVEL=5;
// XP scales with the answer streak rather than being flat, because a flat
// per-answer reward is always won by whoever taps fastest: guessing clears ~13
// questions in the time careful reading clears one, and 25% of 13 beats 80% of
// 1. Streaks compound with accuracy and can't be farmed by tapping speed.
// A streak of 1 pays 15 -- what every answer used to pay -- so this only ever
// adds. Landing it after a hint still pays something; it just doesn't build.
export const XP_BASE=10;
export const XP_STREAK_STEP=5;
export const XP_STREAK_CAP=7;   // streak 7+ pays 45
// Deliberately token. A guesser lands nearly every question eventually, so he
// collects this on almost all of them -- measured at 5 XP it handed him enough
// steady income to keep guessing the fastest way to level. It stays non-zero so
// working a question out from the hint still visibly pays.
export const XP_AFTER_HINT=2;

// "Ask for help" shows the hint BEFORE he answers. It exists because the only
// honest options on a hard question used to be "guess and probably lose the
// streak" or "change subject and get a free new question" -- and he found the
// second one. Asking now pauses the streak instead: land it and the streak
// survives (it just doesn't grow), miss it and it resets like any miss.
// The pay sits between the two paths it has to beat and lose to: more than
// guessing wrong and landing it off the hint, less than any unaided answer, so
// asking is never the best way to farm XP -- only the best way to not be stuck.
export const XP_WITH_HELP=XP_BASE;

// Rematches: a question missed first time, or only landed with help, comes back
// REVIEW.gap questions later. Beating it unaided sends it further out (REVIEW.long,
// which usually means next session); beating it that way REVIEW.wins times retires
// it. Anything else -- a miss, or needing help again -- starts it over at the short
// gap. That spacing is the actual learning: the same idea, again, just as he's
// about to forget it. Mutable for the same reason PAUSE is.
export const REVIEW={gap:4,long:15,wins:2,max:24,bonus:20};

// Per-answer XP flattens at streak 7, so a 20-run used to pay exactly the same as
// a 7-run. Milestones give the long runs somewhere to go. Safe against guessing for
// the same reason the streak ladder is: a run can't be farmed by tapping fast, it
// can only be bought with accuracy -- reaching 10 at chance rate is 1-in-a-million.
export const STREAK_MILESTONES=[5,10,15,20,25,30,40,50,75,100];
// Below this a "record" is meaningless -- everyone beats a best of 2 on day one.
export const BEST_STREAK_NOTE=3;
// How long answers stay untappable, in ms. `first` breaks reflex tap-chains on a
// new question; `retry` is longer both to tax the guess-again loop and to make
// the hint actually get read. Grouped and mutable like SUBJECT_WEIGHTS so they
// can be dialled in from the console mid-play: PAUSE.first=3000, then answer.
export const PAUSE={first:2500,retry:4000};
export const WILD_CHANCE=0.10;
export const STARTER_WILD_CHANCE=0.03;
export const CATCH_STREAK_NEEDED=3;
// 1 in 30 ENCOUNTERS -- which is not the same as 1 in 30 answers, and is why
// this is not the 1/1000 the real games use. An encounter here is already a rare
// event in its own right: it fires on about 12.7% of correct answers (a 3% roll
// for a stray starter, then 10% on what survives that). So an encounter-level
// rate gets multiplied by that gate before he ever sees it. At 1/1000 the real
// frequency worked out to one shiny per ~7,900 correct answers -- a median wait
// of roughly 182 sessions, i.e. most likely never. 1/30 puts it at ~236 correct
// answers, about one every five sessions. Borrowing the canonical rate without
// accounting for the gate in front of it stacks two rarities and hides the
// feature completely.
//
// Rolled once per encounter, BEFORE the pool is filtered, because which Pokemon
// are still catchable depends on the answer: a regular Pikachu on the team
// blocks another regular Pikachu but not a shiny one.
//
// The rate is no longer flat, because a flat one made accuracy almost irrelevant:
// the only thing a flat rate rewards is showing up. Scaling with the streak turns
// the shiny from a lottery into something accuracy actually buys.
//
// Same shape as xpForStreak -- base + step*min(streak,cap) -- so the two ladders
// read alike. But the cap is 10, NOT XP_STREAK_CAP's 7 and not the 20 this was
// first written with, and that number was measured rather than reasoned:
//
// LEVEL_UP_STREAK is 5, so five clean answers in a subject unlock a Gym and
// break the run this pays for. The cap below was measured when that streak was 3.
// Simulating a fixed ability against the real adaptive tiers, he settles at the
// ceiling tier and lives at streaks 0-10 -- a streak of 20 is a rare spike, not a
// place he ever sits. A cap of 20 meant the top half of the ladder was decoration:
// the multiplier he actually saw averaged 1.3-1.8x however well he played. At 10 the
// same 1-in-6 ceiling lands where he can reach it, roughly doubling the odds he
// really gets (1.29->1.56 at 59% accuracy, 1.78->2.42 at 80%) without moving either
// end of the range.
//
// Strictly additive: SHINY_BASE_CHANCE is the floor, so breaking a run never leaves
// him worse off than the old flat rate -- he only stops earning the bonus. A miss
// costs a streak already; it shouldn't also owe a penalty.
export const SHINY_BASE_CHANCE=0.0333;  // 1 in 30, the floor -- the old flat rate
export const SHINY_STREAK_STEP=0.0134;
export const SHINY_STREAK_CAP=10;       // 1 in 6 at the top
// Appears at the first XP milestone, so the pill arriving and the first "5 in a row!"
// bonus land on the same answer.
export const SHINY_PILL_MIN=5;
// Wild Pokemon used to appear at (active level - 3 .. active level). That read fine
// at level 12 and became nonsense at level 100: every Pokemon in the grass was a
// level-100 veteran, and since a catch joins the team AT the wild's level, it arrived
// already past both of its evoAt thresholds -- so it evolved on its next level-up and
// again on the one after, spending both evolution sequences inside a dozen questions.
//
// Level stays the whole evolution gate, deliberately: a Pokemon evolves at its evoAt,
// always, so "Bulbasaur becomes Ivysaur at 16" is a fact he can learn and predict.
// That makes this cap the only thing standing between a catch and a free evolution,
// so it MUST stay below the catchable pool's evoAt floor -- then a wild Pokemon has
// both of its evolutions still ahead of it, which is the best content in the game.
// The floor is 14 (Cyndaquil, Chimchar, Starly, Pikipek) with two deliberate
// exceptions: Caterpie and Wurmple evolve at 7, exactly as they do in the real games,
// so those two genuinely do pop straight away. A test pins that list -- if anything
// else ever appears in it, the cap has drifted too high.
//
// Nothing else reads the number -- catching always costs CATCH_STREAK_NEEDED right
// answers -- so a low wild level costs him nothing and buys back the raising arc.
export const WILD_LEVEL_CAP=12;
export const WILD_LEVEL_SPREAD=6;
// A wrong answer during an encounter costs a ball rather than ending it outright;
// the Pokemon only flees once the balls run out.
export const CATCH_MISSES_ALLOWED=1;
// Five clean first-tries in a row is only the streak celebration. A Gym waits
// for mastery. Three misses in a row on the current tier start a warm-up.
// They do not drop a level. LEVEL_DOWN_STREAK is that warm-up trigger; the
// name stayed so older calls still read.
export const LEVEL_UP_STREAK=5;
export const LEVEL_DOWN_STREAK=3;
export const WARMUP_N=3;
// Last 20 eligible tries. Under 60% of those, on 2 local days, drops one tier.
export const DROP_WINDOW=20;
// A difficulty step is a Gym battle now. Five clean answers in a subject unlock
// the leader for the tier he is ON; the next tier opens only when that battle is
// won. Questions in the battle come from that same tier.
export const GYM_QUESTIONS=9;
export const GYM_LEAD_HP=5;
export const GYM_KID_HP=4;
export const GYM_COOLDOWN=4;
export const GYM_TIMER_MS=25000;
export const GYM_TIMER_MIN_TIER=3; // grade 2 up: math tier 3+, and the same tier elsewhere
export const GYM_BONUS_XP=80;
export const GYM_PARTNER_LEVEL=8; // under every gym partner's evoAt, so the prize still gets to grow
// A different Gym leader each battle, in this order, for every subject. Each
// is a first-stage Pokémon that evolves after GYM_PARTNER_LEVEL, because a win
// brings the leader home as a partner that still gets to grow. Pikachu was the
// only leader before, so it waits at the end.
export const GYM_LEADERS=['Eevee','Psyduck','Growlithe','Riolu','Gible','Vulpix','Dratini','Shinx','Machop','Ralts','Larvitar','Mareep','Bagon','Axew','Dreepy','Pikachu'];
// Tiers that end in a Gym, and so have a badge. The badge is named for the
// grade it finishes, so a child and a parent can both read what it means.
// Math and Roots have a Gym at every level, the top one included, so 3rd
// grade math earns a badge too. Reading and science stop one short: their top
// level is where practice goes on after the last badge.
export const GYM_EVERY_LEVEL={math:true,roots:true};
// Levels with names instead of grades. The badge is named for the level.
export const LEVEL_NAMES={roots:['Stella','Luna','Sol']};

// ---- save / restore -------------------------------------------------------
// Only durable progress is stored. An in-flight practice question, a wild
// fight that is not caught yet, the streak and toasts are rebuilt fresh.
// A pending evolution is already the new Pokémon in this payload, so a
// reload during the "what's happening" button keeps the new form.
// An open Gym question is kept: tries, help, ruled-out answers, thinking time.
export const SAVE_KEY='pkq-save';
export const SAVE_V=1;
export const SAVE_PAYLOAD_KEYS=new Set([
  'v','starter','activeIdx','team','dex','shinyDex','stats','subject','bestStreak','review','seen',
  'badges','badgeLeaders','gymOffer','items','prizes','gymSnooze','gym','gymLeaderNext','award',
  'practice','log','proven','logSince','settings','reviewCount','warmup','moves','redo','backPending',
  'sinceBattle','battleOwed','trainerNext','trainerWins','trainer',
  'round','roundsDone','trainerStars','route',
]);
// Fixed roster, in the order they battle. Ace Trainer Kim is no longer in
// play; she stays listed so a save from the map days still loads her battle.
// Declared up here so a save can name a trainer while it is loading.
export const TRAINERS=[
  {id:'joey',name:'Youngster Joey',kid:'Joey',mon:'Rattata',dex:19},
  {id:'mia',name:'Lass Mia',kid:'Mia',mon:'Pidgey',dex:16},
  {id:'sam',name:'Bug Catcher Sam',kid:'Sam',mon:'Caterpie',dex:10},
  {id:'ben',name:'Hiker Ben',kid:'Ben',mon:'Geodude',dex:74},
  {id:'liz',name:'Picnicker Liz',kid:'Liz',mon:'Oddish',dex:43},
  {id:'kim',name:'Ace Trainer Kim',kid:'Kim',mon:'Lucario',dex:448,door:true},
];
export const TRAINER_Q=3;
export const TRAINER_HITS=2;
export const TRAINER_PRIZE=30;
export const TRAINER_EVERY=20;

// ---- trainers -------------------------------------------------------------
// Several kids share one tablet. Each profile keeps the whole save the game
// used to keep for one player: team, Pokédex, badges, tiers, items, Rematches.
// The on-disk shape is {roster:1, kids:[...]} inside the same pkq-save key.
// A save from before profiles is one flat object with a team; the first launch
// wraps that object as the first trainer so nobody starts over.
// SAVE_V stays 1. Bumping it would throw away every Pokédex.
export const PROFILE_MAX=6;
// Phrases a parent reads. Each one names what that step's questions actually
// are. Clocks and coins, for example, are only in the hardest math step.
export const TIER_PLAIN={
  math:{
    1:'kindergarten counting, adding, subtracting, and shapes',
    2:'1st-grade adding and subtracting',
    3:'2nd-grade adding, subtracting, counting, odd and even, and shapes',
    4:'3rd-grade multiplying, fractions, time, and money',
  },
  reading:{
    1:'kindergarten letters, rhymes, and sounds',
    2:'1st-grade letters, rhymes, and vowel sounds',
    3:'2nd-grade missing words and syllables',
    4:'3rd-grade nouns, verbs, and punctuation',
  },
  roots:{
    1:'Stella roots: sun, moon, stars, water, fire, earth, and more',
  },
  science:{
    1:'kindergarten animals, weather, and senses',
    2:'1st-grade animals, baby animals, weather, and sound',
    3:'2nd-grade materials, how things change, and plants',
  },
};
// A topic stays on the parent page while recent tries on it still include a
// miss. Four right answers in a row on that same topic means they've got it,
// so it drops off instead of haunting the list forever.
export const TOPIC_WINDOW=8;
export const TOPIC_CLEAR=4;
// Parent progress log. Optional, so SAVE_V stays 1 and an old Pokédex is kept.
// Shape, per local calendar day:
//   "math|Adding|3": [right, attempts, hinted]
//   "math|Adding|2|review" and "math|Adding|3|gym" use the same triple.
//   "math|@|3": "10110" eligible tape (regular and wild only), oldest first.
// right = unaided first try. A right answer after a hint increments attempts
// and hinted, never right. Rematches are not stored. Days older than 30 drop
// on save. The tape is what the Gym line and a later mastery check both read.
export const LOG_EPOCH='2026-11-17';
// One cap for the eligible tape. noteProgress and parseLog both keep this
// tail, and the Gym window reads the same number, so a long day cannot be
// dropped whole while its count survives.
export const TAPE_KEEP=40;
// The Parents Gym line uses the same tally as the gate.
export const MASTERY_GYM=true;
export const GYM_TIMER_KEY='pkq-gym-timer';
// The metal says how far along: bronze, then silver, then gold, then platinum.
export const BADGE_METALS=['bronze','silver','gold','platinum'];

// Typed answers start once math has left the two easiest buckets (kindergarten
// and grade 1). From grade 2 up, a question whose every option is a plain
// whole number is answered on the pad, so four nearby choices can't be
// eliminated. "Which number is odd/even?" stays multiple choice: without the
// four numbers on the card, every odd number would look like an answer.
// Clocks, fractions and "2 hours" never qualify, because an option fails
// the digit check.
export const TYPED_MIN_LEVEL=3;
export const TYPED_MAX_DIGITS=4;
export const END_TAP_PAUSE=800;
export const MUTE_KEY='pkq-muted';

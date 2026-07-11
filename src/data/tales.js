// The 25 Tales — data-driven per brief §13 (content) / §16 (schema).
// Phase 1 only needs id/order/title/moodTag/teaser/colorAccent for the
// Banyan Tree Hub lanterns; summary/riddle/beats are included now so
// Phase 2-3 (Story Player) can build directly on this file.
import { MOODS } from './moods';

const t = (partial) => ({
  colorAccent: MOODS[partial.moodTag].glow,
  ...partial,
});

export const TALES = [
  t({
    id: 'tale-01',
    order: 1,
    title: 'The Three Princes and Princess Padmavati',
    moodTag: 'palace-court',
    cast: ['Princess Padmavati', 'Scholar Prince', 'Craftsman Prince', 'Warrior Prince'],
    teaser: "Ooh, three princes, one princess, and only one true hero!",
    summary:
      'A demon carries off Princess Padmavati. One prince divines where she has been taken, one builds a flying chariot, and one fights the demon and brings her home.',
    riddle: {
      question: 'Which of the three princes deserves to marry her?',
      choices: [
        'The scholar who found her',
        'The craftsman who built the chariot',
        'The warrior who fought for her',
      ],
      wiseAnswerIndex: 2,
      explanation: 'The other two helped, but he alone risked his life in the fight.',
    },
    moral: 'Courage that risks everything counts for the most.',
    signatureDetail:
      "The flying chariot trails a ribbon of golden light across the sky; the demon's lair is wreathed in sickly green smoke that clears to warm color the instant Padmavati is freed.",
    sceneBeats: [
      'Court announcement',
      'The kidnapping',
      "The scholar's vision",
      'The flying chariot built',
      'The battle',
      'Homecoming',
    ],
  }),
  t({
    id: 'tale-02',
    order: 2,
    title: 'The Four Learned Brothers',
    moodTag: 'forest-mountain',
    cast: ['Four Brothers', 'A Lost Child'],
    teaser: 'Four brothers, four gifts — but which one really saved the day?',
    summary:
      "Four brothers each master one skill from their teacher. When a traveler's child goes missing, each brother's gift plays a part in finding and saving her.",
    riddle: {
      question: 'Whose gift mattered most?',
      choices: [
        'The tracker who found her path',
        'The healer who calmed her fright',
        'None alone — together they saved her',
      ],
      wiseAnswerIndex: 2,
      explanation: 'Each gift was only complete because all four worked together as one.',
    },
    moral: 'Real skill is knowing how to work together.',
    signatureDetail:
      "Each brother's skill flashes as its own colored light-trail when used (amber footprints for the tracker, blue sparks for the craftsman, a silver arc for the swordsman, soft green for the healer) — a young child can follow whose turn it is by color alone.",
    sceneBeats: [
      'The lesson with their teacher',
      'The child goes missing',
      'Tracking',
      'The river crossing',
      'The rescue',
      'Reunion',
    ],
  }),
  t({
    id: 'tale-03',
    order: 3,
    title: 'The Three Sensitive Men',
    moodTag: 'palace-court',
    cast: ['Three Noblemen', 'King Prasenajit'],
    teaser: 'Three men claim to be the most delicate in the kingdom!',
    summary:
      'Three men each boast they are the most delicate person alive. A testing king puts each claim to the test.',
    riddle: {
      question: 'Who is truly the most delicate?',
      choices: [
        'Hurt by a single flower petal',
        "Can't sleep near a bright light",
        'Feels pain from a far-off sound alone',
      ],
      wiseAnswerIndex: 2,
      explanation: 'The others at least had contact with the thing that hurt them — he had none at all.',
    },
    moral: "Look closely before you believe a boast.",
    signatureDetail:
      'The single petal drifts in on an exaggerated slow-motion beat; the far-off-sound test is visualized as a faint ripple of light traveling the length of the hall to reach his ear.',
    sceneBeats: ['The boast', "The king's challenge", 'Each test in turn', 'The verdict'],
  }),
  t({
    id: 'tale-04',
    order: 4,
    title: 'The Prince and the Clever Maiden',
    moodTag: 'river',
    cast: ['Prince Vajramukut', 'His Clever Friend', "Merchant's Daughter"],
    teaser: 'A silent girl, a secret code, and a prince who needs a clever friend!',
    summary:
      'A prince falls for a shy girl who answers only in gestures. His clever friend decodes each one and helps him find her honestly.',
    riddle: {
      question: 'Who truly won her heart — the prince, or the friend who understood her?',
      choices: ['The prince', 'The friend', 'Both, fairly'],
      wiseAnswerIndex: 2,
      explanation: "Her heart chose the prince, but without his friend's cleverness they'd never have found each other.",
    },
    moral: 'Love and cleverness both deserve credit.',
    signatureDetail:
      'Each silent gesture hangs in the air for a beat as a soft glowing sign-shape before dissolving, so a child can try to "read" it alongside the friend solving it.',
    sceneBeats: [
      'The lake meeting',
      'The silent gestures',
      'The friend decodes them',
      'The journey to find her',
      "The family's blessing",
    ],
  }),
  t({
    id: 'tale-05',
    order: 5,
    title: "The Merchant's Son and the Princess",
    moodTag: 'village-road',
    cast: ["Merchant's Son", 'Princess in Disguise'],
    teaser: 'A princess in disguise, a stolen purse, and an honest heart!',
    summary:
      "A princess travels in disguise. A merchant's son helps her honestly when her purse is stolen, refusing any reward.",
    riddle: {
      question: 'Did the merchant’s son deserve a royal reward for a kindness he thought was small?',
      choices: ['Yes', 'No', "Only if he'd asked for it"],
      wiseAnswerIndex: 0,
      explanation: 'True kindness is worth more, not less, for being given without expecting anything back.',
    },
    moral: 'The best kindness expects nothing in return.',
    signatureDetail:
      'The only genuinely bustling-crowd scene in the library — colorful sails, hanging lanterns over water, a working-harbor energy that feels different from every palace or forest tale.',
    sceneBeats: ['The disguise', 'The theft', 'The honest help', 'The reveal', 'The reward'],
  }),
  t({
    id: 'tale-06',
    order: 6,
    title: 'The Brahmin, the Thief, and the Demon',
    moodTag: 'guardian-lair',
    cast: ['Traveling Brahmin', 'Reformed Thief', 'Guardian Yaksha'],
    teaser: 'A scholar, a thief, and a spirit guardian must cross together!',
    summary:
      'Three unlikely travelers must cross a dangerous ravine together, each contributing one thing the others lack.',
    riddle: {
      question: 'Which of the three deserves the greatest thanks?',
      choices: ['The scholar who knew the path', 'The thief who built the bridge and said nothing', 'The yaksha who blessed their passage'],
      wiseAnswerIndex: 1,
      explanation: 'He helped without being asked and without needing credit.',
    },
    moral: 'The quietest kindness is often the greatest.',
    signatureDetail:
      'The ravine is shot low and wide for genuine (kid-safe) scale and height, and each plank of the rope bridge lights up gold the instant it is laid, marking visible progress across the gap.',
    sceneBeats: ['The meeting at the crossroads', 'The ravine', 'Each contribution', "The yaksha's reveal", 'Safe passage'],
  }),
  t({
    id: 'tale-07',
    order: 7,
    title: 'The Faithful Wife',
    moodTag: 'forest-mountain',
    cast: ['Madanasena', 'Her Husband', 'A Thief'],
    teaser: 'An old promise, a long road, and a thief who learns something new.',
    summary:
      'Before her wedding, Madanasena made an innocent promise to visit an old friend. Her husband lets her keep her word, and even a thief on the road is moved by her honesty.',
    riddle: {
      question: 'Who made the truest sacrifice — the husband, the friend, or the thief?',
      choices: ['The husband', 'The old friend', 'The thief'],
      wiseAnswerIndex: 2,
      explanation: 'The others had reasons of love or friendship — he gave up an easy prize for a stranger’s honesty alone.',
    },
    moral: 'Honesty can move even the most unlikely heart.',
    signatureDetail:
      'Unusually silver-bright moonlight on the road, and the thief is deliberately staged relaxed and unthreatening — cloaked, no weapon drawn — so the "danger" reads as narrative tension, not visual menace.',
    sceneBeats: ['The old promise', 'The wedding night', "The husband's choice", 'The road', "The thief's test", 'Safe return'],
  }),
  t({
    id: 'tale-08',
    order: 8,
    title: 'The Three Suitors',
    moodTag: 'river',
    cast: ['Mandaravati', 'Three Devoted Friends'],
    teaser: 'Three friends, one lost love, and a wondrous return.',
    summary:
      'Three friends all love the same kind girl. When she passes away, each honors her differently — until one finds a way to bring her back to life.',
    riddle: {
      question: 'Now that she lives again, who should she marry?',
      choices: [
        'The one who stayed closest and cared for her memorial',
        'The one who carried her memory to the river',
        'The one who studied far away to bring her back',
      ],
      wiseAnswerIndex: 0,
      explanation: 'The other two acted more like a devoted son and a scholar than a husband.',
    },
    moral: 'Devotion shows most in staying close, day after day.',
    signatureDetail:
      'The sacred river glows with hundreds of floating diya lamps; her return to life is shown purely as her silhouette gently filling with warm light — no before/after imagery at all.',
    sceneBeats: ['The friendship', 'Her passing', 'Three kinds of devotion', 'The discovery', 'Her return', 'The choice'],
  }),
  t({
    id: 'tale-09',
    order: 9,
    title: 'The Brave Prince',
    moodTag: 'ocean-wonder',
    cast: ['Sattvasheela the Attendant', 'A King', 'A Sea-Princess'],
    teaser: 'A quiet attendant dives into the unknown — and finds a whole kingdom below the sea!',
    summary:
      'An overlooked, loyal attendant dives fearlessly into the ocean chasing a mystery and discovers a hidden undersea kingdom.',
    riddle: {
      question: 'Who was braver — the attendant or the king who followed him?',
      choices: ['The attendant', 'The king', 'Equally brave'],
      wiseAnswerIndex: 0,
      explanation: 'He leapt in not knowing what waited below; the king leapt in already knowing.',
    },
    moral: 'The bravest step is the one into the unknown.',
    signatureDetail:
      'The single splashiest camera move in the whole library — a full, unbroken dive-transition from chaotic surface waves into silent, glowing underwater calm.',
    sceneBeats: ['Years of quiet loyalty', 'The voyage', 'The ocean mystery', 'The dive', 'The undersea kingdom', 'The king follows'],
  }),
  t({
    id: 'tale-10',
    order: 10,
    title: 'The King and the Ascetic',
    moodTag: 'ocean-wonder',
    cast: ['A Wise Minister', 'A Young King'],
    teaser: 'A minister leaves quietly — and teaches a king everything, without saying a word.',
    summary:
      "Rumors accuse a kingdom's minister of greed, though he carries the kingdom quietly. He leaves humbly on a pilgrimage, and without meaning to, teaches the young king what ruling really takes.",
    riddle: {
      question: 'Who showed the greater wisdom — the minister who left quietly, or the king who finally stepped up?',
      choices: ['The minister', 'The king', 'Both'],
      wiseAnswerIndex: 2,
      explanation: "Wisdom isn't only in one grand act — it's the minister's patience and the king's willingness to change.",
    },
    moral: 'Wisdom can teach without ever raising its voice.',
    signatureDetail:
      'The wondrous sight gets the site\'s one genuinely dreamlike color grade — desaturated everywhere except the golden tree itself, making it visually unmistakable from any other scene.',
    sceneBeats: ['The rumor', "The minister's quiet choice", 'His travels', 'A wondrous sight far away', 'The king hears of it', 'The king rules in earnest'],
  }),
  t({
    id: 'tale-11',
    order: 11,
    title: 'The Prince Who Kept His Promise',
    moodTag: 'palace-court',
    cast: ['A Prince', "A Rival Kingdom's Messenger"],
    teaser: "A promise made long ago comes at the highest cost imaginable.",
    summary:
      'A prince promises a dying ally he will protect that ally’s kingdom no matter the cost. Years later, keeping that promise means giving up something he badly wants.',
    riddle: {
      question: 'Was it right to keep an old promise even at great personal cost?',
      choices: ['Yes', 'No', 'Only if it was easy'],
      wiseAnswerIndex: 0,
      explanation: 'A promise made freely is worth more than convenience found later — that is exactly what makes it a promise.',
    },
    moral: 'A promise is worth keeping precisely when it is hard.',
    signatureDetail:
      "A small keepsake (a carved seal) from the dying ally stays visible in-frame throughout the tale, physically tying the years-later choice back to the original promise.",
    sceneBeats: ["The dying ally's request", 'The vow', 'Years pass', 'The cost becomes clear', 'The choice', 'The kept promise'],
  }),
  t({
    id: 'tale-12',
    order: 12,
    title: 'The Four Brothers and the Lion',
    moodTag: 'forest-mountain',
    cast: ['Four Brothers'],
    teaser: 'Four clever brothers bring some old bones back to life... maybe too quickly!',
    summary:
      'Four brothers, proud of their skills, assemble old bones, flesh them out, and breathe in life — only to realize too late it was a lion.',
    riddle: {
      question: 'Whose fault was it that the lion came back to life?',
      choices: ['Only the youngest', 'Only the one who gave it breath', 'All four, equally'],
      wiseAnswerIndex: 2,
      explanation: 'Each had a chance to stop and think about what they were bringing back, and none did until too late.',
    },
    moral: 'Skill without thinking first can be dangerous.',
    signatureDetail:
      "The bones assemble in a fast, fun magic-trick-style flourish (never gory), and the color grade shifts a full stop cooler the instant the lion's eyes open — a visual uh-oh before anyone says a word.",
    sceneBeats: ['The training', 'Finding the bones', 'Each skill shown off in turn', 'The lion wakes', 'The lesson learned'],
  }),
  t({
    id: 'tale-13',
    order: 13,
    title: 'The Self-Sacrificing Prince',
    moodTag: 'temple-divine',
    cast: ['Dhavala', 'His Brother-in-Law', 'Madanasundari', 'Goddess Gauri'],
    teaser: 'A goddess grants a miracle... but mixes something up along the way!',
    summary:
      'At a temple, two devoted men make ceremonial offerings out of love. Madanasundari prays so sincerely that the goddess restores them both to life — but mixes up which head belongs to which body.',
    riddle: {
      question: 'Which one is truly her husband?',
      choices: [
        'Whichever one has her husband’s head',
        'Whichever one has her husband’s body',
        "Whichever one she likes better",
      ],
      wiseAnswerIndex: 0,
      explanation: 'The head is what makes someone who they truly are.',
    },
    moral: 'What makes someone themselves runs deeper than appearances.',
    signatureDetail:
      "The goddess's mercy is shown purely as warm gold particle light gathering and pulsing around the temple — the offerings themselves are never shown, only their glowing aftermath.",
    sceneBeats: ['The temple', 'The offering', 'The second offering', "Madanasundari's prayer", "The goddess's mercy", 'The mix-up'],
  }),
  t({
    id: 'tale-14',
    order: 14,
    title: "The Merchant's Daughter",
    moodTag: 'forest-mountain',
    cast: ["Merchant's Daughter", 'A Band of Bandits'],
    teaser: 'Bandits block the road — but this girl has a much better idea than fighting.',
    summary:
      "A merchant's daughter is stopped by bandits demanding a toll. She outwits them with a clever riddle-bet, winning safe passage for the whole caravan.",
    riddle: {
      question: 'Was it wiser to fight, run, or outsmart them?',
      choices: ['Fight', 'Run', 'Outsmart them'],
      wiseAnswerIndex: 2,
      explanation: 'She kept everyone safe and lost nothing, which neither fighting nor fleeing could guarantee.',
    },
    moral: 'A clever mind can win what force cannot.',
    signatureDetail:
      "The caravan's cargo — dyed silks, spice-sacks, painted pottery — becomes the whole scene's palette, making this the single most saturated, market-day-colorful environment in the library.",
    sceneBeats: ['The caravan sets out', 'The bandits appear', 'The demand', 'The riddle-bet', 'The clever win', 'Safe passage'],
  }),
  t({
    id: 'tale-15',
    order: 15,
    title: 'The Wise Minister',
    moodTag: 'ocean-wonder',
    cast: ['Minister Deerghadarshee', 'A Young King', 'A Kind Merchant'],
    teaser: 'A minister sails to a golden island that no one else has ever seen.',
    summary:
      'Falsely rumored to be greedy, a minister leaves quietly on a pilgrimage, crosses the sea, and witnesses a wondrous sight no one else has seen.',
    riddle: {
      question: 'Did leaving quietly, without defending himself, make the minister look weak?',
      choices: ['Yes', 'No', 'Only to strangers'],
      wiseAnswerIndex: 1,
      explanation: "A truly wise person doesn't need to shout to be believed — time and character prove it for them.",
    },
    moral: 'True character proves itself without needing to argue.',
    signatureDetail:
      "Deliberately echoes Tale 10's 'wonder' grade (both are things witnessed, not fought for) but framed from a gently rolling ship's deck, so it reads as a real voyage rather than a repeat of the same scene.",
    sceneBeats: ['The false rumor', 'The quiet choice to travel', 'The sea voyage', "The golden island's wonder", 'The journey home', 'Vindication'],
  }),
  t({
    id: 'tale-16',
    order: 16,
    title: 'The King Who Gave Everything',
    moodTag: 'temple-divine',
    cast: ['Veeravara the Guard', 'His Family', 'King Shudraka'],
    teaser: "A whole family offers everything for their king — and he gives something back.",
    summary:
      "A loyal gate-guard's family, one after another, offers everything to save the king. The king, who secretly watched it all, offers his own life in return.",
    riddle: {
      question: 'Who was the greatest among them all?',
      choices: ['The guard', 'His family', 'The king'],
      wiseAnswerIndex: 2,
      explanation: 'His servants only did their duty; he alone was willing to give everything for someone who owed him nothing back.',
    },
    moral: 'True greatness gives without being owed anything.',
    signatureDetail:
      "The site's only real weather event — visible wind-driven rain and swinging lanterns at the gate — which fully calms into still night air the instant the family's devotion is offered.",
    sceneBeats: ['The storm-night watch', 'The vision', 'The family’s devotion, one by one', 'The king watching in secret', 'The king’s own offering', 'All are restored'],
  }),
  t({
    id: 'tale-17',
    order: 17,
    title: 'The Three Brahmins',
    moodTag: 'palace-court',
    cast: ['Three Fussy Brothers', 'King Prasenajit'],
    teaser: 'Three brothers argue about who is too delicate to touch a tortoise!',
    summary:
      'Three brothers argue about who is too refined to touch a simple tortoise. A king tests each claim to see who is telling the truth.',
    riddle: {
      question: "Which brother's claim was most impressive?",
      choices: [
        'The one with impossibly sensitive taste',
        'The one with impossibly sensitive smell',
        'The one with impossibly sensitive touch',
      ],
      wiseAnswerIndex: 2,
      explanation: 'A single hair hidden under seven mattresses left a real mark — proof that could be checked on the spot.',
    },
    moral: 'A claim proven with evidence beats one only spoken.',
    signatureDetail:
      'Played for genuine comedy — exaggerated close-up inserts for each test (the single hair, a lifted mattress corner), the most outright funny staging in the whole library.',
    sceneBeats: ['The tortoise task', 'The argument', 'The journey to the king', 'Each test in turn', 'The proof', 'The verdict'],
  }),
  t({
    id: 'tale-18',
    order: 18,
    title: 'The Heroic Queen',
    moodTag: 'palace-court',
    cast: ['Queen Chandravati', 'A Wounded King'],
    teaser: 'While the king lies wounded, someone else quietly saves the whole kingdom.',
    summary:
      "While her king lies wounded, a queen quietly organizes the kingdom's defense herself, using clever strategy to turn back an invading army.",
    riddle: {
      question: 'Once the truth came out, who truly saved the kingdom?',
      choices: ['The king', 'The queen', 'The army alone'],
      wiseAnswerIndex: 1,
      explanation: 'Courage that goes unseen is still courage, and hers may be greater for having asked for no credit.',
    },
    moral: 'Quiet courage is still courage.',
    signatureDetail:
      "The site's one real 'strategy' sequence — a torch-lit map table with glowing troop-movement light-trails across a miniature terrain model; actual combat is never shown on screen.",
    sceneBeats: ['The king is wounded', 'The queen steps up quietly', 'Rallying the people', 'The clever defense', 'The invaders turned back', 'The truth revealed'],
  }),
  t({
    id: 'tale-19',
    order: 19,
    title: 'The Princess and the Parrot',
    moodTag: 'palace-court',
    cast: ['Princess Chandraprabha', 'Vidagdha the Parrot'],
    teaser: 'A wise parrot solves a royal puzzle no one else could crack!',
    summary:
      "A princess owns a remarkably wise parrot. When a dispute stumps every advisor, she quietly asks her parrot, who untangles it in one clever sentence.",
    riddle: {
      question: 'Should the princess take credit for her parrot’s wisdom?',
      choices: ['Yes, fully', 'No, never mention it', 'Share it plainly and honestly'],
      wiseAnswerIndex: 2,
      explanation: 'Knowing whom to ask is its own kind of wisdom, but pretending the idea was entirely hers would not be honest.',
    },
    moral: 'Honesty about help is its own kind of wisdom.',
    signatureDetail:
      'Vidagdha gets his own small character-performance loop (head-tilts, feather-fluffs, a proud little chest-puff) — the first non-Vikram/Betal character in the library with dedicated personality animation.',
    sceneBeats: ["The court's dispute", 'No advisor can solve it', 'The princess consults her parrot', 'The clever answer', 'The credit given honestly'],
  }),
  t({
    id: 'tale-20',
    order: 20,
    title: 'The Prince and the Yaksha',
    moodTag: 'guardian-lair',
    cast: ['A Prince', 'His Brothers', 'A Guardian Yaksha'],
    teaser: "A magical lake, a mysterious voice, and riddles that must be answered honestly.",
    summary:
      "A prince's brothers fall as if dead after ignoring a warning at an enchanted lake. Only the prince stops, listens, and answers the guardian's riddles patiently and honestly.",
    riddle: {
      question: "What saved the brothers in the end — the prince's strength, or something else?",
      choices: ['His strength', 'His patience and honesty', 'Luck'],
      wiseAnswerIndex: 1,
      explanation: 'Patience and honesty, not strength, are what answered the yaksha correctly.',
    },
    moral: 'Patience and honesty solve what strength cannot.',
    signatureDetail:
      "The lake's surface itself is the 'character' — it ripples into a suggestion of eyes and a mouth when the yaksha speaks, rather than giving the yaksha a separate humanoid model to build.",
    sceneBeats: ['The forest lake', "The brothers' warning ignored", 'They fall', 'The prince listens', 'The riddles answered', 'The brothers wake'],
  }),
  t({
    id: 'tale-21',
    order: 21,
    title: 'The Two Friends',
    moodTag: 'village-road',
    cast: ['A Merchant Friend', 'A Soldier Friend'],
    teaser: "Two old friends, two very different lives — and a quiet debt repaid.",
    summary:
      'Two childhood friends grow up on different paths. When the wealthier one falls on hard times, the other quietly repays every childhood kindness without ever mentioning it.',
    riddle: {
      question: 'Is a friendship only equal when both sides have equal fortune?',
      choices: ['Yes', 'No', 'Only if they say so'],
      wiseAnswerIndex: 1,
      explanation: 'Real friendship is proven exactly when fortunes are unequal and help is given without being asked.',
    },
    moral: 'True friendship shows most when fortunes differ.',
    signatureDetail:
      'The years-apart jump is told through one continuous camera move across a single tree in frame going from bare branches to full bloom, instead of a hard cut.',
    sceneBeats: ['The childhood friendship', 'Years apart', 'Hard times', 'The soldier hears', 'The quiet help', 'Reunion'],
  }),
  t({
    id: 'tale-22',
    order: 22,
    title: 'The Devoted Son',
    moodTag: 'forest-mountain',
    cast: ['A Devoted Son', 'His Aging Parents', 'A Passing King'],
    teaser: 'A son carries his parents up a mountain — and someone secretly clears his path.',
    summary:
      'A son carries his aging parents on a long pilgrimage, refusing an easier road. A traveling king quietly clears the hardest part of the path without revealing who did it.',
    riddle: {
      question: 'Who showed greater devotion — the son who carried them, or the king who helped in secret?',
      choices: ['The son', 'The king', 'Both, differently'],
      wiseAnswerIndex: 2,
      explanation: "The son's devotion was to people he loved; the king's was to a stranger's love he simply respected.",
    },
    moral: 'Devotion can honor even a stranger’s love.',
    signatureDetail:
      'The shoulder-baskets swing in rhythm with the walk cycle as a deliberate, gentle repeating motion held on-screen longer than usual — one of the only times the site lingers, for emotional weight.',
    sceneBeats: ['The promise', 'The mountain path', 'The shoulder-baskets', 'The king observes', 'The secret help', "The journey's safe end"],
  }),
  t({
    id: 'tale-23',
    order: 23,
    title: 'The Loyal Servant',
    moodTag: 'palace-court',
    cast: ['A Palace Servant', 'A Scheming Courtier'],
    teaser: 'A tempting offer, a real need, and a servant who says no anyway.',
    summary:
      "A poor servant is offered a fortune to look away during a theft. Tempted but resolute, he refuses and exposes the plot at real personal risk.",
    riddle: {
      question: "What made the servant's loyalty more impressive than an easy promise would suggest?",
      choices: [
        'He didn’t need the money',
        'He needed the money and still said no',
        'He was never really tempted',
      ],
      wiseAnswerIndex: 1,
      explanation: "Loyalty tested by nothing isn't loyalty at all — his was tested by real need.",
    },
    moral: 'Loyalty means most when it costs something.',
    signatureDetail:
      "The treasury gold catches light in a deliberately tempting, gleaming way during the offer, then goes flat and dull-lit the instant the servant refuses — light doing the moral work instead of dialogue.",
    sceneBeats: ['The offer', 'The temptation', 'The choice', 'Exposing the plot', "The king's gratitude"],
  }),
  t({
    id: 'tale-24',
    order: 24,
    title: 'The Clever Judge',
    moodTag: 'village-road',
    cast: ['Two Farmers', 'A Clever Judge'],
    teaser: 'Two farmers, one field, and a test only the truth can pass.',
    summary:
      'Two farmers each claim the same field. Rather than guess, a judge asks each to describe exactly what they planted — a test only the true farmer could answer.',
    riddle: {
      question: "Was the judge's test truly fair to both men?",
      choices: ['Yes', 'No', 'Only to the louder farmer'],
      wiseAnswerIndex: 0,
      explanation: "It didn't rely on who argued louder, only on who actually knew the truth — the fairest kind of test there is.",
    },
    moral: 'The fairest test rewards truth, not volume.',
    signatureDetail:
      'The disputed field gets one brief, direct overhead shot — like a page from a storybook — the only top-down camera angle used anywhere in the library.',
    sceneBeats: ['The dispute', 'Both farmers equally certain', "The judge's clever test", 'The details asked', 'The truth revealed', 'The field returned'],
  }),
  t({
    id: 'tale-25',
    order: 25,
    title: 'The Final Tale of Betal',
    moodTag: 'triumphant',
    cast: ['Vikram', 'Betal', 'Kshantishila'],
    teaser: 'The last riddle of all — and the truth about why Betal tells these tales.',
    summary:
      "For the first time in twenty-five tales, Vikram cannot answer Betal's riddle — and in his silence, he uncovers Kshantishila's true scheme and turns it back on him in a burst of light.",
    riddle: {
      question: 'Out of everything in the whole kingdom, what do you think Vikram wished for?',
      choices: [
        'A mountain of gold',
        'That these stories be told forever',
        'A magical new kingdom',
      ],
      wiseAnswerIndex: 1,
      explanation: "Vikram asked only that these twenty-five stories be told and told again, forever, to anyone who'd listen.",
    },
    moral: 'A good story, shared freely, is its own treasure.',
    signatureDetail:
      "The only tale allowed to break the 'one background per beat' rule — the impossible riddle is staged with the two children's family tree floating as a glowing diagram between Vikram and Betal, and the finale's light that banishes Kshantishila deliberately reuses the exact gold-particle language from the Home Page origin sequence, so the whole site visually rhymes from its first scene to its last.",
    sceneBeats: [
      'The impossible riddle',
      "Vikram's silence",
      'The walk in silence',
      'Kshantishila revealed',
      "Betal's counsel",
      'The sorcerer undone in light',
      'The wish granted',
      'The tree glows fully — all 25 lanterns lit',
    ],
  }),
];

export const getTaleById = (id) => TALES.find((tale) => tale.id === id);

export type Premium = "slushie" | "union";

export type Choice = {
  id: string;
  label: string;
  tag: string;
  lean: string;
  resolve: string;
  line: string;
  premium?: Premium;
};

export type Scene = {
  id: string;
  kicker: string;
  intro: string;
  choices: Choice[];
};

export const SCENES: Scene[] = [
  {
    id: "open",
    kicker: "Clock-in",
    intro:
      "The lot is a dark lake with painted lines. Bite-Size sits in it like a lit tooth. Your name tag is already tired. How do you open the night?",
    choices: [
      {
        id: "neon",
        label: "Flick the OPEN neon",
        tag: "Neon",
        lean: "The lot can see you. So can management.",
        resolve:
          "The neon stutters awake and decides, generously, to stay pink. The whole lot can see you. That was the point, and also the problem.",
        line: "You woke the neon, and the lot woke with it.",
      },
      {
        id: "dark",
        label: "Dark sign, side window only",
        tag: "Unlit",
        lean: "Quieter night. Worse tips. Better secrets.",
        resolve:
          "You leave the sign sleeping and slide the side window six inches. The night has to want you specifically. A few things do.",
        line: "You left the sign dark and made the night ask twice.",
      },
      {
        id: "mop",
        label: "Prop the door with the mop",
        tag: "Unlatched",
        lean: "The parking lot clocks in without a badge.",
        resolve:
          "The mop becomes a doorstop and, briefly, an employee. Warm air, moths, and one plastic bag clock in without badges.",
        line: "You unlatched the door and let the lot wander in.",
      },
      {
        id: "candle",
        label: "A birthday candle on the roller",
        tag: "Candle",
        lean: "Morale goes up. So does the fire code.",
        resolve:
          "You balance a birthday candle on the hot-dog roller. The dogs turn like slow planets. Nobody asked whose birthday. The flame is happy to be vague.",
        line: "You lit a birthday candle for nobody in particular.",
      },
      {
        id: "early",
        label: "Clock in twelve minutes early",
        tag: "Punctual",
        lean: "Corporate will remember. Unfortunately.",
        resolve:
          "You clock in twelve minutes early. Somewhere a spreadsheet grows a feeling and does not know where to file it.",
        line: "You clocked in early, and the spreadsheet felt it.",
      },
    ],
  },
  {
    id: "guest",
    kicker: "First through the door",
    intro: "The door has an opinion about who belongs here. Who gets the counter?",
    choices: [
      {
        id: "kid",
        label: "A kid in a receipt cape",
        tag: "Prophecy",
        lean: "The night grows a plot.",
        resolve:
          "The kid's cape is sixteen yards of Bite-Size receipts. Their napkin says, in pencil, YOUR SHIFT ENDS WHEN THE SKY ADMITS IT. They order nothing. They are waiting to see what kind of adult you are.",
        line: "A kid in a receipt cape brought a napkin prophecy.",
      },
      {
        id: "ex",
        label: "Your ex, raccoon and all",
        tag: "Raccoon",
        lean: "Personal, loud, soft in the middle.",
        resolve:
          "Your ex is in the doorway wearing a raccoon that has opinions. “Don't,” they say, which is how they say hello. The raccoon studies the jerky like a former coworker.",
        line: "Your ex arrived wearing a raccoon with opinions.",
      },
      {
        id: "nurse",
        label: "A nurse who does not blink",
        tag: "Nurse",
        lean: "Kindness counts as inventory.",
        resolve:
          "The nurse's scrubs used to be green. She sets both hands on the counter like it might be a chart. “I have nine minutes,” she says. “Use them like medicine.”",
        line: "A nurse who had not blinked since Thursday gave you nine minutes.",
      },
      {
        id: "bees",
        label: "A health inspector made of bees",
        tag: "Bees",
        lean: "This ends in a citation or a coronation.",
        resolve:
          "The suit is beige. The suit is bees. A laminated badge swings where a heart would be. They hum your permit number in a chord that is almost a compliment.",
        line: "A health inspector made of bees hummed your permit number.",
      },
      {
        id: "machine",
        label: "Nobody. The machine says your name",
        tag: "Machine",
        lean: "You are the customer.",
        resolve:
          "The door does not open. The slushie machine clears a throat it does not have and says your name the way a parent says it from another room. The blue flavor turns, slowly, to look at you.",
        line: "Nobody came in. The slushie machine said your name.",
      },
    ],
  },
  {
    id: "offer",
    kicker: "What you put on the counter",
    intro: "They are at the counter. What do you put in front of them?",
    choices: [
      {
        id: "dog",
        label: "The ancient hot dog",
        tag: "Hot dog",
        lean: "A gift, a liability, and a friend.",
        resolve:
          "You serve the senior dog. It leaves the roller with the dignity of a retired general. Nobody asks what it has seen. Everybody should.",
        line: "You served the hot dog that has been rotating since the seventies.",
      },
      {
        id: "rumor",
        label: "A rumor in a paper cup",
        tag: "Rumor",
        lean: "It spreads. It cannot be recalled.",
        resolve:
          "You pour a rumor into a paper cup and lid it before it changes its mind. It is warm. It is about someone in this lot. It might be about you.",
        line: "You lidded a rumor in a paper cup and let it leave.",
      },
      {
        id: "gummy",
        label: "The forbidden gummy",
        tag: "Gummy",
        lean: "Contraband. The night gets stranger.",
        resolve:
          "Under the register, in a tin labeled BUTTONS, is the gummy. Grape, allegedly. It glows like a tiny exit sign. You set it on a napkin as if that made it legal.",
        line: "You put the glowing gummy on a napkin and called it service.",
      },
      {
        id: "tag",
        label: "Your own name tag",
        tag: "Name tag",
        lean: "You get harder to file.",
        resolve:
          "You unclip your name and slide it across the counter. Without it, the cameras hesitate. To corporate, a person with no name tag is weather.",
        line: "You gave away your name tag and became weather.",
      },
      {
        id: "listen",
        label: "Nothing. You listen",
        tag: "Silence",
        lean: "Rare. The night softens.",
        resolve:
          "You sell nothing. You lean on the counter and listen until the fluorescents dim out of politeness. The silence costs corporate money. It pays you another way.",
        line: "You sold nothing and listened until the lights got shy.",
      },
      {
        id: "slush",
        label: "Sky-flavored slushie",
        tag: "Sky slush",
        lean: "The ceiling starts taking orders.",
        resolve:
          "You pull a slushie the color of four in the morning over the ocean. It tastes like altitude and unpaid overtime. The ceiling leans down to sip.",
        line: "You served a slushie that tasted like altitude.",
        premium: "slushie",
      },
    ],
  },
  {
    id: "snap",
    kicker: "What snaps",
    intro: "The kiosk has been patient for years. Tonight it picks one thing to stop doing.",
    choices: [
      {
        id: "freezer",
        label: "The freezer will not shut",
        tag: "Freezer",
        lean: "Something in there is keeping time.",
        resolve:
          "The freezer door sighs open and stays that way, like a mouth about to tell on you. Cold rolls over your shoes. From the back, a metronome that is not a metronome.",
        line: "The freezer sighed open and would not take it back.",
      },
      {
        id: "lottery",
        label: "A lottery ticket that says LATER",
        tag: "LATER",
        lean: "Hope, postponed on paper.",
        resolve:
          "The lottery terminal chirps, thinks, and prints a ticket whose only number is the word LATER. It is still warm. It feels like a verdict you can pocket.",
        line: "The lottery terminal printed LATER and called it a winner.",
      },
      {
        id: "tuesday",
        label: "The ceiling leaks Tuesday",
        tag: "Tuesday",
        lean: "Time gets on the merchandise.",
        resolve:
          "A drop hits the counter. It is not water. It is Tuesday — specifically a Tuesday you already worked. The nachos are now chronologically compromised.",
        line: "The ceiling leaked a Tuesday you had already finished.",
      },
      {
        id: "patience",
        label: "Your patience quits",
        tag: "Patience",
        lean: "You become the incident.",
        resolve:
          "Your patience climbs out of you, sets its keys on the counter, and leaves by whichever exit is ruder. You are still here. You are just less buffered.",
        line: "Your patience quit, left its keys, and did not hug you.",
      },
    ],
  },
  {
    id: "ally",
    kicker: "Who you side with",
    intro: "You get one call. Who do you side with?",
    choices: [
      {
        id: "corp",
        label: "Call corporate",
        tag: "Corporate",
        lean: "Protected. Also owned.",
        resolve:
          "Corporate picks up on ring one. The voice is hold music that learned a language. “We see the incident,” it says. “We have always seen the incident.” They offer a script and a slightly smaller soul.",
        line: "You called corporate, and corporate was already watching.",
      },
      {
        id: "mom",
        label: "Call your mom",
        tag: "Mom",
        lean: "Backup is coming. It has Tupperware.",
        resolve:
          "Your mom answers like she was already in the driveway. “I felt the kiosk,” she says, which is not a sentence she should know. She is bringing Tupperware and a baseball bat she calls Negotiation.",
        line: "You called your mom. She was already on the way.",
      },
      {
        id: "ice",
        label: "Ask the thing in the ice machine",
        tag: "Ice thing",
        lean: "An old tenant. It remembers favors.",
        resolve:
          "You knock twice on the ice machine, which is the lease. The thing inside has been polite for years. Tonight it speaks in crushed ice: it can fix this, for a story you were saving.",
        line: "You asked the ice machine, and it named its price.",
      },
      {
        id: "none",
        label: "Call nobody. Wipe the counter",
        tag: "No one",
        lean: "The night picks its own villain.",
        resolve:
          "You wipe the counter in slow circles and call no one. Alliances form in the lot without you. One of them waves. You do not wave back. This is a management style.",
        line: "You called no one and wiped the counter until the night chose.",
      },
    ],
  },
  {
    id: "dawn",
    kicker: "How dawn files you",
    intro: "The lot goes the color of a receipt left in a window. How do you file the night?",
    choices: [
      {
        id: "walk",
        label: "Lock up and walk",
        tag: "Walked off",
        lean: "You leave. It follows a little.",
        resolve:
          "You lock the door, pocket the key, and walk toward the highway. The sunrise has paperwork. You do not look. Your shoes know the way better than your name does.",
        line: "At dawn you locked up and walked, and did not read the sunrise.",
      },
      {
        id: "stay",
        label: "Stay for every next shift",
        tag: "Stayed",
        lean: "Immortal. Underpaid.",
        resolve:
          "You do not leave. The schedule refreshes and your name is on all of it, including days that do not exist yet. The roller keeps turning. So do you.",
        line: "You stayed. The next shift was you. The one after that, too.",
      },
      {
        id: "burn",
        label: "Burn the receipt tape",
        tag: "No tape",
        lean: "No records. No alibi.",
        resolve:
          "You feed the receipt tape to the flame. Numbers go up as smoke. Accounting will call this weather and, for once, accounting will be right.",
        line: "You burned the receipt tape and let the numbers become weather.",
      },
      {
        id: "keys",
        label: "Hand over the keys",
        tag: "Keys",
        lean: "Someone else wears the night.",
        resolve:
          "You hold out the keys. Whoever came through first takes them like they have been practicing. You clock out. The clock is not sure you were an employee or a phase.",
        line: "You handed off the keys and clocked out of being a person.",
      },
      {
        id: "soda",
        label: "Sign the report in orange soda",
        tag: "Orange sign",
        lean: "Official. Sticky. Permanent.",
        resolve:
          "You sign the incident in orange soda. The stain crawls into your handwriting, then into a better handwriting. This is the official version. It will outlive the building.",
        line: "You signed the night in orange soda, and the stain took the job.",
      },
      {
        id: "union",
        label: "Unionize the raccoons",
        tag: "Local 404",
        lean: "A new company. You are management again.",
        resolve:
          "By dawn the raccoons have a local, a logo, and a grievance about the jerky. You sign the charter on a napkin. Bite-Size becomes a subsidiary of something with paws. You are, horribly, valued.",
        line: "You unionized the raccoons and became middle management again.",
        premium: "union",
      },
    ],
  },
];

export function introFor(scene: number, picks: number[]): string {
  const fallback = SCENES[scene]?.intro ?? "";
  if (scene === 0) return fallback;
  const open = SCENES[0]?.choices[picks[0]]?.id;
  const guest = SCENES[1]?.choices[picks[1]]?.id;
  const offer = SCENES[2]?.choices[picks[2]]?.id;
  const snap = SCENES[3]?.choices[picks[3]]?.id;
  const ally = SCENES[4]?.choices[picks[4]]?.id;

  if (scene === 1) {
    return (
      {
        neon: "The neon is pink and the whole lot can see you. Someone is already walking over.",
        dark: "The sign is still dark. Whoever comes has to want you specifically.",
        mop: "The door is propped with the mop. The lot has an invitation.",
        candle: "The candle is still burning on the roller. Someone has noticed.",
        early: "You are twelve minutes early, and the lot knows it. Someone is coming.",
      }[open ?? ""] ?? fallback
    );
  }
  if (scene === 2) {
    return (
      {
        kid: "The kid is at the counter, cape and all, waiting to see what kind of adult you are. What do you put in front of them?",
        ex: "Your ex is at the counter. The raccoon is also at the counter. What do you put down?",
        nurse: "The nurse has nine minutes and both hands on the counter. What do you give her?",
        bees: "The bees are at the counter, humming your permit number. What do you offer?",
        machine: "Nobody came in. The slushie machine said your name. What do you do with that?",
      }[guest ?? ""] ?? fallback
    );
  }
  if (scene === 3) {
    return (
      {
        dog: "The hot dog is on the counter. The kiosk has been patient for years. Tonight it picks one thing to stop doing.",
        rumor: "The rumor is lidded and warm. The kiosk picks this moment to break something.",
        gummy: "The gummy is glowing on a napkin. The kiosk decides it has been patient long enough.",
        tag: "Your name is no longer on you. The kiosk picks one thing to stop doing.",
        listen: "You sold nothing. The silence is expensive. The kiosk picks something to break anyway.",
        slush: "The sky slushie is on the counter and the ceiling is leaning in. Something else gives up.",
      }[offer ?? ""] ?? fallback
    );
  }
  if (scene === 4) {
    return (
      {
        freezer: "The freezer will not shut. Cold is on your shoes. You get one call.",
        lottery: "The ticket says LATER and it is still warm. You get one call about it.",
        tuesday: "Tuesday is pooling on the counter. You get one call.",
        patience: "Your patience left its keys and walked out. You get one call.",
      }[snap ?? ""] ?? fallback
    );
  }
  if (scene === 5) {
    return (
      {
        corp: "Corporate is on the line and already has a script. The lot is going the color of a receipt. How do you file the night?",
        mom: "Your mom is on the way with Tupperware. The lot is going the color of a receipt. How do you file the night?",
        ice: "The ice machine named its price. Dawn is on the lot. How do you file the night?",
        none: "You called no one. The night picked its own side. Dawn is on the lot. How do you file it?",
      }[ally ?? ""] ?? fallback
    );
  }
  return fallback;
}

export const BRIDGE_GUEST_OFFER: Record<string, Record<string, string>> = {
  kid: {
    dog: "The kid studies the hot dog like it might be the prophecy's footnote.",
    rumor: "They hold the cup with both hands. Prophecies hate rumors, which is why they get along.",
    gummy: "The napkin prophecy picks up a glow it did not have in pencil.",
    tag: "The kid pins your name to the cape. The cape gets heavier on purpose.",
    listen: "They talk until the napkin is just a napkin. This counts as a miracle.",
    slush: "They drink the sky and check the napkin. The napkin revises itself, politely.",
  },
  ex: {
    dog: "Your ex takes the dog. The raccoon takes the silence. Division of assets, finally done right.",
    rumor: "They already know the rumor. They were in it. They drink it anyway.",
    gummy: "The raccoon will not touch the gummy. Your ex will. That is the whole relationship.",
    tag: "They clip your name beside the one they never gave back. The raccoon officiates.",
    listen: "“Don't,” they say again, softer, which is how they say thank you.",
    slush: "You split the slushie without discussing it. Muscle memory is a kind of haunting.",
  },
  nurse: {
    dog: "She eats standing up, eyes open, as if calories were a procedure.",
    rumor: "She will not repeat it. Patient confidentiality, she says, and winks with neither eye.",
    gummy: "She holds the gummy to the light like a tablet she does not trust and does not refuse.",
    tag: "She writes your name on her palm, under three other names she is keeping alive.",
    listen: "For nine minutes you are the only chart that does not beep.",
    slush: "She drinks it like electrolytes from a higher floor. Her shoulders drop a quarter inch.",
  },
  bees: {
    dog: "The suit hums approval. Protein is protein, even with seniority.",
    rumor: "The bees pass the cup between themselves. A pollinated rumor has a range.",
    gummy: "The gummy is grape-adjacent, and therefore a diplomatic incident they enjoy.",
    tag: "They laminate your name into the badge. You are now, regrettably, up to code.",
    listen: "You let the chord finish. Inspectors are rarely allowed to finish. The citation stays blank.",
    slush: "They drink through a straw that becomes a hundred straws. The permit hums in tune.",
  },
  machine: {
    dog: "The machine cannot eat. It watches you eat, which is worse and more intimate.",
    rumor: "You pour the rumor into the drip tray. The machine repeats it in slush.",
    gummy: "The glow and the blue get into an argument about which one is the flavor.",
    tag: "You hang your name on the nozzle. The machine says it better than you do.",
    listen: "You listen to a machine that has been listening longer. The score is even.",
    slush: "It serves you a version of itself. You taste recognized, which is not the same as safe.",
  },
};

export const BRIDGE_SNAP_ALLY: Record<string, Record<string, string>> = {
  freezer: {
    corp: "Corporate asks for the temperature. You give them the feeling. They log it as forty degrees.",
    mom: "Your mom slides a casserole into the open freezer and tells the metronome to eat.",
    ice: "The thing in the ice recognizes a cousin. The cold becomes a family meeting.",
    none: "With nobody called, the freezer keeps the minutes. You just lose the feeling in your fingers.",
  },
  lottery: {
    corp: "You read LATER into the phone. Corporate says that ticket is already in their system.",
    mom: "Your mom sticks LATER to an imaginary fridge with a pear-shaped magnet. This is care.",
    ice: "The ice thing asks to keep the ticket. You slide it through the flap. A favor, banked.",
    none: "You pin LATER above the register and let it be the only policy on the wall.",
  },
  tuesday: {
    corp: "Corporate requests that you stop leaking days. You explain that the days are leaking you.",
    mom: "Your mom brings a towel for the Tuesday and holds it like something that might cry.",
    ice: "The ice thing drinks one drop of Tuesday and remembers a shift you have not worked.",
    none: "You let Tuesday pool. The nachos can be next week's problem. They already are.",
  },
  patience: {
    corp: "You read their script with no patience left. It still works. That is the ugly part.",
    mom: "Your mom returns your patience in the Tupperware. It is sulking. It gets in the car.",
    ice: "You trade a saved story, and the ice lends you a colder patience until dawn.",
    none: "Unbuffered, you choose faster. A few of the choices are even good.",
  },
};

export type Legend = {
  id: string;
  ids: [string, string, string, string, string, string];
  title: string;
  rumor: string;
  note: string;
  coda: string;
};

export const LEGENDS: Legend[] = [
  {
    id: "birthday-hive",
    ids: ["candle", "bees", "gummy", "tuesday", "ice", "stay"],
    title: "The Hive Keeps Your Birthday",
    rumor: "Bees remember birthdays when the ceiling leaks a weekday.",
    note: "Candle on the roller. Bees. The gummy. A Tuesday leak. The ice machine. Then stay.",
    coda: "The bees keep the candle. The candle keeps Tuesday. You keep the shift, which is the only birthday that ever stuck. Somewhere in the ice, something sings the permit number in tune.",
  },
  {
    id: "blue-flavor",
    ids: ["dark", "machine", "listen", "freezer", "none", "walk"],
    title: "You and the Blue Flavor",
    rumor: "Leave the sign dark. Let the machine speak. Sell nothing. Then walk.",
    note: "Dark sign. The machine. Listen. Freezer. Call no one. Lock up and walk.",
    coda: "Halfway to the highway you still hear it saying your name, like a flavor it intends to discontinue. You do not go back. You also do not stop answering.",
  },
  {
    id: "filed-early",
    ids: ["early", "kid", "tag", "lottery", "corp", "soda"],
    title: "Filed Before You Arrived",
    rumor: "Clock in early. The napkin already has your signature.",
    note: "Clock in early. The kid. Your name tag. LATER. Corporate. Sign in orange soda.",
    coda: "Corporate already had the orange signature. The kid's napkin matches it word for word. You were punctual. The paperwork was punctual first.",
  },
  {
    id: "tupperware",
    ids: ["mop", "ex", "dog", "patience", "mom", "keys"],
    title: "Negotiation Brings Tupperware",
    rumor: "If the raccoon gets the keys, send for your mother and the potatoes.",
    note: "Mop in the door. Your ex. The hot dog. Patience quits. Call Mom. Hand over the keys.",
    coda: "Your mom arrives as the raccoon is handed the keys. She sets Negotiation down and opens the Tupperware instead. Everyone eats standing up, including your patience, which came back for the potatoes.",
  },
  {
    id: "nine-minutes",
    ids: ["neon", "nurse", "rumor", "freezer", "ice", "burn"],
    title: "Nine Minutes, No Records",
    rumor: "Nine minutes, a rumor, and no receipts. The ice will shut the freezer.",
    note: "Neon on. The nurse. A rumor. Freezer. Ice machine. Burn the tape.",
    coda: "The nurse has six minutes left when the records become smoke. The ice machine keeps the rumor cold. She blinks, once, like a courtesy, and the freezer finally shuts.",
  },
  {
    id: "napkin-right",
    ids: ["candle", "kid", "listen", "tuesday", "mom", "stay"],
    title: "The Napkin Was Right",
    rumor: "The napkin is right about the sky. Stay until your mother agrees.",
    note: "Birthday candle. The kid. Listen. Tuesday leak. Call Mom. Stay.",
    coda: "The napkin was right. The shift ends when the sky admits it is Tuesday and your mother is in the lot with a towel. You stay anyway. Admission is not the same as permission.",
  },
  {
    id: "permit",
    ids: ["dark", "bees", "tag", "patience", "none", "walk"],
    title: "Permit, Unattended",
    rumor: "Give the bees your name and leave before your patience does.",
    note: "Dark sign. Bees. Name tag. Patience quits. Call no one. Walk.",
    coda: "You walk out unnamed. The bees have your tag and no one to show it to. The permit hums itself, which is as close as the night gets to a passing grade.",
  },
  {
    id: "later-pencil",
    ids: ["neon", "kid", "dog", "lottery", "none", "keys"],
    title: "LATER, in Pencil",
    rumor: "LATER is a complete sentence. The kid can hold the keys.",
    note: "Neon on. The kid. Hot dog. LATER. Call no one. Hand over the keys.",
    coda: "The kid pins LATER to the cape and takes the keys and the hot dog. You are not sure which of you was the prophecy. The ticket stays warm in their fist. It will be warm for years.",
  },
];

export const GUEST_NAME: Record<string, string> = {
  kid: "The receipt-cape kid",
  ex: "Your ex and the raccoon",
  nurse: "The nurse with nine minutes",
  bees: "The inspector made of bees",
  machine: "The machine that said your name",
};

export const SNAP_NAME: Record<string, string> = {
  freezer: "open freezer",
  lottery: "LATER ticket",
  tuesday: "leaking Tuesday",
  patience: "quit patience",
};

export const DAWN_TAIL: Record<string, string> = {
  walk: "you locked up and walked",
  stay: "you stayed for the next shift",
  burn: "you burned the receipt tape",
  keys: "you handed over the keys",
  soda: "you signed it in orange soda",
  union: "you unionized the raccoons",
};

export const DAWN_HEAD: Record<string, string> = {
  walk: "Walked off",
  stay: "Stayed on the clock",
  burn: "Burned the tape",
  keys: "Handed off the keys",
  soda: "Signed in orange",
  union: "Incorporated the raccoons",
};

export const OPEN_BIT: Record<string, string> = {
  neon: "under the neon",
  dark: "with the sign left dark",
  mop: "with the door unlatched",
  candle: "by birthday candle",
  early: "twelve minutes early",
};

export const GUEST_BIT: Record<string, string> = {
  kid: "a receipt-cape prophecy",
  ex: "a raccoon and an ex",
  nurse: "an unblinking nurse",
  bees: "a suit full of bees",
  machine: "a machine that knew your name",
};

export const DAILY_BLURB: Record<string, string> = {
  kid: "Tonight the receipt cape is in a good mood. A prophecy night pays a little extra.",
  ex: "Your ex is somewhere in the lot. If they come to the counter, the till gets sentimental.",
  nurse: "A nurse is between codes. If she finds you, the crumbs come easier.",
  bees: "The bees have a quota. Let them inspect the counter and the till hums.",
  machine: "The slushie machine is practicing your name. If nobody else shows, it pays.",
};

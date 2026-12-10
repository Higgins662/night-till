import { o as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Lock, c as BookOpen, i as RotateCcw, l as ArrowLeft, n as Volume2, o as Eye, s as Cookie, t as VolumeX } from "../_libs/lucide-react.mjs";
import { n as GROK_PROVIDERS, r as hasGateSessionMarker } from "./router-wQDqjIwz.mjs";
import { n as signIn, r as signOut, t as authClient } from "./client-BE47hQrt.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-_eL5gZE7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SCENES = [
	{
		id: "open",
		kicker: "Clock-in",
		intro: "The lot is a dark lake with painted lines. Bite-Size sits in it like a lit tooth. Your name tag is already tired. How do you open the night?",
		choices: [
			{
				id: "neon",
				label: "Flick the OPEN neon",
				tag: "Neon",
				lean: "The lot can see you. So can management.",
				resolve: "The neon stutters awake and decides, generously, to stay pink. The whole lot can see you. That was the point, and also the problem.",
				line: "You woke the neon, and the lot woke with it."
			},
			{
				id: "dark",
				label: "Dark sign, side window only",
				tag: "Unlit",
				lean: "Quieter night. Worse tips. Better secrets.",
				resolve: "You leave the sign sleeping and slide the side window six inches. The night has to want you specifically. A few things do.",
				line: "You left the sign dark and made the night ask twice."
			},
			{
				id: "mop",
				label: "Prop the door with the mop",
				tag: "Unlatched",
				lean: "The parking lot clocks in without a badge.",
				resolve: "The mop becomes a doorstop and, briefly, an employee. Warm air, moths, and one plastic bag clock in without badges.",
				line: "You unlatched the door and let the lot wander in."
			},
			{
				id: "candle",
				label: "A birthday candle on the roller",
				tag: "Candle",
				lean: "Morale goes up. So does the fire code.",
				resolve: "You balance a birthday candle on the hot-dog roller. The dogs turn like slow planets. Nobody asked whose birthday. The flame is happy to be vague.",
				line: "You lit a birthday candle for nobody in particular."
			},
			{
				id: "early",
				label: "Clock in twelve minutes early",
				tag: "Punctual",
				lean: "Corporate will remember. Unfortunately.",
				resolve: "You clock in twelve minutes early. Somewhere a spreadsheet grows a feeling and does not know where to file it.",
				line: "You clocked in early, and the spreadsheet felt it."
			}
		]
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
				resolve: "The kid's cape is sixteen yards of Bite-Size receipts. Their napkin says, in pencil, YOUR SHIFT ENDS WHEN THE SKY ADMITS IT. They order nothing. They are waiting to see what kind of adult you are.",
				line: "A kid in a receipt cape brought a napkin prophecy."
			},
			{
				id: "ex",
				label: "Your ex, raccoon and all",
				tag: "Raccoon",
				lean: "Personal, loud, soft in the middle.",
				resolve: "Your ex is in the doorway wearing a raccoon that has opinions. “Don't,” they say, which is how they say hello. The raccoon studies the jerky like a former coworker.",
				line: "Your ex arrived wearing a raccoon with opinions."
			},
			{
				id: "nurse",
				label: "A nurse who does not blink",
				tag: "Nurse",
				lean: "Kindness counts as inventory.",
				resolve: "The nurse's scrubs used to be green. She sets both hands on the counter like it might be a chart. “I have nine minutes,” she says. “Use them like medicine.”",
				line: "A nurse who had not blinked since Thursday gave you nine minutes."
			},
			{
				id: "bees",
				label: "A health inspector made of bees",
				tag: "Bees",
				lean: "This ends in a citation or a coronation.",
				resolve: "The suit is beige. The suit is bees. A laminated badge swings where a heart would be. They hum your permit number in a chord that is almost a compliment.",
				line: "A health inspector made of bees hummed your permit number."
			},
			{
				id: "machine",
				label: "Nobody. The machine says your name",
				tag: "Machine",
				lean: "You are the customer.",
				resolve: "The door does not open. The slushie machine clears a throat it does not have and says your name the way a parent says it from another room. The blue flavor turns, slowly, to look at you.",
				line: "Nobody came in. The slushie machine said your name."
			}
		]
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
				resolve: "You serve the senior dog. It leaves the roller with the dignity of a retired general. Nobody asks what it has seen. Everybody should.",
				line: "You served the hot dog that has been rotating since the seventies."
			},
			{
				id: "rumor",
				label: "A rumor in a paper cup",
				tag: "Rumor",
				lean: "It spreads. It cannot be recalled.",
				resolve: "You pour a rumor into a paper cup and lid it before it changes its mind. It is warm. It is about someone in this lot. It might be about you.",
				line: "You lidded a rumor in a paper cup and let it leave."
			},
			{
				id: "gummy",
				label: "The forbidden gummy",
				tag: "Gummy",
				lean: "Contraband. The night gets stranger.",
				resolve: "Under the register, in a tin labeled BUTTONS, is the gummy. Grape, allegedly. It glows like a tiny exit sign. You set it on a napkin as if that made it legal.",
				line: "You put the glowing gummy on a napkin and called it service."
			},
			{
				id: "tag",
				label: "Your own name tag",
				tag: "Name tag",
				lean: "You get harder to file.",
				resolve: "You unclip your name and slide it across the counter. Without it, the cameras hesitate. To corporate, a person with no name tag is weather.",
				line: "You gave away your name tag and became weather."
			},
			{
				id: "listen",
				label: "Nothing. You listen",
				tag: "Silence",
				lean: "Rare. The night softens.",
				resolve: "You sell nothing. You lean on the counter and listen until the fluorescents dim out of politeness. The silence costs corporate money. It pays you another way.",
				line: "You sold nothing and listened until the lights got shy."
			},
			{
				id: "slush",
				label: "Sky-flavored slushie",
				tag: "Sky slush",
				lean: "The ceiling starts taking orders.",
				resolve: "You pull a slushie the color of four in the morning over the ocean. It tastes like altitude and unpaid overtime. The ceiling leans down to sip.",
				line: "You served a slushie that tasted like altitude.",
				premium: "slushie"
			}
		]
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
				resolve: "The freezer door sighs open and stays that way, like a mouth about to tell on you. Cold rolls over your shoes. From the back, a metronome that is not a metronome.",
				line: "The freezer sighed open and would not take it back."
			},
			{
				id: "lottery",
				label: "A lottery ticket that says LATER",
				tag: "LATER",
				lean: "Hope, postponed on paper.",
				resolve: "The lottery terminal chirps, thinks, and prints a ticket whose only number is the word LATER. It is still warm. It feels like a verdict you can pocket.",
				line: "The lottery terminal printed LATER and called it a winner."
			},
			{
				id: "tuesday",
				label: "The ceiling leaks Tuesday",
				tag: "Tuesday",
				lean: "Time gets on the merchandise.",
				resolve: "A drop hits the counter. It is not water. It is Tuesday — specifically a Tuesday you already worked. The nachos are now chronologically compromised.",
				line: "The ceiling leaked a Tuesday you had already finished."
			},
			{
				id: "patience",
				label: "Your patience quits",
				tag: "Patience",
				lean: "You become the incident.",
				resolve: "Your patience climbs out of you, sets its keys on the counter, and leaves by whichever exit is ruder. You are still here. You are just less buffered.",
				line: "Your patience quit, left its keys, and did not hug you."
			}
		]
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
				resolve: "Corporate picks up on ring one. The voice is hold music that learned a language. “We see the incident,” it says. “We have always seen the incident.” They offer a script and a slightly smaller soul.",
				line: "You called corporate, and corporate was already watching."
			},
			{
				id: "mom",
				label: "Call your mom",
				tag: "Mom",
				lean: "Backup is coming. It has Tupperware.",
				resolve: "Your mom answers like she was already in the driveway. “I felt the kiosk,” she says, which is not a sentence she should know. She is bringing Tupperware and a baseball bat she calls Negotiation.",
				line: "You called your mom. She was already on the way."
			},
			{
				id: "ice",
				label: "Ask the thing in the ice machine",
				tag: "Ice thing",
				lean: "An old tenant. It remembers favors.",
				resolve: "You knock twice on the ice machine, which is the lease. The thing inside has been polite for years. Tonight it speaks in crushed ice: it can fix this, for a story you were saving.",
				line: "You asked the ice machine, and it named its price."
			},
			{
				id: "none",
				label: "Call nobody. Wipe the counter",
				tag: "No one",
				lean: "The night picks its own villain.",
				resolve: "You wipe the counter in slow circles and call no one. Alliances form in the lot without you. One of them waves. You do not wave back. This is a management style.",
				line: "You called no one and wiped the counter until the night chose."
			}
		]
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
				resolve: "You lock the door, pocket the key, and walk toward the highway. The sunrise has paperwork. You do not look. Your shoes know the way better than your name does.",
				line: "At dawn you locked up and walked, and did not read the sunrise."
			},
			{
				id: "stay",
				label: "Stay for every next shift",
				tag: "Stayed",
				lean: "Immortal. Underpaid.",
				resolve: "You do not leave. The schedule refreshes and your name is on all of it, including days that do not exist yet. The roller keeps turning. So do you.",
				line: "You stayed. The next shift was you. The one after that, too."
			},
			{
				id: "burn",
				label: "Burn the receipt tape",
				tag: "No tape",
				lean: "No records. No alibi.",
				resolve: "You feed the receipt tape to the flame. Numbers go up as smoke. Accounting will call this weather and, for once, accounting will be right.",
				line: "You burned the receipt tape and let the numbers become weather."
			},
			{
				id: "keys",
				label: "Hand over the keys",
				tag: "Keys",
				lean: "Someone else wears the night.",
				resolve: "You hold out the keys. Whoever came through first takes them like they have been practicing. You clock out. The clock is not sure you were an employee or a phase.",
				line: "You handed off the keys and clocked out of being a person."
			},
			{
				id: "soda",
				label: "Sign the report in orange soda",
				tag: "Orange sign",
				lean: "Official. Sticky. Permanent.",
				resolve: "You sign the incident in orange soda. The stain crawls into your handwriting, then into a better handwriting. This is the official version. It will outlive the building.",
				line: "You signed the night in orange soda, and the stain took the job."
			},
			{
				id: "union",
				label: "Unionize the raccoons",
				tag: "Local 404",
				lean: "A new company. You are management again.",
				resolve: "By dawn the raccoons have a local, a logo, and a grievance about the jerky. You sign the charter on a napkin. Bite-Size becomes a subsidiary of something with paws. You are, horribly, valued.",
				line: "You unionized the raccoons and became middle management again.",
				premium: "union"
			}
		]
	}
];
function introFor(scene, picks) {
	const fallback = SCENES[scene]?.intro ?? "";
	if (scene === 0) return fallback;
	const open = SCENES[0]?.choices[picks[0]]?.id;
	const guest = SCENES[1]?.choices[picks[1]]?.id;
	const offer = SCENES[2]?.choices[picks[2]]?.id;
	const snap = SCENES[3]?.choices[picks[3]]?.id;
	const ally = SCENES[4]?.choices[picks[4]]?.id;
	if (scene === 1) return {
		neon: "The neon is pink and the whole lot can see you. Someone is already walking over.",
		dark: "The sign is still dark. Whoever comes has to want you specifically.",
		mop: "The door is propped with the mop. The lot has an invitation.",
		candle: "The candle is still burning on the roller. Someone has noticed.",
		early: "You are twelve minutes early, and the lot knows it. Someone is coming."
	}[open ?? ""] ?? fallback;
	if (scene === 2) return {
		kid: "The kid is at the counter, cape and all, waiting to see what kind of adult you are. What do you put in front of them?",
		ex: "Your ex is at the counter. The raccoon is also at the counter. What do you put down?",
		nurse: "The nurse has nine minutes and both hands on the counter. What do you give her?",
		bees: "The bees are at the counter, humming your permit number. What do you offer?",
		machine: "Nobody came in. The slushie machine said your name. What do you do with that?"
	}[guest ?? ""] ?? fallback;
	if (scene === 3) return {
		dog: "The hot dog is on the counter. The kiosk has been patient for years. Tonight it picks one thing to stop doing.",
		rumor: "The rumor is lidded and warm. The kiosk picks this moment to break something.",
		gummy: "The gummy is glowing on a napkin. The kiosk decides it has been patient long enough.",
		tag: "Your name is no longer on you. The kiosk picks one thing to stop doing.",
		listen: "You sold nothing. The silence is expensive. The kiosk picks something to break anyway.",
		slush: "The sky slushie is on the counter and the ceiling is leaning in. Something else gives up."
	}[offer ?? ""] ?? fallback;
	if (scene === 4) return {
		freezer: "The freezer will not shut. Cold is on your shoes. You get one call.",
		lottery: "The ticket says LATER and it is still warm. You get one call about it.",
		tuesday: "Tuesday is pooling on the counter. You get one call.",
		patience: "Your patience left its keys and walked out. You get one call."
	}[snap ?? ""] ?? fallback;
	if (scene === 5) return {
		corp: "Corporate is on the line and already has a script. The lot is going the color of a receipt. How do you file the night?",
		mom: "Your mom is on the way with Tupperware. The lot is going the color of a receipt. How do you file the night?",
		ice: "The ice machine named its price. Dawn is on the lot. How do you file the night?",
		none: "You called no one. The night picked its own side. Dawn is on the lot. How do you file it?"
	}[ally ?? ""] ?? fallback;
	return fallback;
}
var BRIDGE_GUEST_OFFER = {
	kid: {
		dog: "The kid studies the hot dog like it might be the prophecy's footnote.",
		rumor: "They hold the cup with both hands. Prophecies hate rumors, which is why they get along.",
		gummy: "The napkin prophecy picks up a glow it did not have in pencil.",
		tag: "The kid pins your name to the cape. The cape gets heavier on purpose.",
		listen: "They talk until the napkin is just a napkin. This counts as a miracle.",
		slush: "They drink the sky and check the napkin. The napkin revises itself, politely."
	},
	ex: {
		dog: "Your ex takes the dog. The raccoon takes the silence. Division of assets, finally done right.",
		rumor: "They already know the rumor. They were in it. They drink it anyway.",
		gummy: "The raccoon will not touch the gummy. Your ex will. That is the whole relationship.",
		tag: "They clip your name beside the one they never gave back. The raccoon officiates.",
		listen: "“Don't,” they say again, softer, which is how they say thank you.",
		slush: "You split the slushie without discussing it. Muscle memory is a kind of haunting."
	},
	nurse: {
		dog: "She eats standing up, eyes open, as if calories were a procedure.",
		rumor: "She will not repeat it. Patient confidentiality, she says, and winks with neither eye.",
		gummy: "She holds the gummy to the light like a tablet she does not trust and does not refuse.",
		tag: "She writes your name on her palm, under three other names she is keeping alive.",
		listen: "For nine minutes you are the only chart that does not beep.",
		slush: "She drinks it like electrolytes from a higher floor. Her shoulders drop a quarter inch."
	},
	bees: {
		dog: "The suit hums approval. Protein is protein, even with seniority.",
		rumor: "The bees pass the cup between themselves. A pollinated rumor has a range.",
		gummy: "The gummy is grape-adjacent, and therefore a diplomatic incident they enjoy.",
		tag: "They laminate your name into the badge. You are now, regrettably, up to code.",
		listen: "You let the chord finish. Inspectors are rarely allowed to finish. The citation stays blank.",
		slush: "They drink through a straw that becomes a hundred straws. The permit hums in tune."
	},
	machine: {
		dog: "The machine cannot eat. It watches you eat, which is worse and more intimate.",
		rumor: "You pour the rumor into the drip tray. The machine repeats it in slush.",
		gummy: "The glow and the blue get into an argument about which one is the flavor.",
		tag: "You hang your name on the nozzle. The machine says it better than you do.",
		listen: "You listen to a machine that has been listening longer. The score is even.",
		slush: "It serves you a version of itself. You taste recognized, which is not the same as safe."
	}
};
var BRIDGE_SNAP_ALLY = {
	freezer: {
		corp: "Corporate asks for the temperature. You give them the feeling. They log it as forty degrees.",
		mom: "Your mom slides a casserole into the open freezer and tells the metronome to eat.",
		ice: "The thing in the ice recognizes a cousin. The cold becomes a family meeting.",
		none: "With nobody called, the freezer keeps the minutes. You just lose the feeling in your fingers."
	},
	lottery: {
		corp: "You read LATER into the phone. Corporate says that ticket is already in their system.",
		mom: "Your mom sticks LATER to an imaginary fridge with a pear-shaped magnet. This is care.",
		ice: "The ice thing asks to keep the ticket. You slide it through the flap. A favor, banked.",
		none: "You pin LATER above the register and let it be the only policy on the wall."
	},
	tuesday: {
		corp: "Corporate requests that you stop leaking days. You explain that the days are leaking you.",
		mom: "Your mom brings a towel for the Tuesday and holds it like something that might cry.",
		ice: "The ice thing drinks one drop of Tuesday and remembers a shift you have not worked.",
		none: "You let Tuesday pool. The nachos can be next week's problem. They already are."
	},
	patience: {
		corp: "You read their script with no patience left. It still works. That is the ugly part.",
		mom: "Your mom returns your patience in the Tupperware. It is sulking. It gets in the car.",
		ice: "You trade a saved story, and the ice lends you a colder patience until dawn.",
		none: "Unbuffered, you choose faster. A few of the choices are even good."
	}
};
var LEGENDS = [
	{
		id: "birthday-hive",
		ids: [
			"candle",
			"bees",
			"gummy",
			"tuesday",
			"ice",
			"stay"
		],
		title: "The Hive Keeps Your Birthday",
		rumor: "Bees remember birthdays when the ceiling leaks a weekday.",
		note: "Candle on the roller. Bees. The gummy. A Tuesday leak. The ice machine. Then stay.",
		coda: "The bees keep the candle. The candle keeps Tuesday. You keep the shift, which is the only birthday that ever stuck. Somewhere in the ice, something sings the permit number in tune."
	},
	{
		id: "blue-flavor",
		ids: [
			"dark",
			"machine",
			"listen",
			"freezer",
			"none",
			"walk"
		],
		title: "You and the Blue Flavor",
		rumor: "Leave the sign dark. Let the machine speak. Sell nothing. Then walk.",
		note: "Dark sign. The machine. Listen. Freezer. Call no one. Lock up and walk.",
		coda: "Halfway to the highway you still hear it saying your name, like a flavor it intends to discontinue. You do not go back. You also do not stop answering."
	},
	{
		id: "filed-early",
		ids: [
			"early",
			"kid",
			"tag",
			"lottery",
			"corp",
			"soda"
		],
		title: "Filed Before You Arrived",
		rumor: "Clock in early. The napkin already has your signature.",
		note: "Clock in early. The kid. Your name tag. LATER. Corporate. Sign in orange soda.",
		coda: "Corporate already had the orange signature. The kid's napkin matches it word for word. You were punctual. The paperwork was punctual first."
	},
	{
		id: "tupperware",
		ids: [
			"mop",
			"ex",
			"dog",
			"patience",
			"mom",
			"keys"
		],
		title: "Negotiation Brings Tupperware",
		rumor: "If the raccoon gets the keys, send for your mother and the potatoes.",
		note: "Mop in the door. Your ex. The hot dog. Patience quits. Call Mom. Hand over the keys.",
		coda: "Your mom arrives as the raccoon is handed the keys. She sets Negotiation down and opens the Tupperware instead. Everyone eats standing up, including your patience, which came back for the potatoes."
	},
	{
		id: "nine-minutes",
		ids: [
			"neon",
			"nurse",
			"rumor",
			"freezer",
			"ice",
			"burn"
		],
		title: "Nine Minutes, No Records",
		rumor: "Nine minutes, a rumor, and no receipts. The ice will shut the freezer.",
		note: "Neon on. The nurse. A rumor. Freezer. Ice machine. Burn the tape.",
		coda: "The nurse has six minutes left when the records become smoke. The ice machine keeps the rumor cold. She blinks, once, like a courtesy, and the freezer finally shuts."
	},
	{
		id: "napkin-right",
		ids: [
			"candle",
			"kid",
			"listen",
			"tuesday",
			"mom",
			"stay"
		],
		title: "The Napkin Was Right",
		rumor: "The napkin is right about the sky. Stay until your mother agrees.",
		note: "Birthday candle. The kid. Listen. Tuesday leak. Call Mom. Stay.",
		coda: "The napkin was right. The shift ends when the sky admits it is Tuesday and your mother is in the lot with a towel. You stay anyway. Admission is not the same as permission."
	},
	{
		id: "permit",
		ids: [
			"dark",
			"bees",
			"tag",
			"patience",
			"none",
			"walk"
		],
		title: "Permit, Unattended",
		rumor: "Give the bees your name and leave before your patience does.",
		note: "Dark sign. Bees. Name tag. Patience quits. Call no one. Walk.",
		coda: "You walk out unnamed. The bees have your tag and no one to show it to. The permit hums itself, which is as close as the night gets to a passing grade."
	},
	{
		id: "later-pencil",
		ids: [
			"neon",
			"kid",
			"dog",
			"lottery",
			"none",
			"keys"
		],
		title: "LATER, in Pencil",
		rumor: "LATER is a complete sentence. The kid can hold the keys.",
		note: "Neon on. The kid. Hot dog. LATER. Call no one. Hand over the keys.",
		coda: "The kid pins LATER to the cape and takes the keys and the hot dog. You are not sure which of you was the prophecy. The ticket stays warm in their fist. It will be warm for years."
	}
];
var GUEST_NAME = {
	kid: "The receipt-cape kid",
	ex: "Your ex and the raccoon",
	nurse: "The nurse with nine minutes",
	bees: "The inspector made of bees",
	machine: "The machine that said your name"
};
var SNAP_NAME = {
	freezer: "open freezer",
	lottery: "LATER ticket",
	tuesday: "leaking Tuesday",
	patience: "quit patience"
};
var DAWN_TAIL = {
	walk: "you locked up and walked",
	stay: "you stayed for the next shift",
	burn: "you burned the receipt tape",
	keys: "you handed over the keys",
	soda: "you signed it in orange soda",
	union: "you unionized the raccoons"
};
var DAILY_BLURB = {
	kid: "Tonight the receipt cape is in a good mood. A prophecy night pays a little extra.",
	ex: "Your ex is somewhere in the lot. If they come to the counter, the till gets sentimental.",
	nurse: "A nurse is between codes. If she finds you, the crumbs come easier.",
	bees: "The bees have a quota. Let them inspect the counter and the till hums.",
	machine: "The slushie machine is practicing your name. If nobody else shows, it pays."
};
var BASE = [
	5,
	5,
	5,
	4,
	4,
	5
];
var CANON_TOTAL = 1e4;
var LEGEND_TOTAL = LEGENDS.length;
var WEIRD = /* @__PURE__ */ new Set([
	"candle",
	"machine",
	"gummy",
	"listen",
	"tuesday",
	"ice",
	"slush",
	"union"
]);
function decodeCanon(id) {
	const indices = [];
	let n = id;
	for (const width of BASE) {
		indices.push(n % width);
		n = Math.floor(n / width);
	}
	return indices;
}
function encodeCanon(indices) {
	let id = 0;
	let mult = 1;
	for (let i = 0; i < BASE.length; i++) {
		const pick = indices[i];
		if (pick === void 0 || pick < 0 || pick >= BASE[i]) return null;
		id += pick * mult;
		mult *= BASE[i];
	}
	return id;
}
function indicesFromKey(key) {
	if (key.startsWith("c")) return decodeCanon(Number(key.slice(1)));
	return key.slice(1).split("").map(Number);
}
function legendFor(ids) {
	return LEGENDS.find((legend) => legend.ids.every((id, index) => id === ids[index]));
}
function rarityFor(ids, legendary) {
	if (legendary) return "legendary";
	let weird = 0;
	for (const id of ids) if (WEIRD.has(id)) weird += 1;
	if (weird >= 4) return "rare";
	if (weird >= 2) return "uncommon";
	return "common";
}
function composeFate(indices) {
	if (indices.length !== SCENES.length) throw new Error("A night needs six choices.");
	const picks = indices.map((pick, scene) => {
		const choice = SCENES[scene]?.choices[pick];
		if (!choice) throw new Error("That choice is not on the menu.");
		return choice;
	});
	const ids = picks.map((pick) => pick.id);
	const legend = legendFor(ids);
	const canonId = encodeCanon(indices);
	const canon = canonId !== null;
	const guest = ids[1] ?? "";
	const offer = ids[2] ?? "";
	const snap = ids[3] ?? "";
	const ally = ids[4] ?? "";
	ids[0];
	const dawn = ids[5] ?? "";
	const lines = [
		picks[0]?.line ?? "",
		picks[1]?.line ?? "",
		BRIDGE_GUEST_OFFER[guest]?.[offer] ?? "",
		picks[2]?.line ?? "",
		picks[3]?.line ?? "",
		BRIDGE_SNAP_ALLY[snap]?.[ally] ?? "",
		picks[4]?.line ?? "",
		picks[5]?.line ?? ""
	];
	if (legend) lines.push(legend.coda);
	const story = [
		picks[0]?.resolve,
		picks[1]?.resolve,
		BRIDGE_GUEST_OFFER[guest]?.[offer],
		picks[2]?.resolve,
		picks[3]?.resolve,
		BRIDGE_SNAP_ALLY[snap]?.[ally],
		picks[4]?.resolve,
		picks[5]?.resolve,
		legend?.coda
	].filter((line) => Boolean(line)).join(" ");
	const title = legend ? legend.title : `${GUEST_NAME[guest] ?? "A customer"}, the ${SNAP_NAME[snap] ?? "trouble"}, and ${DAWN_TAIL[dawn] ?? "a filing"}`;
	return {
		key: canon ? `c${canonId}` : `x${indices.join("")}`,
		canon,
		number: canon ? `#${String((canonId ?? 0) + 1).padStart(5, "0")}` : `#X-${indices.join("")}`,
		title,
		crumbs: picks.map((pick) => pick.tag).join(" · "),
		rarity: rarityFor(ids, Boolean(legend)),
		lines,
		story,
		transcript: picks.map((pick) => pick.resolve),
		guestId: guest,
		legendId: legend?.id ?? null
	};
}
function todayKey(now = /* @__PURE__ */ new Date()) {
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
}
function previousDay(key) {
	const [year, month, day] = key.split("-").map(Number);
	const date = new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1);
	date.setDate(date.getDate() - 1);
	return todayKey(date);
}
var GUEST_ORDER = [
	"kid",
	"ex",
	"nurse",
	"bees",
	"machine"
];
function dailyGuest(day = todayKey()) {
	let hash = 0;
	for (const char of day) hash = hash * 33 + char.charCodeAt(0) >>> 0;
	return GUEST_ORDER[hash % GUEST_ORDER.length] ?? "kid";
}
function dailyBlurb(day = todayKey()) {
	return DAILY_BLURB[dailyGuest(day)] ?? "";
}
function computePay(input) {
	const shift = input.union ? 12 : 8;
	let discovery = input.isNew ? 18 : 2;
	if (input.isNew && input.rarity === "uncommon") discovery += 4;
	if (input.isNew && input.rarity === "rare") discovery += 10;
	if (input.isNew && input.rarity === "legendary") discovery += 36;
	const streak = Math.min(Math.max(input.streak, 1), 7);
	const special = input.special ? 6 : 0;
	return {
		shift,
		discovery,
		streak,
		special,
		total: shift + discovery + streak + special,
		isNew: input.isNew
	};
}
function progressLine(found) {
	if (found <= 0) return "The roller is patient. You have not filed a night.";
	if (found < 8) return "You have barely dented the night.";
	if (found < 40) return "Regulars are starting to recognize your shoes.";
	if (found < 150) return "Corporate has a folder with your name. It is getting thick.";
	return "The highway tells stories about you. Some of them are accurate.";
}
var PACKS = [
	{
		id: "pocket",
		name: "Pocket of crumbs",
		crumbs: 80,
		price: "$0.99",
		detail: "Enough to peek at a choice, or rewind once and still have bus fare."
	},
	{
		id: "envelope",
		name: "Night manager's envelope",
		crumbs: 500,
		price: "$4.99",
		detail: "Untaxed. Do not ask which manager. Do not ask which night."
	},
	{
		id: "crate",
		name: "Corporate amnesty crate",
		crumbs: 1200,
		price: "$9.99",
		detail: "A small fortune in crumbs, and the Frost-Bite freezer forgets your name."
	},
	{
		id: "dues",
		name: "Union dues",
		crumbs: 0,
		price: "$3.99",
		detail: "Every finished shift pays time and a half. The raccoons insist."
	},
	{
		id: "silence",
		name: "Silence the buzz",
		crumbs: 0,
		price: "$1.99",
		detail: "Frost-Bite stops sponsoring the middle of your night."
	}
];
var COSTS = {
	cam: 8,
	rewind: 15,
	slushie: 60,
	union: 90,
	frame: 30,
	note: 40,
	daily: 20
};
var initial = {
	crumbs: 10,
	found: {},
	slushie: false,
	raccoonUnion: false,
	frames: [],
	frame: "plain",
	silence: false,
	unionDues: false,
	notes: [],
	nights: 0,
	streak: 0,
	lastNight: null,
	daily: null,
	sound: false
};
var useSave = create()(persist((set, get) => ({
	...initial,
	spend: (amount) => {
		const { crumbs } = get();
		if (crumbs < amount) return false;
		set({ crumbs: crumbs - amount });
		return true;
	},
	grantNight: ({ key, rarity, special }) => {
		const state = get();
		const today = todayKey();
		let streak = state.streak;
		if (state.lastNight !== today) streak = state.lastNight === previousDay(today) ? state.streak + 1 : 1;
		const pay = computePay({
			isNew: state.found[key] === void 0,
			rarity,
			streak,
			union: state.unionDues,
			special
		});
		set({
			crumbs: state.crumbs + pay.total,
			found: {
				...state.found,
				[key]: Date.now()
			},
			nights: state.nights + 1,
			streak,
			lastNight: today
		});
		return pay;
	},
	claimDaily: () => {
		const today = todayKey();
		if (get().daily === today) return false;
		set({
			crumbs: get().crumbs + COSTS.daily,
			daily: today
		});
		return true;
	},
	unlock: (which) => {
		const cost = which === "slushie" ? COSTS.slushie : COSTS.union;
		if (which === "slushie" ? get().slushie : get().raccoonUnion) return true;
		if (!get().spend(cost)) return false;
		if (which === "slushie") set({ slushie: true });
		else set({ raccoonUnion: true });
		return true;
	},
	buyFrame: (frame) => {
		if (get().frames.includes(frame)) {
			set({ frame });
			return true;
		}
		if (!get().spend(COSTS.frame)) return false;
		set({
			frames: [...get().frames, frame],
			frame
		});
		return true;
	},
	equip: (frame) => {
		if (frame !== "plain" && !get().frames.includes(frame)) return;
		set({ frame });
	},
	buyNote: (id) => {
		if (get().notes.includes(id)) return true;
		if (!get().spend(COSTS.note)) return false;
		set({ notes: [...get().notes, id] });
		return true;
	},
	ringUp: (pack) => {
		const state = get();
		if (pack === "dues") {
			if (state.unionDues) return false;
			set({ unionDues: true });
			return true;
		}
		if (pack === "silence") {
			if (state.silence) return false;
			set({ silence: true });
			return true;
		}
		const item = PACKS.find((entry) => entry.id === pack);
		if (!item) return false;
		set({
			crumbs: state.crumbs + item.crumbs,
			silence: pack === "crate" ? true : state.silence
		});
		return true;
	},
	setSound: (on) => set({ sound: on })
}), {
	name: "night-till-save",
	version: 1,
	skipHydration: true,
	storage: createJSONStorage(() => localStorage)
}));
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var FRAME_SHOP = [
	{
		id: "gold",
		name: "Greaseproof gold",
		blurb: "A ring the color of the OPEN sign."
	},
	{
		id: "cherry",
		name: "Wax-seal cherry",
		blurb: "For nights that got official."
	},
	{
		id: "thermal",
		name: "Thermal",
		blurb: "Dashed, like a tape you meant to burn."
	}
];
var RARITY_LABEL = {
	common: "Common night",
	uncommon: "Uncommon night",
	rare: "Rare night",
	legendary: "Legendary night"
};
var audio = null;
function blip(on) {
	if (!on) return;
	try {
		audio ??= new AudioContext();
		if (audio.state === "suspended") audio.resume();
		const osc = audio.createOscillator();
		const gain = audio.createGain();
		osc.type = "triangle";
		osc.frequency.value = 494;
		gain.gain.setValueAtTime(.035, audio.currentTime);
		gain.gain.exponentialRampToValueAtTime(1e-4, audio.currentTime + .09);
		osc.connect(gain);
		gain.connect(audio.destination);
		osc.start();
		osc.stop(audio.currentTime + .1);
	} catch {}
}
function NightTill() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let live = true;
		Promise.resolve(useSave.persist.rehydrate()).finally(() => {
			if (live) setReady(true);
		});
		return () => {
			live = false;
		};
	}, []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl text-balance text-paper",
			children: "Warming the roller…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Game, {});
}
function Game() {
	const save = useSave();
	const { user, isPending } = useCurrentUserState();
	const [screen, setScreen] = (0, import_react.useState)("title");
	const [back, setBack] = (0, import_react.useState)("title");
	const [scene, setScene] = (0, import_react.useState)(0);
	const [picks, setPicks] = (0, import_react.useState)([]);
	const [cam, setCam] = (0, import_react.useState)(false);
	const [hideAd, setHideAd] = (0, import_react.useState)(false);
	const [fate, setFate] = (0, import_react.useState)(null);
	const [pay, setPay] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(null);
	const [banner, setBanner] = (0, import_react.useState)(null);
	const [showNight, setShowNight] = (0, import_react.useState)(false);
	const found = save.found;
	const stats = (0, import_react.useMemo)(() => {
		let canon = 0;
		let legends = 0;
		for (const key of Object.keys(found)) {
			if (key.startsWith("c")) canon += 1;
			if (composeFate(indicesFromKey(key)).legendId) legends += 1;
		}
		return {
			canon,
			legends
		};
	}, [found]);
	const freeNightUsed = save.nights > 0;
	const signedIn = Boolean(user) && !user?.isDevFallback;
	function open(next) {
		setBack(screen);
		setScreen(next);
		setBanner(null);
		window.scrollTo(0, 0);
	}
	function startNight() {
		if (freeNightUsed && !signedIn) {
			if (isPending) {
				setBanner("Checking the till…");
				return;
			}
			setScreen("gate");
			setBanner(null);
			window.scrollTo(0, 0);
			return;
		}
		setScene(0);
		setPicks([]);
		setCam(false);
		setHideAd(false);
		setFate(null);
		setPay(null);
		setShowNight(false);
		setBanner(null);
		setScreen("play");
		setBack("title");
		window.scrollTo(0, 0);
		blip(save.sound);
	}
	function choose(index) {
		const next = [...picks, index];
		blip(save.sound);
		if (scene < SCENES.length - 1) {
			setPicks(next);
			setScene(scene + 1);
			setCam(false);
			window.scrollTo(0, 0);
			return;
		}
		const filed = composeFate(next);
		const paid = save.grantNight({
			key: filed.key,
			rarity: filed.rarity,
			special: filed.guestId === dailyGuest()
		});
		setPicks(next);
		setFate(filed);
		setPay(paid);
		setShowNight(false);
		setScreen("ending");
		setBack("title");
		window.scrollTo(0, 0);
	}
	function rewind() {
		if (picks.length === 0) return;
		if (!save.spend(COSTS.rewind)) {
			setBanner("Second glance is 15 crumbs. The till is short.");
			return;
		}
		setPicks((current) => current.slice(0, -1));
		setScene((current) => current - 1);
		setCam(false);
		blip(save.sound);
	}
	function buyCam() {
		if (cam) return;
		if (!save.spend(COSTS.cam)) {
			setBanner("The security cam is 8 crumbs. The till is short.");
			return;
		}
		setCam(true);
		blip(save.sound);
	}
	(0, import_react.useEffect)(() => {
		if (screen !== "play") return;
		const onKey = (event) => {
			if (event.repeat) return;
			if (pending) return;
			const index = Number(event.key) - 1;
			const choice = SCENES[scene]?.choices[index];
			if (!choice) return;
			if (choice.premium === "slushie" && !useSave.getState().slushie) return;
			if (choice.premium === "union" && !useSave.getState().raccoonUnion) return;
			choose(index);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		screen,
		scene,
		picks,
		pending,
		cam
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-dvh w-full max-w-lg flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "font-display text-2xl text-paper",
					onClick: () => {
						if (screen === "play") setPending({ kind: "abandon" });
						else {
							setScreen("title");
							setBanner(null);
						}
					},
					children: "Night Till"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [screen === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-stone",
						children: [
							scene + 1,
							" of ",
							SCENES.length
						]
					}) : save.nights > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "Codex",
						onClick: () => open("codex"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							className: "size-5",
							"aria-hidden": true
						})
					}) : null, screen === "play" || save.nights === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex min-h-11 items-center gap-1.5 rounded-full bg-night-2 px-3 text-amber",
						"aria-label": `${save.crumbs} crumbs`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cookie, {
							className: "size-4",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums font-semibold",
							children: save.crumbs
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-h-11 items-center gap-1.5 rounded-full bg-night-2 px-3 text-amber",
						onClick: () => open("shop"),
						"aria-label": `${save.crumbs} crumbs, open the till`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cookie, {
							className: "size-4",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums font-semibold",
							children: save.crumbs
						})]
					})]
				})]
			}),
			banner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-4 mb-2 rounded-2xl bg-night-2 px-4 py-3 text-sm text-amber",
				role: "status",
				children: banner
			}) : null,
			screen === "title" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title, {
				canon: stats.canon,
				legends: stats.legends,
				claimed: save.daily === todayKey(),
				sound: save.sound,
				notes: save.notes,
				freeNightUsed,
				signedIn,
				firstVisit: save.nights === 0,
				secondNight: save.nights === 1,
				onStart: startNight,
				onShop: () => open("shop"),
				onCodex: () => open("codex"),
				onClaim: () => {
					if (save.claimDaily()) {
						setBanner("The till is warm. +20 crumbs.");
						blip(save.sound);
					}
				},
				onSound: () => save.setSound(!save.sound)
			}) : null,
			screen === "gate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginGate, { onBack: () => setScreen("title") }) : null,
			screen === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
				scene,
				picks,
				cam,
				firstNight: save.nights === 0,
				hideAd: hideAd || save.silence || save.nights === 0,
				slushie: save.slushie,
				raccoonUnion: save.raccoonUnion,
				onChoose: choose,
				onLocked: (which) => setPending({
					kind: "unlock",
					which
				}),
				onCam: buyCam,
				onRewind: rewind,
				onAbandon: () => setPending({ kind: "abandon" }),
				onHideAd: () => setHideAd(true),
				onShop: () => open("shop")
			}) : null,
			screen === "ending" && fate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ending, {
				fate,
				pay,
				frame: save.frame,
				showNight,
				onToggleNight: () => setShowNight((value) => !value),
				onAgain: startNight,
				onCodex: () => open("codex")
			}) : null,
			screen === "codex" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Codex, {
				found,
				notes: save.notes,
				onBack: () => setScreen(back === "codex" ? "title" : back),
				onOpen: (key) => {
					setFate(composeFate(indicesFromKey(key)));
					setPay(null);
					setShowNight(false);
					setBack("codex");
					setScreen("ending");
				}
			}) : null,
			screen === "shop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shop, {
				onBack: () => setScreen(back === "shop" ? "title" : back),
				onPending: setPending,
				onShort: () => setBanner("The till is short for that.")
			}) : null,
			pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirm, {
				pending,
				crumbs: save.crumbs,
				onClose: () => setPending(null),
				onYes: () => {
					const item = pending;
					setPending(null);
					if (item.kind === "abandon") {
						setScreen("title");
						setScene(0);
						setPicks([]);
						setBanner("Shift abandoned. The roller does not judge. Much.");
						return;
					}
					if (item.kind === "pack") {
						const pack = PACKS.find((entry) => entry.id === item.id);
						if (!pack || !save.ringUp(item.id)) return;
						blip(save.sound);
						setBanner(pack.crumbs > 0 ? `Rang up. +${pack.crumbs} crumbs. No real card was touched.` : "Rang up. No real card was touched.");
						return;
					}
					if (item.kind === "unlock") {
						if (!save.unlock(item.which)) {
							setBanner("The till is short for that item.");
							return;
						}
						blip(save.sound);
						setBanner(item.which === "slushie" ? "Sky slushie is on the menu. It will stay there." : "Local 404 is on the charter. The raccoons look proud.");
						return;
					}
					if (item.kind === "frame") {
						if (!save.buyFrame(item.frame)) {
							setBanner("The till is short for that frame.");
							return;
						}
						blip(save.sound);
						setBanner("Frame on the receipt. It will dress the next filing.");
						return;
					}
					if (!save.buyNote(item.id)) {
						setBanner("The till is short for that note.");
						return;
					}
					blip(save.sound);
					setBanner("Sticky note decoded. Check the break-room board.");
				}
			}) : null
		]
	});
}
function LoginGate({ onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-5 px-4 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "ticket px-6 py-6 shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-ink/60 uppercase",
						children: "After the free night"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-4xl text-balance",
						children: "The till wants a name."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-pretty leading-relaxed",
						children: "One shift is on the house. Sign in so the crumbs and the codex follow you to the next phone."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailAuth, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-3",
				children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
					className: "min-h-12 rounded-full bg-night-2 px-5 font-semibold text-paper",
					children: ["Continue with ", provider.label]
				}, provider.providerId))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 self-start text-sm text-stone",
				onClick: onBack,
				children: "Back to the kiosk"
			})
		]
	});
}
function EmailAuth() {
	const [mode, setMode] = (0, import_react.useState)("in");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(event) {
		event.preventDefault();
		setBusy(true);
		setError(null);
		try {
			const result = mode === "up" ? await authClient.signUp.email({
				email,
				password,
				name: name || "Night clerk",
				callbackURL: "/"
			}) : await authClient.signIn.email({
				email,
				password,
				callbackURL: "/"
			});
			if (result.error) {
				setError(result.error.message ?? "The till did not take that.");
				return;
			}
			window.location.assign("/");
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "The till did not take that.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "flex flex-col gap-3",
		children: [
			mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "text",
				autoComplete: "name",
				placeholder: "Name on the till",
				value: name,
				onChange: (event) => setName(event.target.value),
				className: "min-h-12 rounded-full bg-night-2 px-4 text-paper placeholder:text-stone"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "email",
				required: true,
				autoComplete: "email",
				placeholder: "Email",
				value: email,
				onChange: (event) => setEmail(event.target.value),
				className: "min-h-12 rounded-full bg-night-2 px-4 text-paper placeholder:text-stone"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "password",
				required: true,
				minLength: 8,
				autoComplete: mode === "up" ? "new-password" : "current-password",
				placeholder: "Password",
				value: password,
				onChange: (event) => setPassword(event.target.value),
				className: "min-h-12 rounded-full bg-night-2 px-4 text-paper placeholder:text-stone"
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-amber",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: busy,
				className: "min-h-12 rounded-full bg-amber px-5 font-semibold text-ink",
				children: busy ? "Filing…" : mode === "up" ? "Open an account" : "Sign in"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 text-sm text-stone",
				onClick: () => {
					setMode(mode === "up" ? "in" : "up");
					setError(null);
				},
				children: mode === "up" ? "Already have a name? Sign in." : "No account yet? Open one."
			})
		]
	});
}
function CrumbBriefing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "ticket px-6 py-5 shadow-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-ink/60 uppercase",
				children: "Before the second night"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-3xl text-balance",
				children: "The till paid you in crumbs."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-pretty leading-relaxed",
				children: "They are pocket change for this shift. Spend them when a choice feels blind."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrumbGuide, {})
			})
		]
	});
}
function CrumbGuide() {
	const rows = [
		[
			"Look ahead",
			`${COSTS.cam}`,
			"See what a choice leans toward before you pick it."
		],
		[
			"Undo",
			`${COSTS.rewind}`,
			"Take back the last choice."
		],
		[
			"Sky slushie",
			`${COSTS.slushie}`,
			"A sixth thing to put on the counter. Stays stocked."
		],
		[
			"Raccoon Local 404",
			`${COSTS.union}`,
			"A sixth way to meet the dawn."
		],
		[
			"Receipt frame",
			`${COSTS.frame}`,
			"Dresses the filing. Purely vain."
		],
		[
			"Sticky note",
			`${COSTS.note}`,
			"The six exact steps of a legendary night."
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-col gap-3",
		children: rows.map(([name, cost, why]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "text-pretty text-sm leading-relaxed",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular-nums text-ink/60",
					children: [" · ", cost]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block text-ink/70",
					children: why
				})
			]
		}, name))
	});
}
function IconButton({ label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		className: "grid size-11 place-items-center rounded-full bg-night-2 text-paper",
		onClick,
		children
	});
}
function Title({ canon, legends, claimed, sound, notes, freeNightUsed, signedIn, firstVisit, secondNight, onStart, onShop, onCodex, onClaim, onSound }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-5 px-4 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "neon-open font-display text-5xl",
				children: "OPEN"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl text-balance text-paper",
					children: "One night. Six choices. Dawn files the rest."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-pretty text-lg leading-relaxed text-stone",
					children: "You run Bite-Size, the last snack kiosk before the highway. Someone will come to the counter. Something will break. You decide how the night gets filed."
				})]
			}),
			!firstVisit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "ticket px-6 py-5 shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-ink/60 uppercase",
						children: "Tonight"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-pretty leading-relaxed",
						children: dailyBlurb()
					}),
					!claimed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "mt-4 min-h-12 w-full rounded-full bg-ink px-4 font-semibold text-paper",
						onClick: onClaim,
						children: [
							"Warm the till · +",
							COSTS.daily,
							" crumbs"
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-ink/70",
						children: "The till is already warm today."
					})
				]
			}) : null,
			secondNight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrumbBriefing, {}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-14 rounded-full bg-amber px-5 text-lg font-semibold text-ink",
				onClick: onStart,
				children: freeNightUsed && !signedIn ? "Sign in for another night" : "Start the night"
			}),
			!firstVisit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-12 rounded-full bg-night-2 px-4 font-medium text-paper",
					onClick: onCodex,
					children: "Codex"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-12 rounded-full bg-night-2 px-4 font-medium text-paper",
					onClick: onShop,
					children: "The till"
				})]
			}) : null,
			!firstVisit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-pretty text-sm leading-relaxed text-stone",
					children: progressLine(canon)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tabular-nums text-sm text-stone",
					children: [
						canon.toLocaleString(),
						" of ",
						CANON_TOTAL.toLocaleString(),
						" canon nights · ",
						legends,
						" of",
						" ",
						LEGEND_TOTAL,
						" legends"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-pretty text-sm text-stone",
					children: signedIn ? "Signed in. The till will keep your nights." : freeNightUsed ? "The free night is filed. The next one wants a name." : "The first night is free. No name required."
				}),
				signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {}) : null
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-pretty text-sm text-stone",
				children: "Six choices. Then dawn files the rest."
			}),
			!firstVisit && !secondNight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "rounded-2xl bg-night-2 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "min-h-11 font-medium text-paper",
					children: "What crumbs buy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pb-2 pt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrumbGuide, {})
				})]
			}) : null,
			!firstVisit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "rounded-2xl bg-night-2 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "min-h-11 font-medium text-paper",
					children: "Break-room board"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-3 pb-2",
					children: LEGENDS.map((legend) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-pretty text-sm leading-relaxed text-stone",
						children: [legend.rumor, notes.includes(legend.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-amber",
							children: legend.note
						}) : null]
					}, legend.id))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "flex min-h-11 items-center gap-2 self-start text-sm text-stone",
				onClick: onSound,
				children: [
					sound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
						className: "size-4",
						"aria-hidden": true
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
						className: "size-4",
						"aria-hidden": true
					}),
					"Roller hum ",
					sound ? "on" : "off"
				]
			})
		]
	});
}
function Play({ scene, picks, cam, firstNight, hideAd, slushie, raccoonUnion, onChoose, onLocked, onCam, onRewind, onAbandon, onHideAd, onShop }) {
	const beat = SCENES[scene];
	const previous = scene > 0 ? SCENES[scene - 1]?.choices[picks[scene - 1] ?? -1] : void 0;
	if (!beat) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-4 px-4 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-stone uppercase",
				children: beat.kicker
			}),
			!hideAd && scene === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-2xl border border-stone/40 px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-amber",
						children: "Frost-Bite"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-pretty text-sm leading-relaxed text-stone",
						children: "The freezer that remembers your name. A proud interruption in the middle of your shift."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-full px-3 text-sm text-paper",
							onClick: onHideAd,
							children: "Not now"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-full bg-night-2 px-4 text-sm text-amber",
							onClick: onShop,
							children: "Silence the buzz"
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "ticket scene-in px-6 py-6 shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs font-semibold tracking-widest text-ink/50 uppercase",
						children: "Bite-Size · Night shift"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-3 border-t border-dashed border-ink/30" }),
					previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-pretty leading-relaxed",
						children: previous.resolve
					}) : null,
					previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-4 border-t border-dashed border-ink/30" }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl text-balance",
						children: introFor(scene, picks)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: beat.choices.map((choice, index) => {
					if (firstNight && choice.premium) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceButton, {
						index,
						choice,
						cam,
						locked: choice.premium === "slushie" && !slushie || choice.premium === "union" && !raccoonUnion,
						onChoose: () => onChoose(index),
						onLocked: () => choice.premium && onLocked(choice.premium)
					}, choice.id);
				})
			}),
			!firstNight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-h-11 items-center gap-2 rounded-full bg-night-2 px-4 text-sm text-paper",
						onClick: onCam,
						disabled: cam,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
							className: "size-4 text-amber",
							"aria-hidden": true
						}), cam ? "You can see the lean" : `Look ahead · ${COSTS.cam} crumbs`]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-h-11 items-center gap-2 rounded-full bg-night-2 px-4 text-sm text-paper disabled:opacity-40",
						onClick: onRewind,
						disabled: picks.length === 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
							className: "size-4 text-amber",
							"aria-hidden": true
						}), picks.length === 0 ? "Nothing to undo yet" : `Undo the last choice · ${COSTS.rewind} crumbs`]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full px-3 text-sm text-cherry",
						onClick: onAbandon,
						children: "Abandon shift"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 self-start text-sm text-stone",
				onClick: onAbandon,
				children: "Leave the shift"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "hidden text-sm text-stone sm:block",
				children: [
					"Keys 1 through ",
					beat.choices.length,
					" pick a path."
				]
			})
		]
	});
}
function ChoiceButton({ index, choice, cam, locked, onChoose, onLocked }) {
	const cost = choice.premium === "slushie" ? COSTS.slushie : COSTS.union;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "min-h-12 rounded-2xl bg-night-2 px-4 py-3 text-left text-paper",
		onClick: locked ? onLocked : onChoose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums text-amber",
				children: String(index + 1).padStart(2, "0")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 font-medium",
						children: [locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "size-4 text-amber",
							"aria-hidden": true
						}) : null, choice.label]
					}),
					locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-sm text-amber",
						children: [
							"Stock it · ",
							cost,
							" crumbs"
						]
					}) : null,
					cam && !locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-pretty text-amber",
						children: choice.lean
					}) : null
				]
			})]
		})
	});
}
function Ending({ fate, pay, frame, showNight, onToggleNight, onAgain, onCodex }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-4 px-4 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: `ticket scene-in px-6 py-6 shadow-2xl ${frame === "gold" ? "ring-2 ring-amber" : frame === "cherry" ? "ring-2 ring-cherry" : frame === "thermal" ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs font-semibold tracking-widest text-ink/50 uppercase",
						children: "Bite-Size · Filed at dawn"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-3 border-t border-dashed border-ink/30" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "tabular-nums text-sm text-ink/70",
						children: fate.canon ? `Canon fate ${fate.number}` : `Contraband fate ${fate.number}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl text-balance",
						children: fate.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-4 border-t border-dashed border-ink/30" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-pretty leading-relaxed",
						children: fate.story
					}),
					pay ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-4 border-t border-dashed border-ink/30" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { pay })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-ink/60",
						children: "Already on file. The till does not pay twice."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-center text-xs font-semibold tracking-widest text-ink/50 uppercase",
						children: "Thank you for working"
					})
				]
			}),
			showNight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-3 rounded-2xl bg-night-2 px-4 py-4",
				children: fate.lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-pretty text-sm leading-relaxed text-paper",
					children: line
				}, `${index}-${line.slice(0, 24)}`))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-12 rounded-full bg-amber text-lg font-semibold text-ink",
				onClick: onAgain,
				children: "Work another night"
			})
		]
	});
}
function Receipt({ pay }) {
	const rows = [
		["Shift", pay.shift],
		[pay.isNew ? "New fate" : "Already filed", pay.discovery],
		["Streak", pay.streak],
		["Tonight's regular", pay.special]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1 text-sm",
		children: [
			rows.map(([label, amount]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between gap-4 tabular-nums",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["+", amount] })]
			}, label)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex justify-between gap-4 border-t border-dashed border-ink/30 pt-2 font-semibold tabular-nums",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Till" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["+", pay.total] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-pretty text-sm leading-relaxed text-ink/70",
				children: "Crumbs buy a look at the next choice, or an undo. After a few nights they stock a secret menu and the legendary nights."
			})
		]
	});
}
function Codex({ found, notes, onBack, onOpen }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [rarity, setRarity] = (0, import_react.useState)("all");
	const [limit, setLimit] = (0, import_react.useState)(24);
	const rows = (0, import_react.useMemo)(() => {
		return Object.entries(found).map(([key, at]) => ({
			...composeFate(indicesFromKey(key)),
			at
		})).sort((a, b) => b.at - a.at);
	}, [found]);
	const filtered = rows.filter((row) => {
		if (rarity !== "all" && row.rarity !== rarity) return false;
		return `${row.title} ${row.number} ${row.crumbs} ${row.rarity}`.toLowerCase().includes(query.trim().toLowerCase());
	});
	const shown = filtered.slice(0, limit);
	const ownedNotes = LEGENDS.filter((legend) => notes.includes(legend.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-4 px-4 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {
				label: "Back",
				onClick: onBack
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-balance text-paper",
				children: "Codex"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-pretty text-stone",
				children: [
					rows.length.toLocaleString(),
					" nights filed. The other",
					" ",
					Math.max(CANON_TOTAL - rows.filter((row) => row.canon).length, 0).toLocaleString(),
					" canon fates are still on the roller."
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => {
					setQuery(event.target.value);
					setLimit(24);
				},
				placeholder: "Search a fate, a guest, a number",
				className: "min-h-12 rounded-2xl bg-night-2 px-4 text-paper placeholder:text-stone",
				"aria-label": "Search filed nights"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					"all",
					"legendary",
					"rare",
					"uncommon",
					"common"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": rarity === item,
					className: rarity === item ? "min-h-11 rounded-full bg-amber px-4 text-sm font-semibold text-ink" : "min-h-11 rounded-full bg-night-2 px-4 text-sm text-paper",
					onClick: () => {
						setRarity(item);
						setLimit(24);
					},
					children: item === "all" ? "All" : RARITY_LABEL[item].replace(" night", "")
				}, item))
			}),
			ownedNotes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2 rounded-2xl bg-night-2 px-4 py-3",
				children: ownedNotes.map((legend) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-pretty text-sm leading-relaxed text-amber",
					children: [
						legend.title,
						": ",
						legend.note
					]
				}, legend.id))
			}) : null,
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-pretty text-stone",
				children: rows.length === 0 ? "No nights filed. The roller believes in you anyway." : "Nothing in the drawer matches that."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: shown.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "w-full rounded-2xl bg-night-2 px-4 py-3 text-left",
					onClick: () => onOpen(row.key),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums text-sm text-amber",
							children: row.number
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-medium text-pretty text-paper",
							children: row.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-stone",
							children: RARITY_LABEL[row.rarity]
						})
					]
				}) }, row.key))
			}),
			shown.length < filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-12 rounded-full bg-night-2 font-medium text-paper",
				onClick: () => setLimit((value) => value + 24),
				children: "Show more"
			}) : null
		]
	});
}
function Shop({ onBack, onPending, onShort }) {
	const save = useSave();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex flex-1 flex-col gap-6 px-4 pb-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {
				label: "Back",
				onClick: onBack
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl text-paper",
					children: "The till"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-pretty leading-relaxed text-stone",
					children: "Crumbs are the night's pocket change. Finish shifts to earn them. Spend them on peeks, rewinds, a secret menu, and the legends you are too tired to brute-force."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-display text-4xl tabular-nums text-amber",
					children: save.crumbs
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-stone",
					children: "crumbs on hand"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-paper",
					children: "How a shift pays"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "flex flex-col gap-1 text-pretty text-sm leading-relaxed text-stone",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Finish the night: 8 crumbs, or 12 if you paid union dues." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "File a fate for the first time: 18, more if the night is strange." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Repeat a fate you already have: 2. The roller prefers new trouble." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Come back on a new day: a streak bonus, up to 7." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Serve tonight's regular: 6 extra." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-paper",
						children: "Secret menu"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopRow, {
						title: "Sky-flavored slushie",
						detail: "A sixth thing to serve. Permanently. The ceiling will notice.",
						action: save.slushie ? "Stocked" : `${COSTS.slushie} crumbs`,
						disabled: save.slushie,
						onClick: () => {
							if (save.crumbs < COSTS.slushie) onShort();
							else onPending({
								kind: "unlock",
								which: "slushie"
							});
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopRow, {
						title: "Raccoon Local 404",
						detail: "A sixth way to meet the dawn. You will be management. Sorry.",
						action: save.raccoonUnion ? "Chartered" : `${COSTS.union} crumbs`,
						disabled: save.raccoonUnion,
						onClick: () => {
							if (save.crumbs < COSTS.union) onShort();
							else onPending({
								kind: "unlock",
								which: "union"
							});
						}
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-paper",
						children: "Receipt frames"
					}),
					FRAME_SHOP.map((item) => {
						const owned = save.frames.includes(item.id);
						const equipped = save.frame === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopRow, {
							title: item.name,
							detail: item.blurb,
							action: equipped ? "On the receipt" : owned ? "Equip" : `${COSTS.frame} crumbs`,
							disabled: equipped,
							onClick: () => {
								if (owned) {
									save.equip(item.id);
									return;
								}
								if (save.crumbs < COSTS.frame) onShort();
								else onPending({
									kind: "frame",
									frame: item.id
								});
							}
						}, item.id);
					}),
					save.frame !== "plain" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 self-start text-sm text-stone",
						onClick: () => save.equip("plain"),
						children: "Take the frame off"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-paper",
						children: "Sticky notes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-pretty text-sm leading-relaxed text-stone",
						children: "The break-room board already whispers. A note says the six steps out loud."
					}),
					LEGENDS.map((legend) => {
						const owned = save.notes.includes(legend.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopRow, {
							title: legend.title,
							detail: owned ? legend.note : legend.rumor,
							action: owned ? "Decoded" : `${COSTS.note} crumbs`,
							disabled: owned,
							onClick: () => {
								if (save.crumbs < COSTS.note) onShort();
								else onPending({
									kind: "note",
									id: legend.id
								});
							}
						}, legend.id);
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-paper",
						children: "Play-money packs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-pretty text-sm leading-relaxed text-stone",
						children: "Play money. Nothing here charges a real card. In a shipped game, this is the screen that would."
					}),
					PACKS.map((pack) => {
						const owned = pack.id === "dues" && save.unionDues || pack.id === "silence" && save.silence;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopRow, {
							title: `${pack.name} · ${pack.price}`,
							detail: pack.crumbs > 0 ? `${pack.crumbs} crumbs. ${pack.detail}` : pack.detail,
							action: owned ? "On the books" : "Ring it up",
							disabled: owned,
							onClick: () => onPending({
								kind: "pack",
								id: pack.id
							})
						}, pack.id);
					})
				]
			})
		]
	});
}
function ShopRow({ title, detail, action, disabled, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		disabled,
		className: "flex min-h-12 flex-col gap-1 rounded-2xl bg-night-2 px-4 py-3 text-left disabled:opacity-60",
		onClick,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-paper",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-pretty text-sm leading-relaxed text-stone",
				children: detail
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-semibold text-amber",
				children: action
			})
		]
	});
}
function BackButton({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "flex min-h-11 items-center gap-2 self-start text-paper",
		onClick,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
			className: "size-4",
			"aria-hidden": true
		}), label]
	});
}
function Confirm({ pending, crumbs, onClose, onYes }) {
	const copy = describe(pending, crumbs);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-night/80 px-4 py-4 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "confirm-title",
			className: "w-full max-w-lg rounded-3xl bg-night-2 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "confirm-title",
					className: "font-display text-2xl text-balance text-paper",
					children: copy.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-pretty leading-relaxed text-stone",
					children: copy.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-12 rounded-full bg-amber font-semibold text-ink disabled:opacity-40",
						disabled: !copy.ok,
						onClick: onYes,
						children: copy.yes
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-12 rounded-full text-paper",
						onClick: onClose,
						children: copy.no
					})]
				})
			]
		})
	});
}
function describe(pending, crumbs) {
	if (pending.kind === "abandon") return {
		title: "Leave the shift?",
		body: "Dawn will not file it. You keep the crumbs you already had. The hot dog keeps rotating.",
		yes: "Abandon",
		no: "Stay",
		ok: true
	};
	if (pending.kind === "pack") {
		const pack = PACKS.find((entry) => entry.id === pending.id);
		return {
			title: `Ring up ${pack?.name ?? "that"}?`,
			body: `Play money, ${pack?.price ?? ""}. Your real cards stay in your real pocket. ${pack?.detail ?? ""}`,
			yes: "Ring it up",
			no: "Put it back",
			ok: true
		};
	}
	if (pending.kind === "unlock") {
		const cost = pending.which === "slushie" ? COSTS.slushie : COSTS.union;
		return {
			title: `Stock ${pending.which === "slushie" ? "the sky slushie" : "Raccoon Local 404"}?`,
			body: `${cost} crumbs, once. It stays on the menu for every night after this.`,
			yes: crumbs >= cost ? `Spend ${cost}` : "Till is short",
			no: "Not tonight",
			ok: crumbs >= cost
		};
	}
	if (pending.kind === "frame") return {
		title: FRAME_SHOP.find((entry) => entry.id === pending.frame)?.name ?? "That frame",
		body: `${COSTS.frame} crumbs. It dresses the filing at dawn.`,
		yes: crumbs >= COSTS.frame ? `Spend ${COSTS.frame}` : "Till is short",
		no: "Leave it",
		ok: crumbs >= COSTS.frame
	};
	return {
		title: LEGENDS.find((entry) => entry.id === pending.id)?.title ?? "Sticky note",
		body: `${COSTS.note} crumbs to read the six steps plainly. The rumor stays free either way.`,
		yes: crumbs >= COSTS.note ? `Spend ${COSTS.note}` : "Till is short",
		no: "Keep guessing",
		ok: crumbs >= COSTS.note
	};
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NightTill, {});
}
//#endregion
export { Home as component };

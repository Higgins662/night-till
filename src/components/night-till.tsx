import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  BookOpen,
  Cookie,
  Copy,
  Eye,
  Lock,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { LEGENDS, SCENES, introFor, type Choice, type Premium } from "@/lib/story/content";
import {
  CANON_TOTAL,
  composeFate,
  dailyBlurb,
  dailyGuest,
  indicesFromKey,
  LEGEND_TOTAL,
  progressLine,
  todayKey,
  type Fate,
  type PayBreakdown,
  type Rarity,
} from "@/lib/story/fate";
import { COSTS, PACKS, useSave, type FrameId, type PackId } from "@/lib/game/save";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

type Screen = "title" | "play" | "ending" | "codex" | "shop" | "gate";
type FramePick = Exclude<FrameId, "plain">;

type Pending =
  | { kind: "pack"; id: PackId }
  | { kind: "unlock"; which: Premium }
  | { kind: "frame"; frame: FramePick }
  | { kind: "note"; id: string }
  | { kind: "abandon" };

const FRAME_SHOP: { id: FramePick; name: string; blurb: string }[] = [
  { id: "gold", name: "Greaseproof gold", blurb: "A ring the color of the OPEN sign." },
  { id: "cherry", name: "Wax-seal cherry", blurb: "For nights that got official." },
  { id: "thermal", name: "Thermal", blurb: "Dashed, like a tape you meant to burn." },
];

const RARITY_LABEL: Record<Rarity, string> = {
  common: "Common night",
  uncommon: "Uncommon night",
  rare: "Rare night",
  legendary: "Legendary night",
};

let audio: AudioContext | null = null;

function blip(on: boolean) {
  if (!on) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "triangle";
    osc.frequency.value = 494;
    gain.gain.setValueAtTime(0.035, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.1);
  } catch {
    /* autoplay can refuse; the night continues */
  }
}

export function NightTill() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    void Promise.resolve(useSave.persist.rehydrate()).finally(() => {
      if (live) setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  if (!ready) {
    return (
      <main className="grid min-h-dvh place-items-center px-6">
        <p className="font-display text-3xl text-balance text-paper">Warming the roller…</p>
      </main>
    );
  }

  return <Game />;
}

function Game() {
  const save = useSave();
  const { user, isPending } = useCurrentUserState();
  const [screen, setScreen] = useState<Screen>("title");
  const [back, setBack] = useState<Screen>("title");
  const [scene, setScene] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [cam, setCam] = useState(false);
  const [hideAd, setHideAd] = useState(false);
  const [fate, setFate] = useState<Fate | null>(null);
  const [pay, setPay] = useState<PayBreakdown | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const [showNight, setShowNight] = useState(false);

  const found = save.found;
  const stats = useMemo(() => {
    let canon = 0;
    let legends = 0;
    for (const key of Object.keys(found)) {
      if (key.startsWith("c")) canon += 1;
      if (composeFate(indicesFromKey(key)).legendId) legends += 1;
    }
    return { canon, legends };
  }, [found]);

  const freeNightUsed = save.nights > 0;
  const signedIn = Boolean(user) && !user?.isDevFallback;

  function open(next: Screen) {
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

  function choose(index: number) {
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
      special: filed.guestId === dailyGuest(),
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

  useEffect(() => {
    if (screen !== "play") return;
    const onKey = (event: KeyboardEvent) => {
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
    // choose closes over the live scene; rebinding each render is the point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, scene, picks, pending, cam]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col">
      <header className="flex items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          className="font-display text-2xl text-paper"
          onClick={() => {
            if (screen === "play") setPending({ kind: "abandon" });
            else {
              setScreen("title");
              setBanner(null);
            }
          }}
        >
          Night Till
        </button>
        <div className="flex items-center gap-2">
          {screen === "play" ? (
            <p className="text-sm text-stone">
              {scene + 1} of {SCENES.length}
            </p>
          ) : save.nights > 0 ? (
            <IconButton label="Codex" onClick={() => open("codex")}>
              <BookOpen className="size-5" aria-hidden />
            </IconButton>
          ) : null}
          {screen === "play" || save.nights === 0 ? (
            <p className="flex min-h-11 items-center gap-1.5 rounded-full bg-night-2 px-3 text-amber" aria-label={`${save.crumbs} crumbs`}>
              <Cookie className="size-4" aria-hidden />
              <span className="tabular-nums font-semibold">{save.crumbs}</span>
            </p>
          ) : (
            <button
              type="button"
              className="flex min-h-11 items-center gap-1.5 rounded-full bg-night-2 px-3 text-amber"
              onClick={() => open("shop")}
              aria-label={`${save.crumbs} crumbs, open the till`}
            >
              <Cookie className="size-4" aria-hidden />
              <span className="tabular-nums font-semibold">{save.crumbs}</span>
            </button>
          )}
        </div>
      </header>

      {banner ? (
        <p className="mx-4 mb-2 rounded-2xl bg-night-2 px-4 py-3 text-sm text-amber" role="status">
          {banner}
        </p>
      ) : null}

      {screen === "title" ? (
        <Title
          canon={stats.canon}
          legends={stats.legends}
          claimed={save.daily === todayKey()}
          sound={save.sound}
          notes={save.notes}
          freeNightUsed={freeNightUsed}
          signedIn={signedIn}
          firstVisit={save.nights === 0}
          secondNight={save.nights === 1}
          onStart={startNight}
          onShop={() => open("shop")}
          onCodex={() => open("codex")}
          onClaim={() => {
            if (save.claimDaily()) {
              setBanner("The till is warm. +20 crumbs.");
              blip(save.sound);
            }
          }}
          onSound={() => save.setSound(!save.sound)}
        />
      ) : null}

      {screen === "gate" ? <LoginGate onBack={() => setScreen("title")} /> : null}

      {screen === "play" ? (
        <Play
          scene={scene}
          picks={picks}
          cam={cam}
          firstNight={save.nights === 0}
          hideAd={hideAd || save.silence || save.nights === 0}
          slushie={save.slushie}
          raccoonUnion={save.raccoonUnion}
          onChoose={choose}
          onLocked={(which) => setPending({ kind: "unlock", which })}
          onCam={buyCam}
          onRewind={rewind}
          onAbandon={() => setPending({ kind: "abandon" })}
          onHideAd={() => setHideAd(true)}
          onShop={() => open("shop")}
        />
      ) : null}

      {screen === "ending" && fate ? (
        <Ending
          fate={fate}
          pay={pay}
          frame={save.frame}
          showNight={showNight}
          onToggleNight={() => setShowNight((value) => !value)}
          onAgain={startNight}
          onCodex={() => open("codex")}
        />
      ) : null}

      {screen === "codex" ? (
        <Codex
          found={found}
          notes={save.notes}
          onBack={() => setScreen(back === "codex" ? "title" : back)}
          onOpen={(key) => {
            setFate(composeFate(indicesFromKey(key)));
            setPay(null);
            setShowNight(false);
            setBack("codex");
            setScreen("ending");
          }}
        />
      ) : null}

      {screen === "shop" ? (
        <Shop
          onBack={() => setScreen(back === "shop" ? "title" : back)}
          onPending={setPending}
          onShort={() => setBanner("The till is short for that.")}
        />
      ) : null}

      {pending ? (
        <Confirm
          pending={pending}
          crumbs={save.crumbs}
          onClose={() => setPending(null)}
          onYes={() => {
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
              setBanner(
                pack.crumbs > 0
                  ? `Rang up. +${pack.crumbs} crumbs. No real card was touched.`
                  : "Rang up. No real card was touched.",
              );
              return;
            }
            if (item.kind === "unlock") {
              if (!save.unlock(item.which)) {
                setBanner("The till is short for that item.");
                return;
              }
              blip(save.sound);
              setBanner(
                item.which === "slushie"
                  ? "Sky slushie is on the menu. It will stay there."
                  : "Local 404 is on the charter. The raccoons look proud.",
              );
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
          }}
        />
      ) : null}
    </div>
  );
}

function LoginGate({ onBack }: { onBack: () => void }) {
  return (
    <main className="flex flex-1 flex-col gap-5 px-4 pb-10">
      <section className="ticket px-6 py-6 shadow-2xl">
        <p className="text-xs font-semibold tracking-widest text-ink/60 uppercase">After the free night</p>
        <h1 className="mt-2 font-display text-4xl text-balance">The till wants a name.</h1>
        <p className="mt-3 text-pretty leading-relaxed">
          One shift is on the house. Sign in so the crumbs and the codex follow you to the next phone.
        </p>
      </section>
      <EmailAuth />
      <div className="flex flex-col gap-3">
        {authEnabled
          ? GROK_PROVIDERS.map((provider) => (
              <button
                key={provider.providerId}
                type="button"
                onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
                className="min-h-12 rounded-full bg-night-2 px-5 font-semibold text-paper"
              >
                Continue with {provider.label}
              </button>
            ))
          : null}
      </div>
      <button type="button" className="min-h-11 self-start text-sm text-stone" onClick={onBack}>
        Back to the kiosk
      </button>
    </main>
  );
}

function EmailAuth() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result =
        mode === "up"
          ? await authClient.signUp.email({ email, password, name: name || "Night clerk", callbackURL: "/" })
          : await authClient.signIn.email({ email, password, callbackURL: "/" });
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

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      {mode === "up" ? (
        <input
          type="text"
          autoComplete="name"
          placeholder="Name on the till"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="min-h-12 rounded-full bg-night-2 px-4 text-paper placeholder:text-stone"
        />
      ) : null}
      <input
        type="email"
        required
        autoComplete="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="min-h-12 rounded-full bg-night-2 px-4 text-paper placeholder:text-stone"
      />
      <input
        type="password"
        required
        minLength={8}
        autoComplete={mode === "up" ? "new-password" : "current-password"}
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="min-h-12 rounded-full bg-night-2 px-4 text-paper placeholder:text-stone"
      />
      {error ? <p className="text-sm text-amber">{error}</p> : null}
      <button type="submit" disabled={busy} className="min-h-12 rounded-full bg-amber px-5 font-semibold text-ink">
        {busy ? "Filing…" : mode === "up" ? "Open an account" : "Sign in"}
      </button>
      <button
        type="button"
        className="min-h-11 text-sm text-stone"
        onClick={() => {
          setMode(mode === "up" ? "in" : "up");
          setError(null);
        }}
      >
        {mode === "up" ? "Already have a name? Sign in." : "No account yet? Open one."}
      </button>
    </form>
  );
}

function CrumbBriefing() {
  return (
    <section className="ticket px-6 py-5 shadow-2xl">
      <p className="text-xs font-semibold tracking-widest text-ink/60 uppercase">Before the second night</p>
      <h2 className="mt-2 font-display text-3xl text-balance">The till paid you in crumbs.</h2>
      <p className="mt-2 text-pretty leading-relaxed">
        They are pocket change for this shift. Spend them when a choice feels blind.
      </p>
      <div className="mt-4">
        <CrumbGuide />
      </div>
    </section>
  );
}

function CrumbGuide() {
  const rows = [
    ["Look ahead", `${COSTS.cam}`, "See what a choice leans toward before you pick it."],
    ["Undo", `${COSTS.rewind}`, "Take back the last choice."],
    ["Sky slushie", `${COSTS.slushie}`, "A sixth thing to put on the counter. Stays stocked."],
    ["Raccoon Local 404", `${COSTS.union}`, "A sixth way to meet the dawn."],
    ["Receipt frame", `${COSTS.frame}`, "Dresses the filing. Purely vain."],
    ["Sticky note", `${COSTS.note}`, "The six exact steps of a legendary night."],
  ] as const;
  return (
    <ul className="flex flex-col gap-3">
      {rows.map(([name, cost, why]) => (
        <li key={name} className="text-pretty text-sm leading-relaxed">
          <span className="font-semibold">{name}</span>
          <span className="tabular-nums text-ink/60"> · {cost}</span>
          <span className="mt-0.5 block text-ink/70">{why}</span>
        </li>
      ))}
    </ul>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-night-2 text-paper"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Title({
  canon,
  legends,
  claimed,
  sound,
  notes,
  freeNightUsed,
  signedIn,
  firstVisit,
  secondNight,
  onStart,
  onShop,
  onCodex,
  onClaim,
  onSound,
}: {
  canon: number;
  legends: number;
  claimed: boolean;
  sound: boolean;
  notes: string[];
  freeNightUsed: boolean;
  signedIn: boolean;
  firstVisit: boolean;
  secondNight: boolean;
  onStart: () => void;
  onShop: () => void;
  onCodex: () => void;
  onClaim: () => void;
  onSound: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col gap-5 px-4 pb-10">
      <p className="neon-open font-display text-5xl">OPEN</p>
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-4xl text-balance text-paper">
          One night. Six choices. Dawn files the rest.
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-stone">
          You run Bite-Size, the last snack kiosk before the highway. Someone will come to the
          counter. Something will break. You decide how the night gets filed.
        </p>
      </div>

      {!firstVisit ? (
        <section className="ticket px-6 py-5 shadow-2xl">
          <p className="text-xs font-semibold tracking-widest text-ink/60 uppercase">Tonight</p>
          <p className="mt-2 text-pretty leading-relaxed">{dailyBlurb()}</p>
          {!claimed ? (
            <button
              type="button"
              className="mt-4 min-h-12 w-full rounded-full bg-ink px-4 font-semibold text-paper"
              onClick={onClaim}
            >
              Warm the till · +{COSTS.daily} crumbs
            </button>
          ) : (
            <p className="mt-3 text-sm text-ink/70">The till is already warm today.</p>
          )}
        </section>
      ) : null}

      {secondNight ? <CrumbBriefing /> : null}

      <button
        type="button"
        className="min-h-14 rounded-full bg-amber px-5 text-lg font-semibold text-ink"
        onClick={onStart}
      >
        {freeNightUsed && !signedIn ? "Sign in for another night" : "Start the night"}
      </button>
      {!firstVisit ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="min-h-12 rounded-full bg-night-2 px-4 font-medium text-paper"
            onClick={onCodex}
          >
            Codex
          </button>
          <button
            type="button"
            className="min-h-12 rounded-full bg-night-2 px-4 font-medium text-paper"
            onClick={onShop}
          >
            The till
          </button>
        </div>
      ) : null}

      {!firstVisit ? (
        <>
          <p className="text-pretty text-sm leading-relaxed text-stone">{progressLine(canon)}</p>
          <p className="tabular-nums text-sm text-stone">
            {canon.toLocaleString()} of {CANON_TOTAL.toLocaleString()} canon nights · {legends} of{" "}
            {LEGEND_TOTAL} legends
          </p>
          <p className="text-pretty text-sm text-stone">
            {signedIn
              ? "Signed in. The till will keep your nights."
              : freeNightUsed
                ? "The free night is filed. The next one wants a name."
                : "The first night is free. No name required."}
          </p>
          {signedIn ? <UserButton /> : null}
        </>
      ) : (
        <p className="text-pretty text-sm text-stone">Six choices. Then dawn files the rest.</p>
      )}

      {!firstVisit && !secondNight ? (
        <details className="rounded-2xl bg-night-2 px-4 py-3">
          <summary className="min-h-11 font-medium text-paper">What crumbs buy</summary>
          <div className="pb-2 pt-3">
            <CrumbGuide />
          </div>
        </details>
      ) : null}

      {!firstVisit ? (
        <details className="rounded-2xl bg-night-2 px-4 py-3">
          <summary className="min-h-11 font-medium text-paper">Break-room board</summary>
          <ul className="mt-3 flex flex-col gap-3 pb-2">
            {LEGENDS.map((legend) => (
              <li key={legend.id} className="text-pretty text-sm leading-relaxed text-stone">
                {legend.rumor}
                {notes.includes(legend.id) ? (
                  <span className="mt-1 block text-amber">{legend.note}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <button
        type="button"
        className="flex min-h-11 items-center gap-2 self-start text-sm text-stone"
        onClick={onSound}
      >
        {sound ? <Volume2 className="size-4" aria-hidden /> : <VolumeX className="size-4" aria-hidden />}
        Roller hum {sound ? "on" : "off"}
      </button>
    </main>
  );
}

function Play({
  scene,
  picks,
  cam,
  firstNight,
  hideAd,
  slushie,
  raccoonUnion,
  onChoose,
  onLocked,
  onCam,
  onRewind,
  onAbandon,
  onHideAd,
  onShop,
}: {
  scene: number;
  picks: number[];
  cam: boolean;
  firstNight: boolean;
  hideAd: boolean;
  slushie: boolean;
  raccoonUnion: boolean;
  onChoose: (index: number) => void;
  onLocked: (which: Premium) => void;
  onCam: () => void;
  onRewind: () => void;
  onAbandon: () => void;
  onHideAd: () => void;
  onShop: () => void;
}) {
  const beat = SCENES[scene];
  const previous =
    scene > 0 ? SCENES[scene - 1]?.choices[picks[scene - 1] ?? -1] : undefined;
  if (!beat) return null;

  return (
    <main className="flex flex-1 flex-col gap-4 px-4 pb-8">
      <p className="text-xs font-semibold tracking-widest text-stone uppercase">
        {beat.kicker}
      </p>

      {!hideAd && scene === 3 ? (
        <aside className="rounded-2xl border border-stone/40 px-4 py-3">
          <p className="text-xs font-semibold tracking-widest text-amber">Frost-Bite</p>
          <p className="mt-1 text-pretty text-sm leading-relaxed text-stone">
            The freezer that remembers your name. A proud interruption in the middle of your shift.
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" className="min-h-11 rounded-full px-3 text-sm text-paper" onClick={onHideAd}>
              Not now
            </button>
            <button
              type="button"
              className="min-h-11 rounded-full bg-night-2 px-4 text-sm text-amber"
              onClick={onShop}
            >
              Silence the buzz
            </button>
          </div>
        </aside>
      ) : null}

      <article className="ticket scene-in px-6 py-6 shadow-2xl">
        <p className="text-center text-xs font-semibold tracking-widest text-ink/50 uppercase">
          Bite-Size · Night shift
        </p>
        <div className="my-3 border-t border-dashed border-ink/30" />
        {previous ? <p className="text-pretty leading-relaxed">{previous.resolve}</p> : null}
        {previous ? <div className="my-4 border-t border-dashed border-ink/30" /> : null}
        <h1 className="font-display text-3xl text-balance">{introFor(scene, picks)}</h1>
      </article>

      <div className="flex flex-col gap-2">
        {beat.choices.map((choice, index) => {
          if (firstNight && choice.premium) return null;
          return (
            <ChoiceButton
              key={choice.id}
              index={index}
              choice={choice}
              cam={cam}
              locked={
                (choice.premium === "slushie" && !slushie) ||
                (choice.premium === "union" && !raccoonUnion)
              }
              onChoose={() => onChoose(index)}
              onLocked={() => choice.premium && onLocked(choice.premium)}
            />
          );
        })}
      </div>

      {!firstNight ? (
        <div className="mt-1 flex flex-wrap gap-2">
          <button
            type="button"
            className="flex min-h-11 items-center gap-2 rounded-full bg-night-2 px-4 text-sm text-paper"
            onClick={onCam}
            disabled={cam}
          >
            <Eye className="size-4 text-amber" aria-hidden />
            {cam ? "You can see the lean" : `Look ahead · ${COSTS.cam} crumbs`}
          </button>
          <button
            type="button"
            className="flex min-h-11 items-center gap-2 rounded-full bg-night-2 px-4 text-sm text-paper disabled:opacity-40"
            onClick={onRewind}
            disabled={picks.length === 0}
          >
            <RotateCcw className="size-4 text-amber" aria-hidden />
            {picks.length === 0 ? "Nothing to undo yet" : `Undo the last choice · ${COSTS.rewind} crumbs`}
          </button>
          <button type="button" className="min-h-11 rounded-full px-3 text-sm text-cherry" onClick={onAbandon}>
            Abandon shift
          </button>
        </div>
      ) : (
        <button type="button" className="min-h-11 self-start text-sm text-stone" onClick={onAbandon}>
          Leave the shift
        </button>
      )}
      <p className="hidden text-sm text-stone sm:block">Keys 1 through {beat.choices.length} pick a path.</p>
    </main>
  );
}

function ChoiceButton({
  index,
  choice,
  cam,
  locked,
  onChoose,
  onLocked,
}: {
  index: number;
  choice: Choice;
  cam: boolean;
  locked: boolean;
  onChoose: () => void;
  onLocked: () => void;
}) {
  const cost = choice.premium === "slushie" ? COSTS.slushie : COSTS.union;
  return (
    <button
      type="button"
      className="min-h-12 rounded-2xl bg-night-2 px-4 py-3 text-left text-paper"
      onClick={locked ? onLocked : onChoose}
    >
      <span className="flex items-start gap-3">
        <span className="tabular-nums text-amber">{String(index + 1).padStart(2, "0")}</span>
        <span className="flex-1">
          <span className="flex items-center gap-2 font-medium">
            {locked ? <Lock className="size-4 text-amber" aria-hidden /> : null}
            {choice.label}
          </span>
          {locked ? (
            <span className="mt-1 block text-sm text-amber">Stock it · {cost} crumbs</span>
          ) : null}
          {cam && !locked ? <span className="mt-1 block text-sm text-pretty text-amber">{choice.lean}</span> : null}
        </span>
      </span>
    </button>
  );
}

function Ending({
  fate,
  pay,
  frame,
  showNight,
  onToggleNight,
  onAgain,
  onCodex,
}: {
  fate: Fate;
  pay: PayBreakdown | null;
  frame: FrameId;
  showNight: boolean;
  onToggleNight: () => void;
  onAgain: () => void;
  onCodex: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const ring =
    frame === "gold"
      ? "ring-2 ring-amber"
      : frame === "cherry"
        ? "ring-2 ring-cherry"
        : frame === "thermal"
          ? "ring-2 ring-ink ring-offset-2 ring-offset-paper"
          : "";

  return (
    <main className="flex flex-1 flex-col gap-4 px-4 pb-10">
      <article className={`ticket scene-in px-6 py-6 shadow-2xl ${ring}`}>
        <p className="text-center text-xs font-semibold tracking-widest text-ink/50 uppercase">
          Bite-Size · Filed at dawn
        </p>
        <div className="my-3 border-t border-dashed border-ink/30" />
        <p className="tabular-nums text-sm text-ink/70">
          {fate.canon ? `Canon fate ${fate.number}` : `Contraband fate ${fate.number}`}
        </p>
        <h1 className="mt-2 font-display text-3xl text-balance">{fate.title}</h1>
        <div className="my-4 border-t border-dashed border-ink/30" />
        <p className="text-pretty leading-relaxed">{fate.story}</p>
        {pay ? (
          <>
            <div className="my-4 border-t border-dashed border-ink/30" />
            <Receipt pay={pay} />
          </>
        ) : (
          <p className="mt-4 text-sm text-ink/60">Already on file. The till does not pay twice.</p>
        )}
        <p className="mt-5 text-center text-xs font-semibold tracking-widest text-ink/50 uppercase">
          Thank you for working
        </p>
      </article>

      {showNight ? (
        <div className="flex flex-col gap-3 rounded-2xl bg-night-2 px-4 py-4">
          {fate.lines.map((line, index) => (
            <p key={`${index}-${line.slice(0, 24)}`} className="text-pretty text-sm leading-relaxed text-paper">
              {line}
            </p>
          ))}
        </div>
      ) : null}

      <button
        type="button"
        className="min-h-12 rounded-full bg-amber text-lg font-semibold text-ink"
        onClick={onAgain}
      >
        Work another night
      </button>
    </main>
  );
}

function Receipt({ pay }: { pay: PayBreakdown }) {
  const rows = [
    ["Shift", pay.shift],
    [pay.isNew ? "New fate" : "Already filed", pay.discovery],
    ["Streak", pay.streak],
    ["Tonight's regular", pay.special],
  ] as const;
  return (
    <div className="flex flex-col gap-1 text-sm">
      {rows.map(([label, amount]) => (
        <div key={label} className="flex justify-between gap-4 tabular-nums">
          <span>{label}</span>
          <span>+{amount}</span>
        </div>
      ))}
      <div className="mt-2 flex justify-between gap-4 border-t border-dashed border-ink/30 pt-2 font-semibold tabular-nums">
        <span>Till</span>
        <span>+{pay.total}</span>
      </div>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-ink/70">
        Crumbs buy a look at the next choice, or an undo. After a few nights they stock a secret
        menu and the legendary nights.
      </p>
    </div>
  );
}

function RarityPill({ rarity }: { rarity: Rarity }) {
  const tone =
    rarity === "legendary"
      ? "bg-cherry text-paper"
      : rarity === "rare"
        ? "bg-amber text-ink"
        : "bg-ink/10 text-ink";
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>
      {RARITY_LABEL[rarity]}
    </span>
  );
}

function Codex({
  found,
  notes,
  onBack,
  onOpen,
}: {
  found: Record<string, number>;
  notes: string[];
  onBack: () => void;
  onOpen: (key: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [rarity, setRarity] = useState<Rarity | "all">("all");
  const [limit, setLimit] = useState(24);
  const rows = useMemo(() => {
    return Object.entries(found)
      .map(([key, at]) => ({ ...composeFate(indicesFromKey(key)), at }))
      .sort((a, b) => b.at - a.at);
  }, [found]);
  const filtered = rows.filter((row) => {
    if (rarity !== "all" && row.rarity !== rarity) return false;
    const hay = `${row.title} ${row.number} ${row.crumbs} ${row.rarity}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });
  const shown = filtered.slice(0, limit);
  const ownedNotes = LEGENDS.filter((legend) => notes.includes(legend.id));

  return (
    <main className="flex flex-1 flex-col gap-4 px-4 pb-10">
      <BackButton label="Back" onClick={onBack} />
      <div>
        <h1 className="font-display text-4xl text-balance text-paper">Codex</h1>
        <p className="mt-2 text-pretty text-stone">
          {rows.length.toLocaleString()} nights filed. The other{" "}
          {Math.max(CANON_TOTAL - rows.filter((row) => row.canon).length, 0).toLocaleString()} canon
          fates are still on the roller.
        </p>
      </div>
      <input
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setLimit(24);
        }}
        placeholder="Search a fate, a guest, a number"
        className="min-h-12 rounded-2xl bg-night-2 px-4 text-paper placeholder:text-stone"
        aria-label="Search filed nights"
      />
      <div className="flex flex-wrap gap-2">
        {(["all", "legendary", "rare", "uncommon", "common"] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={rarity === item}
            className={
              rarity === item
                ? "min-h-11 rounded-full bg-amber px-4 text-sm font-semibold text-ink"
                : "min-h-11 rounded-full bg-night-2 px-4 text-sm text-paper"
            }
            onClick={() => {
              setRarity(item);
              setLimit(24);
            }}
          >
            {item === "all" ? "All" : RARITY_LABEL[item].replace(" night", "")}
          </button>
        ))}
      </div>
      {ownedNotes.length > 0 ? (
        <ul className="flex flex-col gap-2 rounded-2xl bg-night-2 px-4 py-3">
          {ownedNotes.map((legend) => (
            <li key={legend.id} className="text-pretty text-sm leading-relaxed text-amber">
              {legend.title}: {legend.note}
            </li>
          ))}
        </ul>
      ) : null}
      {shown.length === 0 ? (
        <p className="text-pretty text-stone">
          {rows.length === 0
            ? "No nights filed. The roller believes in you anyway."
            : "Nothing in the drawer matches that."}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {shown.map((row) => (
            <li key={row.key}>
              <button
                type="button"
                className="w-full rounded-2xl bg-night-2 px-4 py-3 text-left"
                onClick={() => onOpen(row.key)}
              >
                <span className="tabular-nums text-sm text-amber">{row.number}</span>
                <span className="mt-1 block font-medium text-pretty text-paper">{row.title}</span>
                <span className="mt-1 block text-sm text-stone">{RARITY_LABEL[row.rarity]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {shown.length < filtered.length ? (
        <button
          type="button"
          className="min-h-12 rounded-full bg-night-2 font-medium text-paper"
          onClick={() => setLimit((value) => value + 24)}
        >
          Show more
        </button>
      ) : null}
    </main>
  );
}

function Shop({
  onBack,
  onPending,
  onShort,
}: {
  onBack: () => void;
  onPending: (pending: Pending) => void;
  onShort: () => void;
}) {
  const save = useSave();
  return (
    <main className="flex flex-1 flex-col gap-6 px-4 pb-12">
      <BackButton label="Back" onClick={onBack} />
      <div>
        <h1 className="font-display text-4xl text-paper">The till</h1>
        <p className="mt-2 text-pretty leading-relaxed text-stone">
          Crumbs are the night's pocket change. Finish shifts to earn them. Spend them on peeks,
          rewinds, a secret menu, and the legends you are too tired to brute-force.
        </p>
        <p className="mt-3 font-display text-4xl tabular-nums text-amber">{save.crumbs}</p>
        <p className="text-sm text-stone">crumbs on hand</p>
      </div>

      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl text-paper">How a shift pays</h2>
        <ul className="flex flex-col gap-1 text-pretty text-sm leading-relaxed text-stone">
          <li>Finish the night: 8 crumbs, or 12 if you paid union dues.</li>
          <li>File a fate for the first time: 18, more if the night is strange.</li>
          <li>Repeat a fate you already have: 2. The roller prefers new trouble.</li>
          <li>Come back on a new day: a streak bonus, up to 7.</li>
          <li>Serve tonight's regular: 6 extra.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl text-paper">Secret menu</h2>
        <ShopRow
          title="Sky-flavored slushie"
          detail="A sixth thing to serve. Permanently. The ceiling will notice."
          action={save.slushie ? "Stocked" : `${COSTS.slushie} crumbs`}
          disabled={save.slushie}
          onClick={() => {
            if (save.crumbs < COSTS.slushie) onShort();
            else onPending({ kind: "unlock", which: "slushie" });
          }}
        />
        <ShopRow
          title="Raccoon Local 404"
          detail="A sixth way to meet the dawn. You will be management. Sorry."
          action={save.raccoonUnion ? "Chartered" : `${COSTS.union} crumbs`}
          disabled={save.raccoonUnion}
          onClick={() => {
            if (save.crumbs < COSTS.union) onShort();
            else onPending({ kind: "unlock", which: "union" });
          }}
        />
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl text-paper">Receipt frames</h2>
        {FRAME_SHOP.map((item) => {
          const owned = save.frames.includes(item.id);
          const equipped = save.frame === item.id;
          return (
            <ShopRow
              key={item.id}
              title={item.name}
              detail={item.blurb}
              action={equipped ? "On the receipt" : owned ? "Equip" : `${COSTS.frame} crumbs`}
              disabled={equipped}
              onClick={() => {
                if (owned) {
                  save.equip(item.id);
                  return;
                }
                if (save.crumbs < COSTS.frame) onShort();
                else onPending({ kind: "frame", frame: item.id });
              }}
            />
          );
        })}
        {save.frame !== "plain" ? (
          <button
            type="button"
            className="min-h-11 self-start text-sm text-stone"
            onClick={() => save.equip("plain")}
          >
            Take the frame off
          </button>
        ) : null}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl text-paper">Sticky notes</h2>
        <p className="text-pretty text-sm leading-relaxed text-stone">
          The break-room board already whispers. A note says the six steps out loud.
        </p>
        {LEGENDS.map((legend) => {
          const owned = save.notes.includes(legend.id);
          return (
            <ShopRow
              key={legend.id}
              title={legend.title}
              detail={owned ? legend.note : legend.rumor}
              action={owned ? "Decoded" : `${COSTS.note} crumbs`}
              disabled={owned}
              onClick={() => {
                if (save.crumbs < COSTS.note) onShort();
                else onPending({ kind: "note", id: legend.id });
              }}
            />
          );
        })}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl text-paper">Play-money packs</h2>
        <p className="text-pretty text-sm leading-relaxed text-stone">
          Play money. Nothing here charges a real card. In a shipped game, this is the screen that
          would.
        </p>
        {PACKS.map((pack) => {
          const owned =
            (pack.id === "dues" && save.unionDues) || (pack.id === "silence" && save.silence);
          return (
            <ShopRow
              key={pack.id}
              title={`${pack.name} · ${pack.price}`}
              detail={
                pack.crumbs > 0 ? `${pack.crumbs} crumbs. ${pack.detail}` : pack.detail
              }
              action={owned ? "On the books" : "Ring it up"}
              disabled={owned}
              onClick={() => onPending({ kind: "pack", id: pack.id })}
            />
          );
        })}
      </section>
    </main>
  );
}

function ShopRow({
  title,
  detail,
  action,
  disabled,
  onClick,
}: {
  title: string;
  detail: string;
  action: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      className="flex min-h-12 flex-col gap-1 rounded-2xl bg-night-2 px-4 py-3 text-left disabled:opacity-60"
      onClick={onClick}
    >
      <span className="font-medium text-paper">{title}</span>
      <span className="text-pretty text-sm leading-relaxed text-stone">{detail}</span>
      <span className="text-sm font-semibold text-amber">{action}</span>
    </button>
  );
}

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="flex min-h-11 items-center gap-2 self-start text-paper" onClick={onClick}>
      <ArrowLeft className="size-4" aria-hidden />
      {label}
    </button>
  );
}

function Confirm({
  pending,
  crumbs,
  onClose,
  onYes,
}: {
  pending: Pending;
  crumbs: number;
  onClose: () => void;
  onYes: () => void;
}) {
  const copy = describe(pending, crumbs);
  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-night/80 px-4 py-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-lg rounded-3xl bg-night-2 p-5"
      >
        <h2 id="confirm-title" className="font-display text-2xl text-balance text-paper">
          {copy.title}
        </h2>
        <p className="mt-2 text-pretty leading-relaxed text-stone">{copy.body}</p>
        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            className="min-h-12 rounded-full bg-amber font-semibold text-ink disabled:opacity-40"
            disabled={!copy.ok}
            onClick={onYes}
          >
            {copy.yes}
          </button>
          <button type="button" className="min-h-12 rounded-full text-paper" onClick={onClose}>
            {copy.no}
          </button>
        </div>
      </div>
    </div>
  );
}

function describe(pending: Pending, crumbs: number): { title: string; body: string; yes: string; no: string; ok: boolean } {
  if (pending.kind === "abandon") {
    return {
      title: "Leave the shift?",
      body: "Dawn will not file it. You keep the crumbs you already had. The hot dog keeps rotating.",
      yes: "Abandon",
      no: "Stay",
      ok: true,
    };
  }
  if (pending.kind === "pack") {
    const pack = PACKS.find((entry) => entry.id === pending.id);
    return {
      title: `Ring up ${pack?.name ?? "that"}?`,
      body: `Play money, ${pack?.price ?? ""}. Your real cards stay in your real pocket. ${pack?.detail ?? ""}`,
      yes: "Ring it up",
      no: "Put it back",
      ok: true,
    };
  }
  if (pending.kind === "unlock") {
    const cost = pending.which === "slushie" ? COSTS.slushie : COSTS.union;
    const name = pending.which === "slushie" ? "the sky slushie" : "Raccoon Local 404";
    return {
      title: `Stock ${name}?`,
      body: `${cost} crumbs, once. It stays on the menu for every night after this.`,
      yes: crumbs >= cost ? `Spend ${cost}` : "Till is short",
      no: "Not tonight",
      ok: crumbs >= cost,
    };
  }
  if (pending.kind === "frame") {
    const frame = FRAME_SHOP.find((entry) => entry.id === pending.frame);
    return {
      title: frame?.name ?? "That frame",
      body: `${COSTS.frame} crumbs. It dresses the filing at dawn.`,
      yes: crumbs >= COSTS.frame ? `Spend ${COSTS.frame}` : "Till is short",
      no: "Leave it",
      ok: crumbs >= COSTS.frame,
    };
  }
  const legend = LEGENDS.find((entry) => entry.id === pending.id);
  return {
    title: legend?.title ?? "Sticky note",
    body: `${COSTS.note} crumbs to read the six steps plainly. The rumor stays free either way.`,
    yes: crumbs >= COSTS.note ? `Spend ${COSTS.note}` : "Till is short",
    no: "Keep guessing",
    ok: crumbs >= COSTS.note,
  };
}

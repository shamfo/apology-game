import { useState } from "react";

const JSONBIN_KEY = "$2a$10$Lhh5DZIUNnJiEewVgfVvKecMJD6jW0rw6/X0dx9CDVk5dksPlX1NC";

async function logVerdict(verdict) {
  try {
    await fetch("https://api.jsonbin.io/v3/b", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": JSONBIN_KEY,
        "X-Bin-Name": "kaitlyn-verdict",
      },
      body: JSON.stringify({ verdict, time: new Date().toLocaleString() }),
    });
  } catch (e) {}
}

const s = {
  page: {
    minHeight: "100vh",
    background: "#0d0d0d",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    fontFamily: "system-ui, sans-serif",
  },
  card: (fade) => ({
    maxWidth: 400,
    width: "100%",
    opacity: fade ? 1 : 0,
    transform: fade ? "translateY(0)" : "translateY(8px)",
    transition: "opacity 0.2s, transform 0.2s",
  }),
  label: { color: "#555", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  title: { color: "#fff", fontSize: 22, fontWeight: 700, marginBottom: 12, lineHeight: 1.3 },
  body: { color: "#aaa", fontSize: 14, lineHeight: 1.7, marginBottom: 8 },
  sub: { color: "#444", fontSize: 12, fontStyle: "italic", marginBottom: 24 },
  divider: { borderTop: "1px solid #1e1e1e", margin: "24px 0" },
  btn: (border = "#333", color = "#ccc") => ({
    width: "100%",
    background: "transparent",
    border: `1px solid ${border}`,
    color,
    borderRadius: 6,
    padding: "11px 16px",
    fontSize: 13,
    cursor: "pointer",
    textAlign: "left",
    marginTop: 8,
    fontFamily: "system-ui, sans-serif",
  }),
};

const persistAttempts = [
  {
    id: "persist1",
    label: "Come on",
    title: "ok but hear me out",
    body: "i actually feel bad about it. like genuinely. i'm not just saying that",
    choices: [
      { text: "fine whatever, forgiven", verdict: "forgiven", next: "final" },
      { text: "still not buying it", next: "persist2" },
    ],
  },
  {
    id: "persist2",
    label: "Please",
    title: "kaitlyn.",
    body: "i made u a whole website. that has to count for something right",
    choices: [
      { text: "ok the website is kinda funny, forgiven", verdict: "forgiven", next: "final" },
      { text: "the website doesn't fix anything", next: "persist3" },
    ],
  },
  {
    id: "persist3",
    label: "Last chance",
    title: "ok i'm begging at this point",
    body: "i'll hype u every single game from now on. every good play. every win. i got u",
    choices: [
      { text: "ugh fine. forgiven.", verdict: "forgiven", next: "final" },
      { text: "ok actually fine. forgiven.", verdict: "forgiven", next: "final" },
    ],
  },
];

export default function App() {
  const [stage, setStage] = useState("intro");
  const [fade, setFade] = useState(true);
  const [persistIdx, setPersistIdx] = useState(0);

  const go = (next) => {
    setFade(false);
    setTimeout(() => { setStage(next); setFade(true); }, 200);
  };

  const pick = (verdict, next) => {
    if (verdict) logVerdict(verdict);
    if (next === "cooked") {
      const attempt = persistAttempts[persistIdx];
      if (attempt) {
        go(attempt.id);
      } else {
        go("persist3");
      }
    } else {
      go(next);
    }
  };

  const handlePersist = (choice) => {
    if (choice.verdict) logVerdict(choice.verdict);
    if (choice.next === "persist2" || choice.next === "persist3") {
      setPersistIdx((i) => Math.min(i + 1, persistAttempts.length - 1));
      go(choice.next);
    } else {
      go(choice.next);
    }
  };

  const currentPersist = persistAttempts.find((p) => p.id === stage);

  return (
    <div style={s.page}>
      <div style={s.card(fade)}>

        {stage === "intro" && <>
          <div style={s.label}>for kaitlyn</div>
          <div style={s.title}>A Wild Jarett Appears...</div>
          <div style={s.body}>He looks... guilty.</div>
          <div style={s.divider} />
          <button style={s.btn()} onClick={() => go("crime1")}>Talk to him →</button>
        </>}

        {stage === "crime1" && <>
          <div style={s.label}>ok so</div>
          <div style={s.title}>i left without saying goodnight</div>
          <div style={s.sub}>that was mid of me ngl</div>
          <div style={s.divider} />
          <button style={s.btn()} onClick={() => go("crime2")}>and??</button>
        </>}

        {stage === "crime2" && <>
          <div style={s.label}>also</div>
          <div style={s.title}>i only ever said something when u messed up and never when u did good</div>
          <div style={s.sub}>which is actually kinda bad</div>
          <div style={s.divider} />
          <button style={s.btn()} onClick={() => go("apology")}>ur right keep going</button>
        </>}

        {stage === "apology" && <>
          <div style={s.label}>the actual apology</div>
          <div style={{ ...s.body, color: "#ddd", fontSize: 15, lineHeight: 1.8, marginBottom: 24 }}>
            "i'm sorry for leaving without saying goodnight and for only speaking up when u messed up instead of hyping u when u did good. that wasn't fair to u kaitlyn."
          </div>
          <div style={s.divider} />
          <button style={s.btn()} onClick={() => go("choice")}>do you accept? →</button>
        </>}

        {stage === "choice" && <>
          <div style={s.label}>the verdict</div>
          <div style={s.title}>what's the call</div>
          <div style={s.divider} />
          <button style={s.btn("#2d4a2d", "#4ade80")} onClick={() => pick("forgiven", "final")}>✅ fine, ur forgiven</button>
          <button style={s.btn("#1e2d4a", "#60a5fa")} onClick={() => pick("ice", "ice")}>🙄 ur on thin ice</button>
          <button style={s.btn("#4a1e1e", "#f87171")} onClick={() => pick(null, "cooked")}>💀 nah ur cooked</button>
        </>}

        {stage === "ice" && <>
          <div style={s.label}>thin ice mode</div>
          <div style={s.title}>probation active</div>
          <div style={s.body}>i'll take it. i won't mess up again fr</div>
          <div style={s.divider} />
          <button style={s.btn("#2d4a2d", "#4ade80")} onClick={() => pick("ice-forgiven", "final")}>ok actually ur forgiven</button>
          <button style={s.btn("#1e2d4a", "#60a5fa")} onClick={() => go("ice2")}>thin ice it is</button>
        </>}

        {stage === "ice2" && <>
          <div style={s.label}>ok but</div>
          <div style={s.title}>can we just drop the thin ice thing</div>
          <div style={s.body}>i said i was sorry and i meant it. i don't want u to still be lowkey mad at me</div>
          <div style={s.divider} />
          <button style={s.btn("#2d4a2d", "#4ade80")} onClick={() => pick("ice-forgiven", "final")}>fine ur actually forgiven</button>
          <button style={s.btn("#333", "#ccc")} onClick={() => go("ice3")}>the ice stays</button>
        </>}

        {stage === "ice3" && <>
          <div style={s.label}>kaitlyn.</div>
          <div style={s.title}>i will hype u every single game</div>
          <div style={s.body}>every good play. every carry. every time. just say forgiven and i'll prove it</div>
          <div style={s.divider} />
          <button style={s.btn("#2d4a2d", "#4ade80")} onClick={() => pick("ice-forgiven", "final")}>ugh fine. fully forgiven.</button>
          <button style={s.btn("#2d4a2d", "#4ade80")} onClick={() => pick("ice-forgiven", "final")}>ok ok. forgiven.</button>
        </>}

        {currentPersist && <>
          <div style={s.label}>{currentPersist.label}</div>
          <div style={s.title}>{currentPersist.title}</div>
          <div style={{ ...s.body, marginBottom: 24 }}>{currentPersist.body}</div>
          <div style={s.divider} />
          {currentPersist.choices.map((c, i) => (
            <button
              key={i}
              style={s.btn(c.verdict ? "#2d4a2d" : "#333", c.verdict ? "#4ade80" : "#ccc")}
              onClick={() => handlePersist(c)}
            >
              {c.text}
            </button>
          ))}
        </>}

        {stage === "final" && <>
          <div style={s.label}>achievement unlocked</div>
          <div style={s.title}>best friend restored 🎉</div>
          <div style={s.body}>ggs only from here. i got u every game from now on</div>
          <div style={s.divider} />
          <button style={s.btn("#222", "#444")} onClick={() => go("intro")}>replay</button>
        </>}

      </div>
    </div>
  );
}

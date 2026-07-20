import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  BarChart3,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Compass,
  CreditCard,
  Flame,
  Gauge,
  Home,
  MessageSquareText,
  PenLine,
  Rocket,
  Save,
  Search,
  ShieldAlert,
  Sparkles,
  Target,
  Users,
  WalletCards,
} from "lucide-react";
import "./styles.css";

const missions = [
  {
    id: "market",
    title: "ค้นหาตลาดที่ใช่",
    stage: "ไอเดีย",
    score: 82,
    progress: 100,
    output: "สมมติฐานตลาด",
    objective: "เลือกตลาดที่สัมพันธ์กับทักษะ ความน่าเชื่อถือ และข้อจำกัดชีวิต",
    steps: ["สรุปทักษะ", "เลือกกลุ่มเป้าหมาย", "ตรวจหลักฐานความน่าเชื่อถือ", "เลือกตลาดเดียว"],
  },
  {
    id: "pain",
    title: "ค้นหาปัญหาที่คนยอมจ่าย",
    stage: "ปัญหา",
    score: 68,
    progress: 75,
    output: "แผนที่ปัญหา",
    objective: "แยกปัญหาที่คนแค่บ่น ออกจากปัญหาที่คนยอมจ่ายเงินเพื่อแก้",
    steps: ["กำหนดพื้นที่ปัญหา", "ค้นหาปัญหาที่มองเห็น", "หาปัญหาราก", "สร้างคำถามสัมภาษณ์"],
  },
  {
    id: "validation",
    title: "ตรวจสอบความต้องการซื้อ",
    stage: "ตรวจสอบตลาด",
    score: 44,
    progress: 40,
    output: "สคริปต์สัมภาษณ์",
    objective: "คุยกับลูกค้าจริงก่อนสร้างสินค้าเต็มรูปแบบ",
    steps: ["ร่างสคริปต์สัมภาษณ์", "นัดคุย 5 คน", "ทดสอบขายล่วงหน้า", "ให้คะแนนหลักฐาน"],
  },
  {
    id: "offer",
    title: "สร้างข้อเสนอที่ขายได้",
    stage: "ข้อเสนอ",
    score: 58,
    progress: 25,
    output: "ร่างข้อเสนอที่ขายได้",
    objective: "สร้างข้อเสนอที่มีคำสัญญา กลไก หลักฐาน ราคา และการลดความเสี่ยงชัดเจน",
    steps: ["กลุ่มเป้าหมาย", "ปัญหา", "ผลลัพธ์ที่อยากได้", "คำสัญญา", "กลไก", "ชุดคุณค่า", "ราคา", "หลักฐาน"],
  },
  {
    id: "launch",
    title: "เตรียมเปิดขาย",
    stage: "เปิดขาย",
    score: 36,
    progress: 10,
    output: "แผนเปิดขาย",
    objective: "เปลี่ยนข้อเสนอเป็นแผนเปิดขายที่มีคอนเทนต์ คำชวนซื้อ เช็กลิสต์ และการรีวิวหลังจบ",
    steps: ["เลือกช่องทาง", "กำหนดวันเปิดขาย", "วางแผนคอนเทนต์", "เขียนคำชวนซื้อ", "เตรียมรีวิว"],
  },
];

const lessons = [
  { type: "เฟรมเวิร์ก", title: "ทำไมข้อเสนอแรกของคนส่วนใหญ่ขายไม่ออก", time: "8 นาที", mission: "ข้อเสนอ" },
  { type: "เช็กลิสต์", title: "5 คำถามตรวจสอบตลาดก่อนเริ่มสร้างสินค้า", time: "6 นาที", mission: "ตรวจสอบตลาด" },
  { type: "เคสตัวอย่าง", title: "จากไอเดียให้คำปรึกษากว้าง ๆ สู่ชุดเทมเพลตที่ขายล่วงหน้าได้", time: "12 นาที", mission: "ปัญหา" },
  { type: "เทมเพลต", title: "สคริปต์สัมภาษณ์เพื่อหาปัญหาที่มีมูลค่า", time: "4 นาที", mission: "ตรวจสอบตลาด" },
];

const community = [
  { name: "สมชาย", action: "สัมภาษณ์ลูกค้าครบ 5 คนแล้ว", badge: "นักวิจัยตลาด" },
  { name: "แอน", action: "เปิดขายสินค้าแรกและได้ 2 ออเดอร์ใน 48 ชั่วโมง", badge: "เปิดขายครั้งแรก" },
  { name: "บอส", action: "เพิ่มคะแนนข้อเสนอจาก 58 เป็น 82", badge: "นักสร้างข้อเสนอ" },
];

const defaultProfile = {
  name: "บอส",
  work: "นักวางกลยุทธ์คอนเทนต์",
  skills: "กลยุทธ์คอนเทนต์, ธุรกิจออนไลน์, ระบบงานเอไอ",
  audience: "ครีเอเตอร์ไทยและผู้เชี่ยวชาญที่ทำงานคนเดียว",
  audienceSize: "2,500",
  revenue: "0-30,000 บาท/เดือน",
  time: "8 ชั่วโมง/สัปดาห์",
  goal: "เปิดขายข้อเสนอแรกที่ขายได้จริง",
  blocker: "ยังไม่มั่นใจว่าข้อเสนอไหนคนจะยอมจ่ายเงินจริง",
  model: "ชุดเทมเพลต และบริการให้คำปรึกษาต่อยอด",
};

const profileLabels = {
  name: "ชื่อ",
  work: "งานปัจจุบัน",
  skills: "ทักษะ",
  audience: "กลุ่มเป้าหมาย",
  audienceSize: "ขนาดผู้ติดตาม",
  revenue: "รายได้ปัจจุบัน",
  time: "เวลาที่มีต่อสัปดาห์",
  goal: "เป้าหมาย",
  blocker: "สิ่งที่ติดอยู่",
  model: "โมเดลธุรกิจที่สนใจ",
};

const assetTypeLabels = {
  market: "ตลาด",
  decision: "การตัดสินใจ",
  memory: "ความจำ",
  product: "สินค้า",
  pain: "ปัญหา",
  validation: "ตรวจสอบตลาด",
  offer: "ข้อเสนอ",
  launch: "เปิดขาย",
};

const toolTemplates = {
  idea: {
    title: "ตัวช่วยเลือกไอเดียสินค้า",
    shortTitle: "ไอเดียสินค้า",
    cost: 3,
    outputType: "product",
    fields: ["ทักษะ", "กลุ่มเป้าหมาย", "ปัญหา", "รูปแบบสินค้า", "เวลาที่มี"],
  },
  pain: {
    title: "ตัวช่วยค้นหาปัญหา",
    shortTitle: "หาปัญหา",
    cost: 8,
    outputType: "pain",
    fields: ["กลุ่มเป้าหมาย", "ตลาด", "พื้นที่ปัญหา"],
  },
  validation: {
    title: "ตัวช่วยสร้างแผนตรวจสอบตลาด",
    shortTitle: "ตรวจตลาด",
    cost: 8,
    outputType: "validation",
    fields: ["กลุ่มเป้าหมาย", "ปัญหา", "ไอเดียสินค้า"],
  },
  offer: {
    title: "ตัวช่วยสร้างระบบข้อเสนอ",
    shortTitle: "ข้อเสนอ",
    cost: 8,
    outputType: "offer",
    fields: ["กลุ่มเป้าหมาย", "ปัญหา", "ผลลัพธ์ที่ต้องการ", "รูปแบบสินค้า", "หลักฐาน", "ช่วงราคา"],
  },
  launch: {
    title: "ตัวช่วยวางแผนเปิดขาย",
    shortTitle: "เปิดขาย",
    cost: 10,
    outputType: "launch",
    fields: ["ข้อเสนอ", "กลุ่มเป้าหมาย", "ช่องทาง", "วันเปิดขาย", "กำลังผลิตคอนเทนต์"],
  },
};

function useLocalState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const update = (next) => {
    setValue((current) => {
      const resolved = typeof next === "function" ? next(current) : next;
      localStorage.setItem(key, JSON.stringify(resolved));
      return resolved;
    });
  };

  return [value, update];
}

function App() {
  const [view, setView] = useState("dashboard");
  const [profile, setProfile] = useLocalState("jr-os-th-profile", defaultProfile);
  const [activeMission, setActiveMission] = useLocalState("jr-os-th-active-mission", "validation");
  const [credits, setCredits] = useLocalState("jr-os-th-credits", 126);
  const [assets, setAssets] = useLocalState("jr-os-th-assets", [
    {
      type: "market",
      title: "ครีเอเตอร์ไทยที่มีทักษะแต่ยังแพ็กเกจความรู้เป็นข้อเสนอไม่ชัด",
      body: "เป็นกลุ่มที่มีความน่าเชื่อถือระดับหนึ่ง แต่ยังขาดโครงสร้างข้อเสนอและระบบตรวจสอบตลาด",
    },
    {
      type: "decision",
      title: "ยังไม่ควรสร้างคอร์สเต็ม",
      body: "หลักฐานจากตลาดยังน้อยเกินไป ควรสัมภาษณ์ 5 คนก่อนเริ่มสร้างสินค้าเต็มรูปแบบ",
    },
  ]);

  const mission = missions.find((item) => item.id === activeMission) ?? missions[2];
  const readiness = Math.round((missions.reduce((sum, item) => sum + item.score, 0) / missions.length) * 0.82);
  const navItems = [
    ["dashboard", Home, "แดชบอร์ด"],
    ["missions", ClipboardCheck, "ภารกิจ"],
    ["brain", Brain, "สมองธุรกิจ"],
    ["coach", MessageSquareText, "โค้ช JR"],
    ["knowledge", BookOpen, "คลังความรู้"],
    ["community", Users, "ชุมชน"],
    ["analytics", BarChart3, "วิเคราะห์ธุรกิจ"],
    ["billing", WalletCards, "เครดิต"],
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">JR</div>
          <div>
            <strong>JR OS</strong>
            <span>ระบบปฏิบัติการธุรกิจความรู้</span>
          </div>
        </div>
        <nav>
          {navItems.map(([id, Icon, label]) => (
            <button className={view === id ? "active" : ""} key={id} onClick={() => setView(id)}>
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="credit-card">
          <div>
            <span>เครดิตลงมือทำ</span>
            <strong>{credits}</strong>
          </div>
          <CreditCard size={20} />
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p>เป้าหมายปัจจุบัน</p>
            <h1>{profile.goal}</h1>
          </div>
          <button className="primary" onClick={() => setView("missions")}>
            ทำภารกิจต่อ <ChevronRight size={18} />
          </button>
        </header>

        {view === "dashboard" && (
          <Dashboard mission={mission} profile={profile} readiness={readiness} setView={setView} />
        )}
        {view === "missions" && (
          <Missions
            activeMission={activeMission}
            setActiveMission={setActiveMission}
            credits={credits}
            setCredits={setCredits}
            setAssets={setAssets}
          />
        )}
        {view === "brain" && <BusinessBrain profile={profile} setProfile={setProfile} assets={assets} setAssets={setAssets} />}
        {view === "coach" && <Coach mission={mission} profile={profile} />}
        {view === "knowledge" && <Knowledge mission={mission} />}
        {view === "community" && <Community />}
        {view === "analytics" && <Analytics readiness={readiness} />}
        {view === "billing" && <Billing credits={credits} setCredits={setCredits} />}
      </main>
    </div>
  );
}

function Dashboard({ mission, profile, readiness, setView }) {
  return (
    <section className="page-grid dashboard-grid">
      <div className="hero-panel">
        <div className="stage-pill">
          <Compass size={16} />
          ระยะที่ 3: ข้อมูลเยอะ แต่เริ่มเห็นคอขวดแล้ว
        </div>
        <h2>สิ่งที่ควรทำถัดไป: สัมภาษณ์ลูกค้าเพิ่มอีก 3 คน ก่อนเริ่มสร้างสินค้า</h2>
        <p>
          คอขวดตอนนี้คือการตรวจสอบข้อเสนอ คุณมีกลุ่มเป้าหมายที่ชัดขึ้นแล้ว แต่ยังมีหลักฐานไม่พอว่าปัญหานี้เร่งด่วนและคนพร้อมจ่าย
        </p>
        <div className="hero-actions">
          <button className="primary" onClick={() => setView("missions")}>
            เริ่มขั้นตอนตรวจสอบตลาด <Target size={18} />
          </button>
          <button className="secondary" onClick={() => setView("coach")}>
            ถามโค้ช JR
          </button>
        </div>
      </div>

      <MetricCard icon={Gauge} label="คะแนนความพร้อมธุรกิจ" value={`${readiness}/100`} detail="ทิศทางดี แต่หลักฐานยังอ่อน" />
      <MetricCard icon={Activity} label="ความคืบหน้าภารกิจ" value={`${mission.progress}%`} detail={mission.title} />
      <MetricCard icon={ShieldAlert} label="คอขวดปัจจุบัน" value="ตรวจสอบตลาด" detail="ต้องมีหลักฐานก่อนสร้างสินค้า" />
      <MetricCard icon={Flame} label="ความต่อเนื่องสัปดาห์นี้" value="3 วัน" detail="ทำงานสำคัญแล้ว 2 งาน" />

      <div className="panel wide">
        <SectionTitle icon={ClipboardCheck} title="ภารกิจปัจจุบัน" />
        <div className="mission-focus">
          <div>
            <span>{mission.stage}</span>
            <h3>{mission.title}</h3>
            <p>{mission.objective}</p>
          </div>
          <Radial value={mission.progress} />
        </div>
        <div className="step-row">
          {mission.steps.slice(0, 4).map((step, index) => (
            <button key={step} className={index < 2 ? "done step" : "step"}>
              {index < 2 ? <Check size={15} /> : index + 1}
              {step}
            </button>
          ))}
        </div>
      </div>

      <div className="panel">
        <SectionTitle icon={MessageSquareText} title="ข้อความจากโค้ช JR" />
        <blockquote>
          ผมยังไม่แนะนำให้สร้างคอร์สเต็มตอนนี้ กลุ่มเป้าหมายมีศักยภาพ แต่หลักฐานจากตลาดยังบางเกินไป ให้คุยกับลูกค้า 5 คนและลองขายล่วงหน้าเวอร์ชันเล็กก่อน
        </blockquote>
      </div>

      <div className="panel">
        <SectionTitle icon={Brain} title="ภาพรวมสมองธุรกิจ" />
        <dl className="snapshot">
          <div><dt>กลุ่มเป้าหมาย</dt><dd>{profile.audience}</dd></div>
          <div><dt>สิ่งที่ติดอยู่</dt><dd>{profile.blocker}</dd></div>
          <div><dt>โมเดลธุรกิจ</dt><dd>{profile.model}</dd></div>
        </dl>
      </div>
    </section>
  );
}

function Missions({ activeMission, setActiveMission, credits, setCredits, setAssets }) {
  const [toolId, setToolId] = useState("validation");
  const mission = missions.find((item) => item.id === activeMission) ?? missions[2];

  return (
    <section className="missions-layout">
      <div className="mission-list">
        {missions.map((item) => (
          <button
            key={item.id}
            className={activeMission === item.id ? "mission-item selected" : "mission-item"}
            onClick={() => {
              setActiveMission(item.id);
              setToolId(item.id === "market" ? "idea" : item.id);
            }}
          >
            <span>{item.stage}</span>
            <strong>{item.title}</strong>
            <div className="mini-progress"><i style={{ width: `${item.progress}%` }} /></div>
          </button>
        ))}
      </div>

      <div className="panel mission-detail">
        <div className="mission-header">
          <div>
            <p>ภารกิจระยะ {mission.stage}</p>
            <h2>{mission.title}</h2>
            <span>{mission.objective}</span>
          </div>
          <Radial value={mission.progress} />
        </div>
        <ol className="ordered-steps">
          {mission.steps.map((step, index) => (
            <li key={step} className={index < Math.ceil((mission.steps.length * mission.progress) / 100) ? "complete" : ""}>
              <span>{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <ToolRunner tool={toolTemplates[toolId] ?? toolTemplates.validation} setToolId={setToolId} credits={credits} setCredits={setCredits} setAssets={setAssets} />
    </section>
  );
}

function ToolRunner({ tool, setToolId, credits, setCredits, setAssets }) {
  const [result, setResult] = useState(null);
  const canRun = credits >= tool.cost;

  const runTool = () => {
    if (!canRun) return;
    setCredits((value) => value - tool.cost);
    setResult({
      recommendation: "เริ่มจากชุดเทมเพลตขั้นต้นที่ขายได้ สำหรับครีเอเตอร์ไทยที่อยากแพ็กเกจความรู้เป็นข้อเสนอแบบขายได้",
      reasoning: "ไอเดียนี้เข้ากับทักษะของคุณ สร้างได้เร็ว และมีคำสัญญาที่ชัดเรื่องความเร็วและความชัดเจนในการขาย",
      assumptions: ["ครีเอเตอร์รู้ตัวว่ามีปัญหาเรื่องการแพ็กเกจข้อเสนอ", "กลุ่มนี้อยากได้ระบบลงมือทำมากกว่าคอร์สยาว", "ราคาเริ่มต้นควรต่ำพอให้ทดลองซื้อ"],
      validation: ["สัมภาษณ์ครีเอเตอร์ 5 คนภายในสัปดาห์นี้", "ถามความสนใจแบบขายล่วงหน้าก่อนสร้างเต็ม", "เก็บข้อโต้แย้งเป็นคำพูดจริงของลูกค้า"],
      score: tool.outputType === "offer" ? 72 : 64,
    });
  };

  const save = () => {
    if (!result) return;
    setAssets((items) => [
      {
        type: tool.outputType,
        title: `ผลลัพธ์จาก ${tool.title}`,
        body: `${result.recommendation} คะแนน: ${result.score}/100`,
      },
      ...items,
    ]);
  };

  return (
    <div className="panel tool-runner">
      <div className="tool-tabs">
        {Object.entries(toolTemplates).map(([id, item]) => (
          <button key={id} onClick={() => setToolId(id)} className={item.title === tool.title ? "active" : ""}>
            {item.shortTitle}
          </button>
        ))}
      </div>
      <SectionTitle icon={Sparkles} title={tool.title} />
      <div className="field-grid">
        {tool.fields.map((field) => (
          <label key={field}>
            {field}
            <input placeholder={`กรอก${field}`} />
          </label>
        ))}
      </div>
      <button className="primary full" onClick={runTool} disabled={!canRun}>
        ใช้ {tool.cost} เครดิตเพื่อรัน <Sparkles size={18} />
      </button>
      {!canRun && <p className="warning">เครดิตไม่พอสำหรับงานนี้</p>}
      {result && (
        <div className="result-box">
          <h3>คำแนะนำ</h3>
          <p>{result.recommendation}</p>
          <h4>เหตุผล</h4>
          <p>{result.reasoning}</p>
          <div className="result-columns">
            <div>
              <h4>สมมติฐาน</h4>
              {result.assumptions.map((item) => <span key={item}>{item}</span>)}
            </div>
            <div>
              <h4>ขั้นตอนตรวจสอบตลาด</h4>
              {result.validation.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
          <button className="secondary" onClick={save}><Save size={17} /> บันทึกเข้าสมองธุรกิจ</button>
        </div>
      )}
    </div>
  );
}

function BusinessBrain({ profile, setProfile, assets, setAssets }) {
  const [draft, setDraft] = useState(profile);
  const [memory, setMemory] = useState("");

  return (
    <section className="page-grid brain-grid">
      <div className="panel">
        <SectionTitle icon={PenLine} title="โปรไฟล์ที่แก้ไขได้" />
        <div className="field-grid single">
          {Object.entries(draft).map(([key, value]) => (
            <label key={key}>
              {profileLabels[key] ?? key}
              <input value={value} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />
            </label>
          ))}
        </div>
        <button className="primary full" onClick={() => setProfile(draft)}>บันทึกโปรไฟล์</button>
      </div>
      <div className="panel assets-panel">
        <SectionTitle icon={Brain} title="สิ่งที่บันทึกไว้" />
        <div className="asset-input">
          <input value={memory} onChange={(event) => setMemory(event.target.value)} placeholder="เพิ่มความจำ การตัดสินใจ หรือบทเรียนที่ได้" />
          <button
            className="secondary"
            onClick={() => {
              if (!memory.trim()) return;
              setAssets([{ type: "memory", title: "ความจำที่เพิ่มเอง", body: memory }, ...assets]);
              setMemory("");
            }}
          >
            เพิ่ม
          </button>
        </div>
        <div className="asset-list">
          {assets.map((asset, index) => (
            <article key={`${asset.title}-${index}`}>
              <span>{assetTypeLabels[asset.type] ?? asset.type}</span>
              <h3>{asset.title}</h3>
              <p>{asset.body}</p>
              <button onClick={() => setAssets(assets.filter((_, itemIndex) => itemIndex !== index))}>ลบ</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coach({ mission, profile }) {
  const starterMessages = useMemo(() => [
    { role: "coach", text: "งานถัดไปของคุณไม่ใช่การทำคอนเทนต์เพิ่ม แต่คือการสร้างหลักฐานจากตลาด" },
    { role: "coach", text: `เพราะกลุ่มเป้าหมายของคุณคือ ${profile.audience} ให้ถามพฤติกรรมการซื้อจริง ไม่ใช่ถามแค่ว่าสนใจไหม` },
    { role: "coach", text: `ภารกิจตอนนี้คือ ${mission.title} ให้จบสคริปต์สัมภาษณ์ก่อนเริ่มทำบทเรียนสินค้า` },
  ], [mission.title, profile.audience]);
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [error, setError] = useState("");

  const askCoach = async () => {
    const question = input.trim();
    if (!question || isAsking) return;

    setInput("");
    setError("");
    setMessages((items) => [...items, { role: "user", text: question }]);
    setIsAsking(true);

    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, profile, mission }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "เรียกโค้ชไม่สำเร็จ");
      }

      setMessages((items) => [...items, { role: "coach", text: data.answer }]);
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : "เรียกโค้ชไม่สำเร็จ");
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <section className="coach-page">
      <div className="panel coach-panel">
        <SectionTitle icon={MessageSquareText} title="โค้ชเอไอของ JR" />
        {messages.map((message, index) => (
          <div className={message.role === "user" ? "coach-message user" : index === 0 ? "coach-message strong" : "coach-message"} key={`${message.role}-${index}-${message.text}`}>
            {message.text}
          </div>
        ))}
        {isAsking && <div className="coach-message">โค้ชกำลังวิเคราะห์...</div>}
        {error && <p className="warning">{error}</p>}
        <div className="coach-compose">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") askCoach();
            }}
            placeholder="ถามเรื่องกลยุทธ์ ข้อเสนอ ตรวจสอบตลาด หรือเปิดขาย"
          />
          <button className="primary" onClick={askCoach} disabled={isAsking}>
            {isAsking ? "กำลังตอบ" : "ถาม"}
          </button>
        </div>
      </div>
      <div className="panel">
        <SectionTitle icon={ShieldAlert} title="โจทย์ท้าทายจากโค้ช" />
        <h3>อย่าเพิ่งสร้างคอร์สเต็มตอนนี้</h3>
        <p>คุณยังขาดหลักฐานจากตลาด ขั้นตอนที่ควรทำคือสัมภาษณ์ 5 คนและลองขายล่วงหน้า 3 ครั้ง</p>
      </div>
    </section>
  );
}

function Knowledge({ mission }) {
  return (
    <section className="page-grid">
      <div className="panel wide">
        <SectionTitle icon={Search} title="คลังความรู้ตามบริบท" />
        <h2>แนะนำสำหรับระยะ {mission.stage}</h2>
        <div className="knowledge-list">
          {lessons.map((lesson) => (
            <article key={lesson.title}>
              <span>{lesson.type}</span>
              <h3>{lesson.title}</h3>
              <p>{lesson.time} · เชื่อมกับภารกิจ {lesson.mission}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="page-grid">
      <div className="panel wide">
        <SectionTitle icon={Users} title="ฟีดความคืบหน้า" />
        <div className="community-list">
          {community.map((item) => (
            <article key={item.name}>
              <div className="avatar">{item.name[0]}</div>
              <div>
                <h3>{item.name}</h3>
                <p>{item.action}</p>
              </div>
              <span>{item.badge}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Analytics({ readiness }) {
  return (
    <section className="page-grid">
      <MetricCard icon={CircleDollarSign} label="รายได้" value="0 บาท" detail="ยังอยู่ก่อนเปิดขาย" />
      <MetricCard icon={Target} label="คะแนนตรวจสอบตลาด" value="44/100" detail="ต้องสัมภาษณ์เพิ่มอีก 3 คน" />
      <MetricCard icon={Rocket} label="ความพร้อมเปิดขาย" value="36/100" detail="หลักฐานของข้อเสนอยังไม่พอ" />
      <MetricCard icon={Gauge} label="ความพร้อมธุรกิจ" value={`${readiness}/100`} detail="แนวโน้มดีขึ้น" />
      <div className="panel wide">
        <SectionTitle icon={BarChart3} title="วิเคราะห์คอขวด" />
        <div className="diagnosis">
          <strong>คอขวดหลัก: การตรวจสอบข้อเสนอ</strong>
          <p>คุณโพสต์พอที่จะเห็นความสนใจแล้ว แต่ยังมีหลักฐานจากผู้ซื้อไม่พอ ให้เพิ่มหลักฐานก่อนเร่งทำคอนเทนต์เพิ่ม</p>
          <button className="primary">สร้างรีวิวรายสัปดาห์</button>
        </div>
      </div>
    </section>
  );
}

function Billing({ credits, setCredits }) {
  return (
    <section className="page-grid">
      {[
        ["ฟรี", "0 บาท", "หาเส้นทางแรก พร้อม 30 เครดิตต่อเดือน"],
        ["เริ่มต้น", "299 บาท", "ภารกิจหลัก และ 100 เครดิตต่อเดือน"],
        ["ครีเอเตอร์", "790 บาท", "ภารกิจครบชุด และ 400 เครดิตต่อเดือน"],
        ["ธุรกิจ", "1,990 บาท", "การวิเคราะห์ขั้นสูง และ 1,000 เครดิตต่อเดือน"],
      ].map(([plan, price, detail]) => (
        <div className="panel plan" key={plan}>
          <h3>{plan}</h3>
          <strong>{price}</strong>
          <p>{detail}</p>
          <button className="secondary">เลือกแผนนี้</button>
        </div>
      ))}
      <div className="panel wide">
        <SectionTitle icon={WalletCards} title="เครดิตลงมือทำ" />
        <h2>เหลือ {credits} เครดิต</h2>
        <div className="topups">
          {[100, 500, 1500].map((amount) => (
            <button key={amount} onClick={() => setCredits((value) => value + amount)}>
              เติม {amount} เครดิต
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricCard({ icon: Icon, label, value, detail }) {
  return (
    <article className="metric">
      <div><Icon size={20} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

function SectionTitle({ icon: Icon, title }) {
  return (
    <div className="section-title">
      <Icon size={18} />
      <span>{title}</span>
    </div>
  );
}

function Radial({ value }) {
  return (
    <div className="radial" style={{ "--value": `${value}%` }}>
      <strong>{value}%</strong>
      <span>คืบหน้า</span>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

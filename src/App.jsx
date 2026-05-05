import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock, FileText, ShieldCheck, Users, WalletCards, Tractor, Trees, AlertTriangle, Download, Send, QrCode, Link as LinkIcon, LogOut, LockKeyhole } from "lucide-react";

const LIVE_LINK = "https://ikhasi-agrifarming-app.vercel.app";
const STORAGE_KEY = "ikhasi_reporting_reports_v1";

const users = [
  { username: "md", password: "1234", role: "Managing Director", department: "All Departments" },
  { username: "hr", password: "1234", role: "HR Officer", department: "HR" },
  { username: "finance", password: "1234", role: "Finance Officer", department: "Finance" },
  { username: "cane", password: "1234", role: "Sugar Cane Manager", department: "Sugar Cane" },
  { username: "forestry", password: "1234", role: "Forestry Manager", department: "Timber / Forestry" },
  { username: "security", password: "1234", role: "Security Manager", department: "Security" }
];

const departments = [
  { key: "HR", name: "HR", icon: Users, deadline: "28th monthly" },
  { key: "Finance", name: "Finance", icon: WalletCards, deadline: "2nd monthly" },
  { key: "Sugar Cane", name: "Sugar Cane", icon: Tractor, deadline: "28th monthly" },
  { key: "Timber / Forestry", name: "Timber / Forestry", icon: Trees, deadline: "28th monthly" },
  { key: "Security", name: "Security", icon: ShieldCheck, deadline: "28th monthly" },
];

const departmentForms = {
  "HR": ["Workforce overview / headcount", "Attendance and leave summary", "Late coming / absenteeism matters", "Employee wellness matters", "Disciplinary issues and warnings issued", "HR compliance matters", "Key HR challenges", "HR recommendations / action required"],
  "Finance": ["Monthly budget status", "Income received", "Expenses paid", "Outstanding creditors", "Debtors / outstanding income", "Payroll review notes", "Management Financial Statements status", "Submission to accountants", "Finance challenges", "Finance recommendations / action required"],
  "Sugar Cane": ["Land preparation activities", "Planting activities", "Weeding activities", "Harvesting activities", "Ratoon management", "Chemical spraying", "Tons harvested", "Tons delivered to the mill", "Projected income", "Actual income received", "Operational expenditure", "Profit / loss comments", "Cane operations challenges", "Cane operations recommendations"],
  "Timber / Forestry": ["Silviculture activities completed", "Compartment / area worked", "Planting / replanting progress", "Weeding / brushing progress", "Firebreak preparation", "Equipment and tools status", "Labour / workforce issues", "Operational challenges", "Forestry recommendations / action required"],
  "Security": ["Farm security summary", "Security company performance", "Incidents reported", "Trespassing matters", "Cattle impounded / grazing incidents", "Fire risks observed", "Equipment and asset protection status", "Security challenges", "Security recommendations / action required"]
};

const starterReports = [
  { id: 1, department: "HR", period: "April 2026", status: "Submitted", owner: "HR Officer", date: "28 Apr 2026", summary: "Sample HR report submitted." },
  { id: 2, department: "Finance", period: "April 2026", status: "Pending", owner: "Finance Officer", date: "Due 02 May 2026", summary: "Sample finance report pending." },
  { id: 3, department: "Sugar Cane", period: "April 2026", status: "Submitted", owner: "Sugar Cane Manager", date: "27 Apr 2026", summary: "Sample cane operations report submitted." },
  { id: 4, department: "Timber / Forestry", period: "April 2026", status: "Missing", owner: "Forestry Manager", date: "Overdue", summary: "Sample forestry report missing." },
  { id: 5, department: "Security", period: "April 2026", status: "Submitted", owner: "Security Manager", date: "28 Apr 2026", summary: "Sample security report submitted." },
];

function StatusBadge({ status }) { return <span className={`badge ${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span>; }
function MetricCard({ title, value, subtitle, icon: Icon }) {
  return <div className="card metric"><div><p className="muted small">{title}</p><h3>{value}</h3><p className="muted tiny">{subtitle}</p></div><div className="iconBox"><Icon size={22} /></div></div>;
}

function Login({ onLogin }) {
  const [username, setUsername] = useState("md");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");
  function login(e) {
    e.preventDefault();
    const found = users.find(u => u.username === username.trim().toLowerCase() && u.password === password);
    if (!found) { setError("Incorrect username or password."); return; }
    onLogin(found);
  }
  return <div className="loginPage"><form className="loginCard" onSubmit={login}>
    <div className="loginIcon"><LockKeyhole size={34}/></div><p className="muted">Ikhasi Agrifarming (Pty) Ltd</p><h1>Ikhasi Reporting Tool</h1><p className="muted">Secure staff access for monthly reporting.</p>
    <label>Username<input value={username} onChange={e => setUsername(e.target.value)} /></label>
    <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} /></label>
    {error && <p className="error">{error}</p>}<button type="submit">Login</button>
    <div className="demoBox"><strong>Demo login details</strong><p>MD: md / 1234</p><p>HR: hr / 1234</p><p>Finance: finance / 1234</p><p>Cane: cane / 1234</p><p>Forestry: forestry / 1234</p><p>Security: security / 1234</p></div>
  </form></div>;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => { const saved = localStorage.getItem("ikhasi_current_user"); return saved ? JSON.parse(saved) : null; });
  const [tab, setTab] = useState("dashboard");
  const [department, setDepartment] = useState("HR");
  const [reports, setReports] = useState([]);
  const [period, setPeriod] = useState("May 2026");
  const [payrollTotal, setPayrollTotal] = useState("");
  const [bankBatchTotal, setBankBatchTotal] = useState("");
  const [fieldValues, setFieldValues] = useState({});

  useEffect(() => { const savedReports = localStorage.getItem(STORAGE_KEY); setReports(savedReports ? JSON.parse(savedReports) : starterReports); }, []);
  useEffect(() => { if (currentUser) localStorage.setItem("ikhasi_current_user", JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { if (currentUser && currentUser.department !== "All Departments") setDepartment(currentUser.department); }, [currentUser]);

  function saveReports(nextReports) { setReports(nextReports); localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReports)); }
  function logout() { localStorage.removeItem("ikhasi_current_user"); setCurrentUser(null); }

  const visibleReports = useMemo(() => !currentUser || currentUser.department === "All Departments" ? reports : reports.filter(r => r.department === currentUser.department), [reports, currentUser]);
  const stats = useMemo(() => ({ submitted: visibleReports.filter(r => r.status === "Submitted").length, missing: visibleReports.filter(r => r.status === "Missing").length, pending: visibleReports.filter(r => r.status === "Pending").length, total: visibleReports.length }), [visibleReports]);
  const payrollDifference = (parseFloat(bankBatchTotal || "0") - parseFloat(payrollTotal || "0"));

  function submitReport() {
    const fullSummary = Object.entries(fieldValues).filter(([, value]) => value && value.trim()).map(([key, value]) => `${key}: ${value}`).join(" | ");
    const newReport = { id: Date.now(), department, period, status: "Submitted", owner: currentUser.role, date: new Date().toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" }), summary: fullSummary || "Report submitted." };
    saveReports([newReport, ...reports]); setFieldValues({});
    alert("Report saved successfully on this device. Phase 2 database will make it available to all users and devices.");
  }
  function updateField(field, value) { setFieldValues({ ...fieldValues, [field]: value }); }
  if (!currentUser) return <Login onLogin={setCurrentUser} />;

  const allowedDepartments = currentUser.department === "All Departments" ? departments : departments.filter(d => d.name === currentUser.department);

  return <div className="page">
    <header className="hero"><div><p className="muted">Ikhasi Agrifarming (Pty) Ltd</p><h1>Ikhasi Reporting Tool</h1><p className="muted">Phase 1.1 upgraded app with access link fixed, login screen and saved reports on device.</p><p className="userLine">Logged in as: <strong>{currentUser.role}</strong></p></div><div className="topControls"><button onClick={() => window.open(LIVE_LINK, "_blank")}><LinkIcon size={16}/> Open Live Link</button><button><Download size={16}/> Export Board Pack</button><button className="secondaryBtn" onClick={logout}><LogOut size={16}/> Logout</button></div></header>
    <section className="metricsGrid"><MetricCard title="Reports Submitted" value={`${stats.submitted}/${stats.total}`} subtitle="Current monthly cycle" icon={CheckCircle2} /><MetricCard title="Pending Review" value={stats.pending} subtitle="Awaiting Finance/MD action" icon={Clock} /><MetricCard title="Missing Reports" value={stats.missing} subtitle="Follow-up required" icon={AlertTriangle} /><MetricCard title="Report Period" value="May 2026" subtitle="Next close: 28th" icon={FileText} /></section>
    <nav className="tabs">{[["dashboard","MD Dashboard"],["submit","Submit Report"],["payroll","Payroll Check"],["access","Access Link"],["departments","Departments"]].map(([key,label]) => <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>{label}</button>)}</nav>
    {tab === "dashboard" && <section className="card"><div className="sectionHeader"><h2>Monthly Submission Register</h2><button>Send Reminders</button></div><div className="tableWrap"><table><thead><tr><th>Department</th><th>Period</th><th>Responsible Person</th><th>Date / Due</th><th>Status</th><th>Summary</th></tr></thead><tbody>{visibleReports.map(r => <tr key={r.id}><td>{r.department}</td><td>{r.period}</td><td>{r.owner}</td><td>{r.date}</td><td><StatusBadge status={r.status} /></td><td>{r.summary}</td></tr>)}</tbody></table></div></section>}
    {tab === "submit" && <section className="card"><h2>Department Monthly Report</h2><p className="muted">Managers submit reports by the 28th. Finance consolidates by the 2nd.</p><div className="formGrid three"><label>Department<select value={department} disabled={currentUser.department !== "All Departments"} onChange={e => setDepartment(e.target.value)}>{allowedDepartments.map(d => <option key={d.key}>{d.name}</option>)}</select></label><label>Report Period<input value={period} onChange={e => setPeriod(e.target.value)} /></label><label>Prepared By<input value={currentUser.role} readOnly /></label></div><div className="notice"><h3>{department} Report Form</h3><p className="muted">Complete all relevant fields. Empty sections can be marked as “Not applicable”.</p></div><div className="formGrid two">{(departmentForms[department] || []).map(field => <label key={field}>{field}<textarea value={fieldValues[field] || ""} onChange={e => updateField(field, e.target.value)} placeholder={`Enter ${field.toLowerCase()}`}></textarea></label>)}</div><div className="formGrid three"><input placeholder="Prepared by name" /><input placeholder="Position" /><input placeholder="Submission date" /></div><button onClick={submitReport}><Send size={16}/> Submit & Save Report</button></section>}
    {tab === "payroll" && <section className="card"><h2>Payroll Control Check</h2><p className="muted">Compare REM/payroll report against the bank batch before salaries are processed.</p><div className="formGrid three"><input placeholder="REM payroll total, e.g. 675087.21" value={payrollTotal} onChange={e => setPayrollTotal(e.target.value)} /><input placeholder="Bank batch total, e.g. 751291.56" value={bankBatchTotal} onChange={e => setBankBatchTotal(e.target.value)} /><div className="resultBox"><p className="muted tiny">Difference</p><h3>R {payrollDifference.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3></div></div>{Math.abs(payrollDifference) > 0 && <div className="warning"><AlertTriangle size={20}/><span>Variance detected. Check attendance register, headcount list and bank batch before MD approval.</span></div>}</section>}
    {tab === "access" && <section className="card"><div className="accessHeader"><QrCode size={32}/><div><h2>Staff Access Link and QR Code</h2><p className="muted">Use this official live link for staff and managers.</p></div></div><div className="notice"><p><LinkIcon size={16}/> Official live link</p><h3>{LIVE_LINK}</h3><p className="muted tiny">Generate a QR code using this exact link.</p></div><button onClick={() => navigator.clipboard.writeText(LIVE_LINK)}>Copy Live Link</button></section>}
    {tab === "departments" && <section className="deptGrid">{departments.map(d => { const Icon = d.icon; return <div className="card dept" key={d.key}><Icon size={26}/><h3>{d.name}</h3><p className="muted">Deadline: {d.deadline}</p></div> })}</section>}
  </div>;
}
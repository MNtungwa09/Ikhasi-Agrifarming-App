import React, { useMemo, useState } from "react";
import {
  CheckCircle2, Clock, FileText, ShieldCheck, Users, WalletCards, Tractor,
  Trees, AlertTriangle, Download, Send, QrCode, Link as LinkIcon
} from "lucide-react";

const departments = [
  { key: "HR", name: "HR", icon: Users, deadline: "28th monthly" },
  { key: "Finance", name: "Finance", icon: WalletCards, deadline: "2nd monthly" },
  { key: "Sugar Cane", name: "Sugar Cane", icon: Tractor, deadline: "28th monthly" },
  { key: "Timber / Forestry", name: "Timber / Forestry", icon: Trees, deadline: "28th monthly" },
  { key: "Security", name: "Security", icon: ShieldCheck, deadline: "28th monthly" },
];

const departmentForms = {
  "HR": [
    "Workforce overview / headcount",
    "Attendance and leave summary",
    "Late coming / absenteeism matters",
    "Employee wellness matters",
    "Disciplinary issues and warnings issued",
    "HR compliance matters",
    "Key HR challenges",
    "HR recommendations / action required"
  ],
  "Finance": [
    "Monthly budget status",
    "Income received",
    "Expenses paid",
    "Outstanding creditors",
    "Debtors / outstanding income",
    "Payroll review notes",
    "Management Financial Statements status",
    "Submission to accountants",
    "Finance challenges",
    "Finance recommendations / action required"
  ],
  "Sugar Cane": [
    "Land preparation activities",
    "Planting activities",
    "Weeding activities",
    "Harvesting activities",
    "Ratoon management",
    "Chemical spraying",
    "Tons harvested",
    "Tons delivered to the mill",
    "Projected income",
    "Actual income received",
    "Operational expenditure",
    "Profit / loss comments",
    "Cane operations challenges",
    "Cane operations recommendations"
  ],
  "Timber / Forestry": [
    "Silviculture activities completed",
    "Compartment / area worked",
    "Planting / replanting progress",
    "Weeding / brushing progress",
    "Firebreak preparation",
    "Equipment and tools status",
    "Labour / workforce issues",
    "Operational challenges",
    "Forestry recommendations / action required"
  ],
  "Security": [
    "Farm security summary",
    "Security company performance",
    "Incidents reported",
    "Trespassing matters",
    "Cattle impounded / grazing incidents",
    "Fire risks observed",
    "Equipment and asset protection status",
    "Security challenges",
    "Security recommendations / action required"
  ]
};

const initialReports = [
  { id: 1, department: "HR", period: "April 2026", status: "Submitted", owner: "HR Officer", date: "28 Apr 2026" },
  { id: 2, department: "Finance", period: "April 2026", status: "Pending", owner: "Finance Officer", date: "Due 02 May 2026" },
  { id: 3, department: "Sugar Cane", period: "April 2026", status: "Submitted", owner: "Sugar Cane Manager", date: "27 Apr 2026" },
  { id: 4, department: "Timber / Forestry", period: "April 2026", status: "Missing", owner: "Forestry Manager", date: "Overdue" },
  { id: 5, department: "Security", period: "April 2026", status: "Submitted", owner: "Security Manager", date: "28 Apr 2026" },
];

function StatusBadge({ status }) {
  return <span className={`badge ${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span>;
}

function MetricCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="card metric">
      <div>
        <p className="muted small">{title}</p>
        <h3>{value}</h3>
        <p className="muted tiny">{subtitle}</p>
      </div>
      <div className="iconBox"><Icon size={22} /></div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [role, setRole] = useState("Managing Director");
  const [department, setDepartment] = useState("HR");
  const [reports, setReports] = useState(initialReports);
  const [period, setPeriod] = useState("May 2026");
  const [payrollTotal, setPayrollTotal] = useState("");
  const [bankBatchTotal, setBankBatchTotal] = useState("");

  const stats = useMemo(() => ({
    submitted: reports.filter(r => r.status === "Submitted").length,
    missing: reports.filter(r => r.status === "Missing").length,
    pending: reports.filter(r => r.status === "Pending").length,
    total: reports.length
  }), [reports]);

  const payrollDifference = (parseFloat(bankBatchTotal || "0") - parseFloat(payrollTotal || "0"));

  function submitReport() {
    const newReport = {
      id: reports.length + 1,
      department,
      period,
      status: "Submitted",
      owner: role,
      date: new Date().toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" })
    };
    setReports([newReport, ...reports]);
    alert("Report submitted successfully. Phase 1 stores it on this screen only. Phase 2 will save it to a secure database.");
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="muted">Ikhasi Agrifarming (Pty) Ltd</p>
          <h1>Ikhasi Reporting Tool</h1>
          <p className="muted">Phase 1 fast-launch app for monthly reports, payroll controls and MD dashboard.</p>
        </div>
        <div className="topControls">
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option>Managing Director</option>
            <option>HR Officer</option>
            <option>Finance Officer</option>
            <option>Sugar Cane Manager</option>
            <option>Forestry Manager</option>
            <option>Security Manager</option>
          </select>
          <button><Download size={16}/> Export Board Pack</button>
        </div>
      </header>

      <section className="metricsGrid">
        <MetricCard title="Reports Submitted" value={`${stats.submitted}/${stats.total}`} subtitle="Current monthly cycle" icon={CheckCircle2} />
        <MetricCard title="Pending Review" value={stats.pending} subtitle="Awaiting Finance/MD action" icon={Clock} />
        <MetricCard title="Missing Reports" value={stats.missing} subtitle="Follow-up required" icon={AlertTriangle} />
        <MetricCard title="Report Period" value="May 2026" subtitle="Next close: 28th" icon={FileText} />
      </section>

      <nav className="tabs">
        {[
          ["dashboard", "MD Dashboard"],
          ["submit", "Submit Report"],
          ["payroll", "Payroll Check"],
          ["access", "Access Link"],
          ["departments", "Departments"]
        ].map(([key, label]) => <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>{label}</button>)}
      </nav>

      {tab === "dashboard" && (
        <section className="card">
          <div className="sectionHeader">
            <h2>Monthly Submission Register</h2>
            <button>Send Reminders</button>
          </div>
          <div className="tableWrap">
            <table>
              <thead><tr><th>Department</th><th>Period</th><th>Responsible Person</th><th>Date / Due</th><th>Status</th></tr></thead>
              <tbody>
                {reports.map(r => (
                  <tr key={r.id}><td>{r.department}</td><td>{r.period}</td><td>{r.owner}</td><td>{r.date}</td><td><StatusBadge status={r.status} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "submit" && (
        <section className="card">
          <h2>Department Monthly Report</h2>
          <p className="muted">Managers submit reports by the 28th. Finance consolidates by the 2nd.</p>

          <div className="formGrid three">
            <label>Department
              <select value={department} onChange={e => setDepartment(e.target.value)}>
                {departments.map(d => <option key={d.key}>{d.name}</option>)}
              </select>
            </label>
            <label>Report Period
              <input value={period} onChange={e => setPeriod(e.target.value)} />
            </label>
            <label>Prepared By
              <input value={role} readOnly />
            </label>
          </div>

          <div className="notice">
            <h3>{department} Report Form</h3>
            <p className="muted">Complete all relevant fields. Empty sections can be marked as “Not applicable”.</p>
          </div>

          <div className="formGrid two">
            {(departmentForms[department] || []).map(field => (
              <label key={field}>{field}
                <textarea placeholder={`Enter ${field.toLowerCase()}`}></textarea>
              </label>
            ))}
          </div>

          <div className="formGrid three">
            <input placeholder="Prepared by name" />
            <input placeholder="Position" />
            <input placeholder="Submission date" />
          </div>
          <button onClick={submitReport}><Send size={16}/> Submit Report</button>
        </section>
      )}

      {tab === "payroll" && (
        <section className="card">
          <h2>Payroll Control Check</h2>
          <p className="muted">Compare REM/payroll report against the bank batch before salaries are processed.</p>
          <div className="formGrid three">
            <input placeholder="REM payroll total, e.g. 675087.21" value={payrollTotal} onChange={e => setPayrollTotal(e.target.value)} />
            <input placeholder="Bank batch total, e.g. 751291.56" value={bankBatchTotal} onChange={e => setBankBatchTotal(e.target.value)} />
            <div className="resultBox">
              <p className="muted tiny">Difference</p>
              <h3>R {payrollDifference.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
            </div>
          </div>
          {Math.abs(payrollDifference) > 0 && <div className="warning"><AlertTriangle size={20}/><span>Variance detected. Check attendance register, headcount list and bank batch before MD approval.</span></div>}
        </section>
      )}

      {tab === "access" && (
        <section className="card">
          <div className="accessHeader">
            <QrCode size={32}/>
            <div>
              <h2>Staff Access Link and QR Code</h2>
              <p className="muted">After Vercel deployment, the live link will be placed here and converted into a QR code.</p>
            </div>
          </div>
          <div className="notice">
            <p><LinkIcon size={16}/> Proposed live link</p>
            <h3>https://ikhasi-reporting.vercel.app</h3>
            <p className="muted tiny">This becomes active only after deployment.</p>
          </div>
        </section>
      )}

      {tab === "departments" && (
        <section className="deptGrid">
          {departments.map(d => {
            const Icon = d.icon;
            return <div className="card dept" key={d.key}><Icon size={26}/><h3>{d.name}</h3><p className="muted">Deadline: {d.deadline}</p></div>
          })}
        </section>
      )}
    </div>
  );
}


import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  UserCircle, 
  BookOpen, 
  Search,
  CheckCircle2,
  Clock,
  PlusCircle,
  FileText,
  SendHorizontal
} from 'lucide-react';
import { CaseStatus, CustomerType, Case, Student, Staff, KnowledgeItem } from './types';
import { callGemini } from './api';

// --- MOCK DATA ---
const MOCK_CASES: Case[] = [
  { 
    id: '1', 
    title: 'Eksamensklage: Jura B', 
    studentName: 'Mette Hansen', 
    status: CaseStatus.SCREENING, 
    deadline: '2024-06-20',
    checklist: { aktindsigt: true, journaler: false, studieordning: true }
  },
  { 
    id: '2', 
    title: 'Klage over vejledning', 
    studentName: 'Lars Jensen', 
    status: CaseStatus.STRATEGY, 
    deadline: '2024-06-15',
    checklist: { aktindsigt: true, journaler: true, studieordning: true }
  },
  { 
    id: '3', 
    title: 'Anden Opinion: Metodeopgave', 
    studentName: 'Sofie Nielsen', 
    status: CaseStatus.DRAFTING, 
    deadline: '2024-06-18',
    checklist: { aktindsigt: false, journaler: false, studieordning: true }
  }
];

const MOCK_STUDENTS: Student[] = [
  { id: '1', name: 'Mette Hansen', email: 'mette@stud.dk', type: CustomerType.SUBSCRIBER, semester: 4, history: ['Eksamenshjælp v23'] },
  { id: '2', name: 'Lars Jensen', email: 'lars@stud.dk', type: CustomerType.SINGLE, semester: 6, history: [] },
  { id: '3', name: 'Sofie Nielsen', email: 'sofie@stud.dk', type: CustomerType.SUBSCRIBER, semester: 2, history: ['Introkursus'] }
];

const MOCK_STAFF: Staff[] = [
  { id: '1', name: 'Anders Andersen', position: 'Socialrådgiver', email: 'aa@cohero.dk', initials: 'AA' },
  { id: '2', name: 'Berit Bak', position: 'Socialrådgiver', email: 'bb@cohero.dk', initials: 'BB' },
  { id: '3', name: 'Claus Carlsen', position: 'Forvaltningskonsulent', email: 'cc@cohero.dk', initials: 'CC' },
  { id: '4', name: 'Dorte Due', position: 'Uddannelseskonsulent', email: 'dd@cohero.dk', initials: 'DD' }
];

const MOCK_KNOWLEDGE: KnowledgeItem[] = [
  { id: '1', title: 'Klage-skabelon: Formelle fejl', category: 'Skabeloner', content: 'Her indsættes klagegrundlaget for formelle fejl i eksamensafviklingen...' },
  { id: '2', title: 'Feedback-model: Sandwich', category: 'Feedback', content: 'Positive - Forbedringspunkter - Positive...' },
  { id: '3', title: 'Standardfrase: Aktindsigt', category: 'Juridisk', content: 'Hermed anmodes om fuld aktindsigt i overensstemmelse med forvaltningsloven...' }
];

// --- COMPONENTS ---

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'cases', label: 'Sagsbehandling', icon: Briefcase },
    { id: 'crm', label: 'CRM / Kunder', icon: Users },
    { id: 'staff', label: 'Personale', icon: UserCircle },
    { id: 'knowledge', label: 'Vidensbank', icon: BookOpen },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-blue-400">Cohero</h1>
        <p className="text-xs text-slate-400">Digitalt Cockpit</p>
      </div>
      <nav className="flex-1 mt-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-6 py-4 transition-colors ${
              activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} className="mr-4" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-6 border-t border-slate-800 text-xs text-slate-500">
        GDPR Compliant Environment v1.0
      </div>
    </aside>
  );
};

const Dashboard = () => (
  <div className="space-y-6">
    <header className="flex justify-between items-center mb-8">
      <h2 className="text-3xl font-bold">Godmorgen, Team Cohero</h2>
    </header>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center text-red-600 mb-2 font-semibold">
          <Clock size={18} className="mr-2" />
          Akutte Deadlines
        </div>
        <p className="text-4xl font-bold text-gray-800">3</p>
        <p className="text-sm text-gray-500 mt-2">Sager kræver handling inden for 48 timer</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center text-blue-600 mb-2 font-semibold">
          <PlusCircle size={18} className="mr-2" />
          Nye Leads
        </div>
        <p className="text-4xl font-bold text-gray-800">5</p>
        <p className="text-sm text-gray-500 mt-2">Interesserede studerende i indbakken</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center text-green-600 mb-2 font-semibold">
          <CheckCircle2 size={18} className="mr-2" />
          Dagens Opgaver
        </div>
        <p className="text-4xl font-bold text-gray-800">8</p>
        <p className="text-sm text-gray-500 mt-2">Opgaver planlagt til i dag</p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold mb-4">Aktive Sager</h3>
        <ul className="space-y-4">
          {MOCK_CASES.map(c => (
            <li key={c.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg border border-gray-100">
              <div>
                <p className="font-medium">{c.title}</p>
                <p className="text-xs text-gray-500">{c.studentName} • Status: {c.status}</p>
              </div>
              <span className="text-sm font-semibold text-blue-600">{c.deadline}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold mb-4">Logbog</h3>
        <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">AA</div>
              <div>
                <p className="text-sm font-medium">Anders afsluttede "Strategimøde" for Mette Hansen</p>
                <p className="text-xs text-gray-400">For 10 minutter siden</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xs font-bold">BB</div>
              <div>
                <p className="text-sm font-medium">Berit uploadede "Eksamensbesvarelse.pdf" til sag #3</p>
                <p className="text-xs text-gray-400">For 1 time siden</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  </div>
);

const CaseManagement = () => {
  const columns = [CaseStatus.SCREENING, CaseStatus.STRATEGY, CaseStatus.DRAFTING, CaseStatus.COMPLETED];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Sagsbehandling</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
          <PlusCircle size={18} className="mr-2" /> Ny Sag
        </button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map(status => (
          <div key={status} className="flex-1 min-w-[300px] bg-gray-100 p-4 rounded-xl">
            <h3 className="font-bold text-gray-600 mb-4 uppercase text-xs tracking-wider">{status}</h3>
            <div className="space-y-3">
              {MOCK_CASES.filter(c => c.status === status).map(c => (
                <div key={c.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:border-blue-400 cursor-pointer transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-bold">SECOND OPINION</span>
                    <Clock size={14} className="text-gray-400" />
                  </div>
                  <h4 className="font-bold text-sm mb-1">{c.title}</h4>
                  <p className="text-xs text-gray-500 mb-3">{c.studentName}</p>
                  
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center text-[11px]">
                      <div className={`w-3 h-3 rounded-full mr-2 ${c.checklist.aktindsigt ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      Aktindsigt modtaget
                    </div>
                    <div className="flex items-center text-[11px]">
                      <div className={`w-3 h-3 rounded-full mr-2 ${c.checklist.journaler ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      Journaler gennemgået
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center text-[10px] text-white">AA</div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 italic">Deadline: {c.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CRM = () => (
  <div>
    <h2 className="text-3xl font-bold mb-8">CRM / Kunde-kartotek</h2>
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
        <div className="relative w-1/3">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Søg i studerende..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>
        <div className="flex gap-2">
          <select className="border rounded-lg px-3 py-2 text-sm">
            <option>Alle typer</option>
            <option>Abonnenter</option>
            <option>Enkeltkøb</option>
          </select>
        </div>
      </div>
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
          <tr>
            <th className="px-6 py-4">Navn</th>
            <th className="px-6 py-4">Email</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Semester</th>
            <th className="px-6 py-4">Historik</th>
            <th className="px-6 py-4 text-right">Handlinger</th>
          </tr>
        </thead>
        <tbody className="divide-y text-sm">
          {MOCK_STUDENTS.map(s => (
            <tr key={s.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">{s.name}</td>
              <td className="px-6 py-4 text-gray-500">{s.email}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                  s.type === CustomerType.SUBSCRIBER ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {s.type.toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 font-semibold">{s.semester}.</td>
              <td className="px-6 py-4">
                <span className="text-xs text-gray-500">{s.history.length > 0 ? s.history.join(', ') : 'Ingen tidligere køb'}</span>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="text-blue-600 hover:underline">Rediger</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const StaffModule = () => (
  <div>
    <h2 className="text-3xl font-bold mb-8">Personale / Specialister</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {MOCK_STAFF.map(s => (
        <div key={s.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4 border-2 border-slate-50">
            <UserCircle size={48} />
          </div>
          <h3 className="font-bold text-lg">{s.name}</h3>
          <p className="text-blue-600 text-sm font-medium mb-4">{s.position}</p>
          <div className="w-full pt-4 border-t text-sm text-gray-500 space-y-2">
            <p>{s.email}</p>
            <p className="font-bold uppercase tracking-widest text-[10px]">{s.initials}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const KnowledgeBank = () => {
  const [prompt, setPrompt] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAiAsk = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const result = await callGemini(`Hjælp mig med at formulere følgende til en klage: ${prompt}`);
      setAiResult(result);
    } catch (err) {
      alert("Fejl ved kald til AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Vidensbanken</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b bg-gray-50">
              <h3 className="font-bold">Interne Skabeloner</h3>
            </div>
            <div className="divide-y">
              {MOCK_KNOWLEDGE.map(k => (
                <div key={k.id} className="p-4 hover:bg-gray-50 cursor-pointer group">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-blue-600 group-hover:underline">{k.title}</h4>
                    <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded font-bold uppercase">{k.category}</span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-1">{k.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg">
            <h3 className="flex items-center text-lg font-bold mb-4 text-blue-400">
              <SendHorizontal size={20} className="mr-2" /> 
              AI Skriveassistent
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Indtast en problemstilling, så genererer jeg et udkast baseret på Coheros standarder.
            </p>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-32 bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none mb-4"
              placeholder="F.eks. Skriv en anmodning om aktindsigt for en studerende på 4. semester..."
            ></textarea>
            <button 
              onClick={handleAiAsk}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50"
            >
              {loading ? 'Genererer...' : 'Generér Udkast'}
            </button>
          </div>

          {aiResult && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-200 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-sm text-blue-600">AI Forslag</h4>
                <button 
                  onClick={() => navigator.clipboard.writeText(aiResult)}
                  className="text-[10px] bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                >Kopier</button>
              </div>
              <div className="text-sm text-gray-700 whitespace-pre-wrap max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {aiResult}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 min-h-screen overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'cases' && <CaseManagement />}
          {activeTab === 'crm' && <CRM />}
          {activeTab === 'staff' && <StaffModule />}
          {activeTab === 'knowledge' && <KnowledgeBank />}
        </div>
      </main>

      <div className="fixed bottom-4 right-4 flex flex-col space-y-2 pointer-events-none">
        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold shadow-sm flex items-center">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
          GDPR SECURE CONNECTION
        </div>
      </div>
    </div>
  );
};

export default App;

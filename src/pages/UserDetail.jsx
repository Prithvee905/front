import { useLocation, useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUserDetail } from "../services/api";
import { 
  ArrowLeft, Mail, Phone, Globe, Building2, MapPin, 
  Briefcase, Activity, Hash, Layers, ShieldCheck, Loader2
} from "lucide-react";

/**
 * Detailed user profile page showing expanded nexus member information.
 * Uses state from navigation or fetches if direct access occurs.
 */
export default function UserDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(location.state || null);
  const [loading, setLoading] = useState(!location.state);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      const loadUser = async () => {
        try {
          const data = await fetchUserDetail(id);
          setUser(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      loadUser();
    }
  }, [id, user]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
      <p className="text-slate-500 font-medium tracking-wide">Synthesizing user profile...</p>
    </div>
  );

  if (error || !user) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] bg-red-50/20 rounded-2xl glass-card py-20 px-10">
      <h3 className="text-xl font-bold text-red-900 mb-2">User Sync Disconnected</h3>
      <p className="text-red-700/80 mb-6 text-center">{error || "User data lost in transmission."}</p>
      <Link to="/" className="btn-primary bg-slate-900 flex items-center gap-2">
        <ArrowLeft size={18} /> Back to Directory
      </Link>
    </div>
  );

  return (
    <div className="animate-fade-in max-w-5xl mx-auto pb-20">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold mb-8 transition-colors group px-2"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card rounded-3xl overflow-hidden shadow-2xl shadow-indigo-100/50">
            <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
            <div className="px-8 pb-8 -mt-12 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full border-4 border-white bg-white shadow-lg mb-4 flex items-center justify-center text-3xl font-bold text-indigo-600 overflow-hidden ring-4 ring-slate-50">
                 <div className="w-full h-full bg-indigo-50 flex items-center justify-center uppercase">
                  {user.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                 </div>
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-1">{user.name}</h2>
              <p className="text-indigo-600 font-bold text-sm tracking-wider uppercase mb-6 flex items-center gap-2 justify-center">
                 <ShieldCheck size={16} /> Verified Profile
              </p>
              
              <div className="w-full space-y-3">
                 <ContactItem icon={<Mail size={18} />} label="Email" value={user.email.toLowerCase()} />
                 <ContactItem icon={<Phone size={18} />} label="Phone" value={user.phone} />
                 <ContactItem icon={<Globe size={18} />} label="Website" value={user.website} isLink />
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border-slate-100 shadow-sm">
             <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
                <Hash size={18} className="text-slate-400" /> Member Metadata
             </h4>
             <div className="space-y-4">
                <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
                   <span className="text-slate-500 font-medium">Node ID</span>
                   <span className="font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded leading-none">{user.id.toString().padStart(4, '0')}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
                   <span className="text-slate-500 font-medium">Status</span>
                   <span className="flex items-center gap-1.5 text-green-600 font-bold">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div> Active
                   </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                   <span className="text-slate-500 font-medium">Network</span>
                   <span className="font-bold text-slate-700">JSONPlaceholder-V1</span>
                </div>
             </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="lg:col-span-2 space-y-8">
           <section className="glass-card p-8 rounded-3xl border-slate-100 shadow-sm">
              <div className="flex items-start justify-between mb-8">
                 <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600">
                       <Briefcase size={28} />
                    </div>
                    <div>
                       <h3 className="text-xl font-bold text-slate-900">Professional Context</h3>
                       <p className="text-slate-500 font-medium text-sm">Experience & Corporate Role</p>
                    </div>
                 </div>
                 <span className="text-xs font-black bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full uppercase tracking-widest leading-none">Primary Account</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Organization</label>
                    <p className="text-lg font-bold text-slate-900">{user.company.name}</p>
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Mission Quote</label>
                    <p className="text-lg font-medium text-slate-600 italic leading-snug">"{user.company.catchPhrase}"</p>
                 </div>
                 <div className="md:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Strategy Focus</label>
                    <div className="flex gap-2 flex-wrap pt-1">
                       {user.company.bs.split(' ').map((tag, i) => (
                         <span key={i} className="px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-600 font-bold border border-slate-200/50 hover:bg-white hover:shadow-sm transition-all transition-colors cursor-default">
                           {tag.toUpperCase()}
                         </span>
                       ))}
                    </div>
                 </div>
              </div>
           </section>

           <section className="glass-card p-8 rounded-3xl border-slate-100 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 transform group-hover:scale-110 transition-transform">
                 <div className="p-12 bg-white/50 backdrop-blur rounded-full border border-slate-100/50 shadow-inner flex items-center justify-center">
                   <MapPin size={64} className="text-indigo-200" />
                 </div>
              </div>

              <div className="flex items-center gap-4 mb-8">
                 <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100 text-purple-600">
                    <MapPin size={28} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold text-slate-900">Location Coordination</h3>
                    <p className="text-slate-500 font-medium text-sm">Geographical coordinates for user profile</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-md">
                 <DetailItem label="Primary Route" value={user.address.street} />
                 <DetailItem label="Suite / Level" value={user.address.suite} />
                 <DetailItem label="Metro City" value={user.address.city} />
                 <DetailItem label="Sync Code" value={user.address.zipcode} />
                 <div className="md:col-span-2 flex items-center gap-4 pt-4 border-t border-slate-50 mt-2">
                    <div className="flex flex-col">
                       <span className="text-xs font-bold text-slate-400 uppercase">Latitude</span>
                       <span className="font-mono text-slate-900 font-bold">{user.address.geo.lat}</span>
                    </div>
                    <div className="flex flex-col">
                       <span className="text-xs font-bold text-slate-400 uppercase">Longitude</span>
                       <span className="font-mono text-slate-900 font-bold">{user.address.geo.lng}</span>
                    </div>
                 </div>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}

const ContactItem = ({ icon, label, value, isLink }) => (
  <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/50 transition-all cursor-pointer group/item">
    <div className="text-slate-400 group-hover/item:text-indigo-500 transition-colors">
      {icon}
    </div>
    <div className="text-left overflow-hidden">
      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider leading-none mb-1">{label}</p>
      {isLink ? (
        <a href={`https://${value}`} target="_blank" rel="noreferrer" className="text-sm font-bold text-slate-800 hover:text-indigo-600 block truncate transition-colors">
          {value}
        </a>
      ) : (
        <p className="text-sm font-bold text-slate-800 break-all">{value}</p>
      )}
    </div>
  </div>
);

const DetailItem = ({ label, value }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">{label}</label>
    <p className="text-lg font-bold text-slate-800 leading-tight">{value}</p>
  </div>
);

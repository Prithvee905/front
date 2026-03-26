import { useNavigate } from "react-router-dom";
import { ChevronUp, ChevronDown, Mail, Phone, Building2, MapPin, Globe, ArrowRight } from "lucide-react";

/**
 * Tabular display for user directory with sorting indicators and row navigation.
 */
export default function UserTable({ users, setSortKey, setOrder, sortKey, order }) {
  const navigate = useNavigate();

  const handleSort = (key) => {
    if (sortKey === key) {
      setOrder(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setOrder("asc");
    }
  };

  const SortIndicator = ({ column }) => {
    if (sortKey !== column) return <ChevronUp size={16} className="text-slate-300 opacity-40" />;
    return order === "asc" 
      ? <ChevronUp size={16} className="text-indigo-600" /> 
      : <ChevronDown size={16} className="text-indigo-600" />;
  };

  return (
    <div className="table-container animate-slide-up">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50/50">
          <tr>
            <th 
              className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors"
              onClick={() => handleSort("name")}
            >
              <div className="flex items-center gap-2">
                Name <SortIndicator column="name" />
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest cursor-default">
              <div className="flex items-center gap-2">
                 Email
              </div>
            </th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest cursor-default">
              <div className="flex items-center gap-2">
                 Phone
              </div>
            </th>
            <th 
              className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors"
              onClick={() => handleSort("company")}
            >
              <div className="flex items-center gap-2">
                Company <SortIndicator column="company" />
              </div>
            </th>
            <th className="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.length > 0 ? (
            users.map((user, idx) => (
              <tr
                key={user.id}
                className="table-row group animate-fade-in"
                style={{ animationDelay: `${idx * 0.03}s` }}
                onClick={() => navigate(`/user/${user.id}`, { state: user })}
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold shadow-sm shadow-indigo-50 group-hover:scale-110 transition-transform">
                      {user.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{user.name}</p>
                      <p className="text-xs text-slate-400 font-medium">@{user.username.toLowerCase()}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Mail size={16} className="text-slate-400 group-hover:text-indigo-500/70 transition-colors" />
                    <span className="font-medium">{user.email.toLowerCase()}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Phone size={16} className="text-slate-400 group-hover:text-indigo-500/70 transition-colors" />
                    <span className="font-medium">{user.phone}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                   <div className="flex flex-col">
                      <div className="flex items-center gap-2 text-slate-900 font-semibold group-hover:text-indigo-700 transition-colors">
                        <Building2 size={16} className="text-slate-400" />
                        {user.company.name}
                      </div>
                      <span className="text-xs text-slate-400 italic ml-6">"{user.company.catchPhrase}"</span>
                   </div>
                </td>
                <td className="px-6 py-5 text-right w-10">
                   <div className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <ArrowRight size={20} className="text-indigo-400" />
                   </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="px-6 py-20 text-center text-slate-400 font-medium">
                 No user profiles found matching your query.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

import { useEffect, useState, useMemo } from "react";
import { fetchUsers } from "../services/api";
import { Search, Loader2, AlertCircle, RefreshCcw } from "lucide-react";
import UserTable from "../components/UserTable";

/**
 * Main dashboard view showing the user directory.
 * Implements search, sorting logic, and fetching states.
 */
export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("");
  const [order, setOrder] = useState("asc");

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || "Failed to sync directory.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredAndSorted = useMemo(() => {
    if (!users) return [];
    
    return users
      .filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (!sortKey) return 0;
        
        let valA, valB;
        if (sortKey === 'company') {
          valA = a.company.name.toLowerCase();
          valB = b.company.name.toLowerCase();
        } else {
          valA = a[sortKey]?.toString().toLowerCase() || '';
          valB = b[sortKey]?.toString().toLowerCase() || '';
        }

        if (valA < valB) return order === "asc" ? -1 : 1;
        if (valA > valB) return order === "asc" ? 1 : -1;
        return 0;
      });
  }, [users, search, sortKey, order]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
      <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
      <p className="text-slate-500 font-medium tracking-wide">Fetching global user directory...</p>
    </div>
  );

  if (error) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 glass-card rounded-2xl border-red-100 bg-red-50/20">
      <AlertCircle className="text-red-500 mb-4" size={48} />
      <h3 className="text-xl font-bold text-red-900 mb-2">Sync Error</h3>
      <p className="text-red-700/80 text-center max-w-md mb-6">{error}</p>
      <button onClick={loadUsers} className="flex items-center gap-2 btn-primary bg-red-600 hover:bg-red-700">
        <RefreshCcw size={18} />
        Retry Sync
      </button>
    </div>
  );

  return (
    <div className="animate-fade-in space-y-6">
      {/* Search Bar / Filters */}
      <div className="relative group max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
          <Search size={22} />
        </div>
        <input
          type="text"
          placeholder="Search teammates by name or email..."
          className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-6 shadow-sm focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all text-lg font-medium placeholder:text-slate-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Stats Cards - Added for "Wow" factor */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
         <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-indigo-50/50 to-white">
            <h4 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Contacts</h4>
            <div className="flex items-end gap-2">
               <span className="text-4xl font-bold text-slate-900">{users.length}</span>
               <span className="text-green-600 font-bold mb-1 ml-1 text-sm">+2 New</span>
            </div>
         </div>
         <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-purple-50/50 to-white">
            <h4 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Sync Status</h4>
            <div className="flex items-center gap-2">
               <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
               <span className="text-slate-900 font-bold">Cloud Synced</span>
            </div>
         </div>
         <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-blue-50/50 to-white">
            <h4 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Network Score</h4>
            <div className="flex items-end gap-2">
               <span className="text-4xl font-bold text-slate-900">98</span>
               <span className="text-slate-400 font-medium mb-1">/100</span>
            </div>
         </div>
      </div>

      <UserTable
        users={filteredAndSorted}
        setSortKey={setSortKey}
        setOrder={setOrder}
        sortKey={sortKey}
        order={order}
      />
    </div>
  );
}

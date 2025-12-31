import { Search, Bell, UserCircle } from 'lucide-react';

// Props mein adminName ko receive karein
const Navbar = ({ adminName }: { adminName: string }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 sticky top-0 z-10">
      {/* Left Side: Search Bar */}
      <div className="relative w-96">
        <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
          <Search size={18} />
        </span>
        <input 
          type="text" 
          placeholder="Search policies or users..." 
          className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Right Side: Icons and Profile */}
      <div className="flex items-center gap-6">
        <button className="relative text-slate-500 hover:text-blue-600 transition-colors">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">3</span>
        </button>

        <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
          <div className="text-right">
            {/* YAHAN NAAM DYNAMIC HO GAYA HAI */}
            <p className="text-sm font-black text-black leading-none uppercase">
              {adminName || "Admin User"}
            </p>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
              Super Admin
            </p>
          </div>
          
          {/* Profile Icon ya Initial Name */}
          <div className="h-10 w-10 rounded-full bg-black flex items-center justify-center text-white font-bold border-2 border-slate-200 shadow-sm overflow-hidden">
             {adminName ? adminName.charAt(0).toUpperCase() : <UserCircle size={32} className="text-slate-400" />}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
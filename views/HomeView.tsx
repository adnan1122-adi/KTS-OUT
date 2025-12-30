
import React from 'react';
import { ViewMode, Language, AdminUser } from '../types';
import { t } from '../i18n';

interface HomeViewProps {
  onSelectRole: (role: ViewMode) => void;
  lang: Language;
  user?: AdminUser | null;
}

const HomeView: React.FC<HomeViewProps> = ({ onSelectRole, lang, user }) => {
  const isAdmin = !user || user.role === 'Admin';
  const isRTL = lang === 'AR';

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-24 h-24 bg-emerald-800 rounded-3xl flex items-center justify-center text-white text-5xl font-black mb-8 shadow-xl shadow-emerald-200 animate-in zoom-in duration-700">
        KTS
      </div>
      <h2 className="text-3xl font-extrabold text-slate-800 mb-2">KTS Dismiss</h2>
      <p className="text-slate-500 mb-12 max-w-sm font-medium">
        {t('selectRole', lang)}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <RoleCard 
          title={t('parentPortal', lang)}
          description={t('parentDesc', lang)}
          icon="👨‍👩‍👧‍👦"
          color="amber"
          onClick={() => onSelectRole('PARENTS')}
        />
        <RoleCard 
          title={t('gateKeeper', lang)}
          description={t('gateDesc', lang)}
          icon="🚗"
          color="emerald"
          onClick={() => onSelectRole('GATE')}
        />
        <RoleCard 
          title={t('classroomDisplay', lang)}
          description={t('classroomDesc', lang)}
          icon="📺"
          color="emerald"
          onClick={() => onSelectRole('CLASSROOM')}
        />
        {isAdmin && (
          <RoleCard 
            title={t('administrator', lang)}
            description={t('adminDesc', lang)}
            icon="⚙️"
            color="slate"
            onClick={() => onSelectRole('ADMIN')}
          />
        )}
      </div>
      
      {user && (
        <div className="mt-12 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3 animate-in fade-in duration-1000">
           <div className="w-8 h-8 bg-emerald-800 text-white rounded-full flex items-center justify-center font-black text-xs">
              {user.username.charAt(0).toUpperCase()}
           </div>
           <p className="text-xs font-bold text-emerald-800">
             {isRTL ? 'مرحباً، ' : 'Welcome, '} 
             <span className="font-black underline">{user.username}</span> 
             ({user.role})
           </p>
        </div>
      )}
    </div>
  );
};

const RoleCard = ({ title, description, icon, color, onClick }: any) => {
  const colors: any = {
    blue: 'border-blue-200 hover:border-blue-600 hover:bg-blue-50',
    emerald: 'border-emerald-200 hover:border-emerald-800 hover:bg-emerald-50',
    slate: 'border-slate-200 hover:border-slate-600 hover:bg-slate-50',
    amber: 'border-amber-200 hover:border-amber-600 hover:bg-amber-50'
  };

  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-start p-6 bg-white border-2 rounded-2xl transition-all duration-300 text-start shadow-sm group hover:-translate-y-1 ${colors[color] || colors.emerald}`}
    >
      <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{icon}</span>
      <h3 className="text-xl font-bold mb-1 group-hover:text-emerald-900 transition-colors">{title}</h3>
      <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
    </button>
  );
};

export default HomeView;


import React, { useState, useMemo } from 'react';
import { Student, StudentStatus, Language } from '../types';
import { t } from '../i18n';

interface ParentsViewProps {
  students: Student[];
  lang: Language;
  onUpdateStatus: (id: string, status: StudentStatus) => void;
  isDismissalActive: boolean;
}

const ParentsView: React.FC<ParentsViewProps> = ({ students, lang, onUpdateStatus, isDismissalActive }) => {
  const [searchId, setSearchId] = useState('');
  const [activeKidId, setActiveKidId] = useState<string | null>(null);

  const isRTL = lang === 'AR';

  const foundStudent = useMemo(() => {
    const rawSearch = searchId.trim();
    if (!rawSearch) return null;
    return students.find(s => s.id === rawSearch || s.id.replace(/^0+/, '') === rawSearch.replace(/^0+/, ''));
  }, [searchId, students]);

  const activeStudent = useMemo(() => {
    if (!activeKidId) return null;
    return students.find(s => s.id === activeKidId);
  }, [activeKidId, students]);

  const getStatusIcon = (status: StudentStatus) => {
    switch (status) {
      case StudentStatus.IN_CLASS: return '🏫';
      case StudentStatus.CALLED: return '📣';
      case StudentStatus.ON_THE_WAY: return '🏃';
      case StudentStatus.DISMISSED: return '✅';
      default: return '❓';
    }
  };

  if (!isDismissalActive) {
    return (
      <div className="max-w-md mx-auto py-12 px-6">
        <div className="bg-white rounded-[3rem] p-10 shadow-2xl border-t-8 border-amber-500 text-center space-y-6 animate-in fade-in zoom-in duration-500">
           <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-5xl animate-pulse">🕒</span>
           </div>
           <div className="space-y-2">
              <h2 className="text-3xl font-black text-slate-800 leading-tight">{t('dismissalPaused', lang)}</h2>
              <p className="text-slate-500 font-bold text-lg">{t('dismissalPausedDesc', lang)}</p>
           </div>
           <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100 text-slate-400 text-xs font-black uppercase tracking-widest">
                 <span className="w-2 h-2 bg-slate-300 rounded-full"></span>
                 System Offline
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-8 pt-6 pb-20">
      {!activeStudent ? (
        <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-2xl border border-slate-100 space-y-8 text-center relative overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-50 rounded-full opacity-50"></div>
          
          <div className="space-y-3 relative z-10">
            <div className="w-20 h-20 bg-emerald-800 text-white rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-emerald-200 mb-4 transform -rotate-3">
               <span className="text-4xl">🪪</span>
            </div>
            <h2 className="text-3xl font-black text-slate-800">{t('parentsPortal', lang)}</h2>
            <div className="flex items-center justify-center gap-2 text-emerald-600">
               <span className="text-xl">✨</span>
               <p className="font-black uppercase tracking-widest text-[11px]">{t('pleaseEnterId', lang)}</p>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            <div className="relative group">
               <input 
                type="text" 
                inputMode="numeric"
                placeholder={t('idSearchPlaceholder', lang)}
                className="w-full p-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:border-emerald-800 focus:bg-white outline-none text-2xl font-black text-center transition-all group-hover:border-slate-200"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-800 transition-colors pointer-events-none">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </div>
            </div>

            {foundStudent && (
              <div className="p-8 bg-emerald-50 rounded-[2.5rem] border-2 border-emerald-100 animate-in slide-in-from-top-4 duration-300">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-1">{isRTL ? 'تم العثور على طالب' : 'Student Found'}</p>
                {lang === 'EN' ? (
                  <h3 className="text-2xl font-black text-slate-800 leading-tight">{foundStudent.nameEn}</h3>
                ) : (
                  <h3 className="text-3xl font-black text-slate-800 font-arabic leading-tight">{foundStudent.nameAr}</h3>
                )}
                <p className="text-xs font-bold text-emerald-800/60 mt-2">{foundStudent.grade} - {foundStudent.className}</p>
                
                <button 
                  onClick={() => setActiveKidId(foundStudent.id)}
                  className="w-full mt-6 bg-emerald-800 text-white py-5 rounded-2xl font-black uppercase text-sm shadow-xl shadow-emerald-200 hover:bg-emerald-900 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  🚀 {t('trackKid', lang)}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white p-10 rounded-[4rem] shadow-2xl border border-slate-100 text-center space-y-6 animate-in zoom-in-95 duration-500">
           <div className="flex justify-end">
              <button 
                onClick={() => { setActiveKidId(null); setSearchId(''); }} 
                className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 font-black rounded-full hover:bg-red-50 hover:text-red-500 transition-all border border-slate-100"
              >
                ✕
              </button>
           </div>
           <div>
             <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Tracking Live
             </div>
             {lang === 'EN' ? (
               <>
                 <h3 className="text-3xl font-black text-slate-800 leading-tight">{activeStudent.nameEn}</h3>
                 <p className="text-xl font-bold text-slate-400 font-arabic mt-1">{activeStudent.nameAr}</p>
               </>
             ) : (
               <>
                 <h3 className="text-4xl font-black text-slate-800 font-arabic leading-tight">{activeStudent.nameAr}</h3>
                 <p className="text-sm font-bold text-slate-400 mt-1">{activeStudent.nameEn}</p>
               </>
             )}
             <p className="text-[11px] font-black text-emerald-800 uppercase mt-5 px-4 py-1 bg-emerald-50 inline-block rounded-full">
                {t('grade', lang)} {activeStudent.grade} • {activeStudent.className}
             </p>
           </div>
           
           <div className={`py-12 px-4 rounded-[3.5rem] border-4 transition-all duration-700 ${activeStudent.status === StudentStatus.IN_CLASS ? 'border-slate-100 bg-slate-50' : 'border-emerald-600 bg-emerald-50/50 shadow-inner'}`}>
             <div className="text-7xl mb-6 transform hover:scale-110 transition-transform cursor-default">
                {getStatusIcon(activeStudent.status)}
             </div>
             <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">{t('status', lang)}</span>
             <h4 className={`text-4xl font-black mt-3 uppercase tracking-tight ${activeStudent.status === StudentStatus.IN_CLASS ? 'text-slate-300' : 'text-emerald-800'}`}>
                {activeStudent.status.replace(/_/g, ' ')}
             </h4>
           </div>

           {activeStudent.status === StudentStatus.IN_CLASS && (
             <button 
               onClick={() => onUpdateStatus(activeStudent.id, StudentStatus.CALLED)}
               className="w-full bg-emerald-800 text-white py-8 rounded-[2.5rem] font-black text-2xl uppercase shadow-2xl shadow-emerald-200 hover:bg-emerald-900 active:scale-95 transition-all flex items-center justify-center gap-4"
             >
               <span className="text-3xl">📢</span>
               {t('call', lang)}
             </button>
           )}
        </div>
      )}
    </div>
  );
};

export default ParentsView;

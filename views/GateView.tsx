
import React, { useState, useMemo } from 'react';
import { Student, StudentStatus, Section, Language } from '../types';
import { t } from '../i18n';

interface GateViewProps {
  students: Student[];
  lang: Language;
  onUpdateStatus: (id: string, status: StudentStatus) => void;
}

const GateView: React.FC<GateViewProps> = ({ students, lang, onUpdateStatus }) => {
  const [search, setSearch] = useState('');
  const [selectedSection, setSelectedSection] = useState<Section | 'ALL'>('ALL');
  const [selectedGrade, setSelectedGrade] = useState<string>('ALL');
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<StudentStatus | 'ALL'>('ALL');

  const isRTL = lang === 'AR';

  // Dynamic filter options
  const grades = useMemo(() => {
    const filteredBySection = students.filter(s => selectedSection === 'ALL' || s.section === selectedSection);
    return Array.from(new Set(filteredBySection.map(s => s.grade))).sort();
  }, [students, selectedSection]);

  const classes = useMemo(() => {
    const filteredByGrade = students.filter(s => 
      (selectedSection === 'ALL' || s.section === selectedSection) &&
      (selectedGrade === 'ALL' || s.grade === selectedGrade)
    );
    return Array.from(new Set(filteredByGrade.map(s => s.className))).sort();
  }, [students, selectedSection, selectedGrade]);

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    return students.filter(s => {
      const matchesSearch = !term || s.nameEn.toLowerCase().includes(term) || s.nameAr.includes(term) || s.id.toLowerCase().includes(term);
      const matchesSection = selectedSection === 'ALL' || s.section === selectedSection;
      const matchesGrade = selectedGrade === 'ALL' || s.grade === selectedGrade;
      const matchesClass = selectedClass === 'ALL' || s.className === selectedClass;
      const matchesStatus = filterStatus === 'ALL' || s.status === filterStatus;
      return matchesSearch && matchesSection && matchesGrade && matchesClass && matchesStatus;
    }).slice(0, 150);
  }, [search, selectedSection, selectedGrade, selectedClass, filterStatus, students]);

  const handleResetCalled = () => {
    const calledStudents = students.filter(s => s.status === StudentStatus.CALLED || s.status === StudentStatus.ON_THE_WAY);
    if (calledStudents.length === 0) return;
    
    if (window.confirm(t('confirmReset', lang))) {
      calledStudents.forEach(s => onUpdateStatus(s.id, StudentStatus.IN_CLASS));
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-32">
      {/* Search and Filters Header */}
      <div className="bg-white/95 backdrop-blur-md p-4 md:p-6 rounded-b-[2.5rem] shadow-xl border-x border-b border-slate-100 space-y-4 sticky top-[64px] z-30 -mt-4 -mx-4 md:mx-0 md:rounded-[2.5rem] md:mt-0 transition-all">
        <div className="flex flex-col gap-3">
          <div className="relative group">
            <input 
              type="text" 
              placeholder={t('searchPlaceholder', lang)}
              className="w-full p-4 pl-12 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-emerald-800 focus:bg-white outline-none font-bold transition-all text-lg shadow-inner"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-800 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <select 
              className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors" 
              value={selectedSection} 
              onChange={(e) => { setSelectedSection(e.target.value as any); setSelectedGrade('ALL'); setSelectedClass('ALL'); }}
            >
              <option value="ALL">📦 {t('selectSection', lang)}</option>
              <option value="Elementary">🎒 {t('elementary', lang)}</option>
              <option value="MiddleHigh">🎓 {t('middleHigh', lang)}</option>
            </select>

            <select 
              className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors" 
              value={selectedGrade} 
              onChange={(e) => { setSelectedGrade(e.target.value); setSelectedClass('ALL'); }}
            >
              <option value="ALL">📊 {t('selectGrade', lang)}</option>
              {grades.map(g => <option key={g} value={g}>{t('grade', lang)} {g}</option>)}
            </select>

            <select 
              className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors" 
              value={selectedClass} 
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="ALL">🏫 {t('selectClass', lang)}</option>
              {classes.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select 
              className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors" 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value as any)}
            >
              <option value="ALL">✨ {isRTL ? 'كل الحالات' : 'All Status'}</option>
              <option value={StudentStatus.IN_CLASS}>{isRTL ? 'في الفصل' : 'In Class'}</option>
              <option value={StudentStatus.CALLED}>{isRTL ? 'تم النداء' : 'Called'}</option>
              <option value={StudentStatus.ON_THE_WAY}>{isRTL ? 'في الطريق' : 'On the way'}</option>
              <option value={StudentStatus.DISMISSED}>{isRTL ? 'تم الانصراف' : 'Dismissed'}</option>
            </select>

            <button 
              onClick={handleResetCalled}
              className="col-span-2 md:col-span-1 p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-[10px] font-black uppercase hover:bg-red-600 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
            >
              🔄 {t('resetCalled', lang)}
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Content */}
      <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden relative z-10 animate-in fade-in duration-700">
        <div className="overflow-x-auto">
          <table className="w-full text-left" dir={isRTL ? 'rtl' : 'ltr'}>
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-4 md:p-6 text-[10px] font-black uppercase text-slate-400 tracking-widest w-16">ID</th>
                <th className="p-4 md:p-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">{isRTL ? 'الاسم' : 'Student Name'}</th>
                <th className="p-4 md:p-6 text-[10px] font-black uppercase text-slate-400 tracking-widest hidden sm:table-cell">{isRTL ? 'الفصل' : 'Class'}</th>
                <th className="p-4 md:p-6 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">{isRTL ? 'الإجراء' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.length > 0 ? filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-emerald-50/30 transition-colors group">
                  <td className="p-4 md:p-6 text-[11px] font-mono font-bold text-slate-300 group-hover:text-emerald-800 transition-colors">{student.id}</td>
                  <td className="p-4 md:p-6">
                    <div className="flex flex-col">
                      {lang === 'EN' ? (
                        <>
                          <span className="font-black text-slate-800 text-base md:text-lg leading-tight group-hover:text-emerald-900 transition-colors">{student.nameEn}</span>
                          <span className="font-bold text-slate-400 text-xs font-arabic mt-1">{student.nameAr}</span>
                        </>
                      ) : (
                        <>
                          <span className="font-black text-slate-800 text-lg md:text-xl font-arabic leading-tight group-hover:text-emerald-900 transition-colors">{student.nameAr}</span>
                          <span className="font-bold text-slate-400 text-[10px] mt-1 uppercase">{student.nameEn}</span>
                        </>
                      )}
                      <div className="sm:hidden mt-2 inline-flex items-center">
                         <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            {student.grade}-{student.className}
                         </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 md:p-6 font-black text-xs text-slate-400 hidden sm:table-cell">
                    <span className="px-3 py-1 bg-slate-50 rounded-full border border-slate-100 group-hover:border-emerald-100 group-hover:bg-emerald-50/50 group-hover:text-emerald-800 transition-all">
                      {student.grade}-{student.className}
                    </span>
                  </td>
                  <td className="p-4 md:p-6">
                    <div className="flex justify-center items-center gap-2">
                      {student.status === StudentStatus.IN_CLASS ? (
                        <button 
                          onClick={() => onUpdateStatus(student.id, StudentStatus.CALLED)}
                          className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl font-black uppercase text-[10px] shadow-lg shadow-emerald-100 hover:bg-emerald-800 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                        >
                          <span className="text-xs">📢</span> {t('call', lang)}
                        </button>
                      ) : (
                        <div className="flex flex-col md:flex-row items-center gap-2">
                          {(student.status === StudentStatus.CALLED || student.status === StudentStatus.ON_THE_WAY) && (
                            <button 
                              onClick={() => onUpdateStatus(student.id, StudentStatus.DISMISSED)}
                              className="px-4 py-2 bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-black uppercase text-[10px] hover:bg-emerald-700 hover:text-white transition-all shadow-sm"
                            >
                              ✅ {t('dismissAction', lang)}
                            </button>
                          )}
                          <div className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest ${student.status === StudentStatus.DISMISSED ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                            {student.status.replace(/_/g, ' ')}
                          </div>
                          <button 
                            onClick={() => onUpdateStatus(student.id, StudentStatus.IN_CLASS)}
                            className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-amber-50 hover:text-amber-600 transition-all border border-slate-200 hover:border-amber-200"
                            title={t('reset', lang)}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="p-20 text-center">
                    <div className="flex flex-col items-center gap-4 text-slate-300">
                       <span className="text-6xl">🔍</span>
                       <p className="font-black uppercase tracking-widest text-xs">{isRTL ? 'لا يوجد نتائج للبحث' : 'No Students Found'}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GateView;

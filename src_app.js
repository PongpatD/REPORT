import React, { useState, useMemo, useEffect, useRef } from 'react';
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area, LineChart, Line, Tooltip, BarChart, Bar, Cell } from 'recharts';
import { BarChart2, DollarSign, ArrowUpRight, ArrowDownRight, Trophy, Search, Star, Activity, Camera, User, Filter, ArrowUp, RotateCcw, LayoutGrid, List, Truck, Calendar, AlertCircle, Moon, Sun, CloudDownload, RefreshCw, TrendingUp, X, Smartphone, Tablet, Monitor, Package, ChevronDown, ChevronUp, Swords, Settings, Maximize, BarChart as BarChartIcon } from 'lucide-react';

const safeStorageGet = (key, defaultVal = null) => { try { const val = localStorage.getItem(key); return val !== null ? val : defaultVal; } catch (e) { return defaultVal; } };
const safeStorageSet = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };
const safeStorageRemove = (key) => { try { localStorage.removeItem(key); } catch (e) {} };

// --- [1] EMBEDDED CUSTOMER MAPPING ---
const CUSTOMER_MAP = {
"ADM": "ADM", "ADMC": "ADM", "APG": "APG", "APM1": "APM", "APMB": "APM", "APMCR": "APM", "APW": "APW", "APWB": "APW", "APWO": "APW", "APWS": "APW", "APWSL": "APW", "ASPT": "ASPT", "ASPTEW": "ASPT", "AST": "AST", "ATB": "ATB", "ATB1": "ATB", "ATBFSC": "ATB", "ATBPO": "ATB", "ATBSL": "ATB", "ATBSS": "ATB", "BMC": "BMC", "BMCC": "BMC", "BMCCSL": "BMC", "BMCPO": "BMC", "BSI": "BSI", "BSI1": "BSI", "BSIB": "BSI", "BSIB1": "BSI", "BSICPT": "BSI", "BSIHB": "BSI", "BSIKC": "BSI", "BSIO": "BSI", "BSIO1": "BSI", "BSIPO": "BSI", "BSIR": "BSI", "BSIR1": "BSI", "BSISL": "BSI", "BVP": "BVP", "BVP1": "BVP", "BVPBG": "BVP", "BVPPO": "BVP", "BVPSL": "BVP", "CEN": "CEN", "CEN1": "CEN", "CENAFC": "CEN", "CENB": "CEN", "CENCA": "CEN", "CENDHC": "CEN", "CENDHC1": "CEN", "CENF": "CEN", "CENPO": "CEN", "CENPUN": "CEN", "CENS": "CEN", "CENSGK": "CEN", "CENSL": "CEN", "CENTUM": "CEN", "C&H": "C&H", "C&H1": "C&H", "C&HB": "C&H", "C&HFSC": "C&H", "C&HKAB": "C&H", "C&HPO": "C&H", "C&HS": "C&H", "C&HSPO": "C&H", "CMP": "CMP", "CNK": "CNK", "CNKB": "CNK", "CNKPO": "CNK", "CNKN": "CNKN", "CNKNB": "CNKN", "CNKNB1": "CNKN", "CNKNOF": "CNKN", "CNKNPO": "CNKN", "CNKNSL": "CNKN", "CNKNT12": "CNKN", "CNKNO": "CNKNO", "CNT": "CNT", "CPC": "CPC", "CPC1": "CPC", "CPCAJE": "CPC", "CPCB": "CPC", "CPCB1": "CPC", "CPCKJB": "CPC", "CPCLEO": "CPC", "CPCO": "CPC", "CPCPO": "CPC", "CPCSL": "CPC", "CPS": "CPS", "CRG": "CRG", "CRP": "CRP", "CSC": "CSC", "CSP": "CSP", "CSPT": "CSPT", "CTP": "CTP", "DCP": "DCP", "DCP1": "DCP", "DCPC": "DCP", "DCPPO": "DCP", "DM": "DM", "DM1": "DM", "DMB": "DM", "DMF": "DM", "DML": "DM", "DMM": "DM", "DMN": "DM", "DMO": "DM", "DMPO": "DM", "DMS": "DM", "DMSL": "DM", "DYN": "DYN", "EEPTPO": "EEP", "EKP": "EKP", "EPCO": "EPCO", "EPCO2": "EPCO", "EPCO21": "EPCO", "EPCO2F": "EPCO", "EPCO2FSC": "EPCO", "EPCO2FSC1": "EPCO", "EPCO2PO": "EPCO", "EPCOF": "EPCO", "TWAW": "EPCO", "EPP": "EPP", "EPP1": "EPP", "EPP2": "EPP", "FKP": "FKP", "FPP": "FPP", "FPPFSC": "FPP", "FPPPOFSC": "FPP", "FS": "FS", "FWPP": "FWPP", "GNR": "GNR", "GNR1": "GNR", "GNRPO": "GNR", "GQT": "GQT", "HSL": "HSL", "HSL1": "HSL", "HSLE": "HSL", "HSLPO": "HSL", "IEC": "IEC", "IECPO": "IEC", "IFCC": "IFCC", "IFCCA": "IFCC", "IFCCP": "IFCC", "INP": "INP", "INPH": "INPH", "IPP": "IPP", "JK": "JK", "JK1": "JK", "JKKC": "JK", "JL": "JL", "JNP": "JNP", "JS": "JS", "JS1": "JS", "JSB": "JS", "JSB1": "JS", "JSJ": "JS", "JSKAB": "JS", "JSO": "JS", "JSO1": "JS", "JSPO": "JS", "JSSL": "JS", "JST11": "JS", "JSTT": "JS", "JSR": "JSR", "JSR1": "JSR", "JSRC": "JSR", "JSRCA": "JSR", "JSRKAB": "JSR", "JSRPO": "JSR", "JSRSL": "JSR", "JT": "JT", "JTSL": "JT", "JTP": "JTP", "JTPP": "JTP", "KC99": "KC", "KC99PO": "KC", "KC": "KC", "KH": "KH", "KH1": "KH", "KHB": "KH", "KHKAB": "KH", "KHPO": "KH", "KHSMB": "KH", "KK": "KK", "KK1": "KK", "KKC": "KK", "KKE": "KK", "KKFSC": "KK", "KKKA": "KK", "KKLH": "KK", "KKLHE": "KK", "KKLHFSC": "KK", "KKPO": "KK", "KKS": "KK", "KM": "KM", "KPN": "KPN", "KS": "KS", "KSB": "KS", "KSPO": "KS", "KSSL": "KS", "KSG": "KSG", "KSGOM": "KSG", "KSGPO": "KSG", "LEE": "LEE", "LEE1": "LEE", "LEEB": "LEE", "LEEC": "LEE", "LEEC1": "LEE", "LEEF": "LEE", "LEEO": "LEE", "LEEPO": "LEE", "LETA": "LETA", "LFB": "LFB", "LFB1": "LFB", "LFB2": "LFB", "LFBB": "LFB", "LFBFSC": "LFB", "LFBSFSC": "LFB", "LFBKAB": "LFB", "LFBKJB": "LFB", "LFBPO": "LFB", "LFBS": "LFB", "LFBSL": "LFB", "LKTM": "LKTM", "LKTMFSC": "LKTM", "LSS": "LSS", "MCC": "MCC", "NCP": "NCP", "NCPB": "NCP", "NCPO": "NCP", "NEO": "NEO", "NPA": "NPA", "NPAB": "NPA", "NPACS": "NPA", "NPAEW": "NPA", "NPAKPN": "NPA", "NPAPR": "NPA", "NPAEC": "NPA", "NPAWPP": "NPA", "NRT": "NRT", "OCON": "OCON", "OCONPO": "OCON", "OCONSL": "OCON", "OCSS": "OCON", "OCSSPO": "OCON", "OCSSSL": "OCON", "PCT": "PCT", "PGC": "PGC", "PGCC": "PGC", "PGCPO": "PGC", "PMI": "PMI", "PMP": "PMP", "PNO": "PNO", "PPF": "PPF", "PPFFSC": "PPF", "PPI": "PPI", "PR": "PR", "PR17": "PR", "PRC": "PR", "PSP": "PSP", "PSPFSC": "PSP", "PSPQ": "PSP", "PST": "PST", "PSTFSC": "PST", "PSTPO": "PST", "PTB": "PTB", "PTB1": "PTB", "PTBB": "PTB", "PTBB1": "PTB", "PTBC": "PTB", "PTBC1": "PTB", "PTBCA": "PTB", "PTBF": "PTB", "PTBF1": "PTB", "PTBFF": "PTB", "PTBFSC": "PTB", "PTBG": "PTB", "PTBGSL": "PTB", "PTBO": "PTB", "PTBO1": "PTB", "PTBPO": "PTB", "PTBR": "PTB", "PTBR1": "PTB", "PTBSL": "PTB", "PTBTT": "PTB", "RT": "RT", "SBI": "SBI", "SBIC": "SBI", "SC": "SC", "SCPO": "SC", "SCCF": "SCC", "SCC": "SCC", "SCGT": "SCGT", "SCGT1": "SCGT", "SCGTCA": "SCGT", "SCGTEW": "SCGT", "SCGTEW1": "SCGT", "SCGTEXW": "SCGT", "SCGTEXW1": "SCGT", "SCGTKH": "SCGT", "SCGTPI": "SCGT", "S&D": "S&D", "SHPC": "SHPC", "SKIC": "SKIC", "SKICCN": "SKIC", "SKICCN1": "SKIC", "SKICEW": "SKIC", "SKICEW1": "SKIC", "SKICEW2": "SKIC", "SKICEXP": "SKIC", "SKICEXW": "SKIC", "SKICEXW1": "SKIC", "SKICEXW2": "SKIC", "SKICNC": "SKIC", "SKICNC1": "SKIC", "SKICPH": "SKIC", "SKICPH1": "SKIC", "SKICPI": "SKIC", "SKICPO": "SKIC", "SKICSG": "SKIC", "SKP1": "SKP", "SKPB": "SKP", "SKPBD": "SKP", "SKPCA": "SKP", "SKPCAFSC": "SKP", "SKPDT": "SKP", "SKPFSC": "SKP", "SKPFSC1": "SKP", "SKPFSCPO": "SKP", "SKPH": "SKP", "SKPK": "SKP", "SKPK1": "SKP", "SKPKA": "SKP", "SKPKA1": "SKP", "SKPKAB": "SKP", "SKPKJ": "SKP", "SKPKJB": "SKP", "SKPMSP": "SKP", "SKPPO": "SKP", "SKPPS": "SKP", "SKPPS1": "SKP", "SKPQ": "SKP", "SKPS": "SKP", "SKPSN": "SKP", "SKS": "SKS", "SLJ": "SLJ", "SM": "SM", "SMPO": "SM", "SMSL": "SM", "PRP": "SNP", "PRPASFSC": "SNP", "PRPFSC": "SNP", "PRPFSC1": "SNP", "PRPPOFSC": "SNP", "SNPPA": "SNP", "SNPPA3PO": "SNP", "SNPPAPO": "SNP", "SNPPAS": "SNP", "SNPP": "SNP", "SNPP1": "SNP", "SNPPM": "SNP", "SPC": "SPC", "SPC1": "SPC", "SPCF": "SPC", "SPCF1": "SPC", "SPCFSC": "SPC", "SPCJH": "SPC", "SPCJHPO": "SPC", "SPCJHSL": "SPC", "SPCPO": "SPC", "SPCSL": "SPC", "SPM": "SPM", "SPP": "SPP", "SPP1": "SPP", "SPPCP": "SPP", "SPPEW": "SPP", "SPPEWFSC": "SPP", "SPPFSC": "SPP", "SPPFSC1": "SPP", "SPPJ": "SPP", "SPPK": "SPP", "SPPKA": "SPP", "SPPKAB": "SPP", "SPPPO": "SPP", "SPPPS": "SPP", "SPPS": "SPP", "SPPS1": "SPP", "SPPSEW": "SPP", "SPPXEW": "SPP", "SSP": "SSP", "SSPF": "SSP", "SSPF1": "SSP", "SSPFSC": "SSP", "SSPPO": "SSP", "SSPSL": "SSP", "STFSC": "STFSC", "SWL": "SWL", "SWLPO": "SWL", "SWP": "SWP", "SWPC": "SWP", "SYP": "SYP", "TIP": "TIP", "TIP2": "TIP", "TKB": "TKB", "TLH": "TLH", "TMC": "TMC", "TMC1": "TMC", "TMCA": "TMC", "TMCA1": "TMC", "TMCAFSC": "TMC", "TMCB": "TMC", "TMCCP": "TMC", "TMCCP1": "TMC", "TMCFSC": "TMC", "TMCP": "TMC", "TMCP1": "TMC", "TMCP2": "TMC", "TMCP5": "TMC", "TMCPO": "TMC", "TMEW": "TMEW", "TMP": "TMP", "TMPPO": "TMP", "TNK": "TNK", "TOAPC": "TOAPC", "TOP": "TOP", "TP": "TP", "TRT": "TRT", "TS": "TS", "TSH": "TSH", "TSHFSC": "TSH", "TSHPO": "TSH", "TSP": "TSP", "TSS": "TSS", "TT": "TT", "TVTK": "TVTK", "TVTKPO": "TVTK", "TWN": "TWN", "TWN1": "TWN", "TWPP": "TWPP", "TWPPC": "TWPP", "TWPPPO": "TWPP", "TWS": "TWS", "UCC": "UCC", "UCI": "UCI", "UCI1": "UCI", "UCIB": "UCI", "UCIB1": "UCI", "UCIBIO": "UCI", "UCIBP": "UCI", "UCIC": "UCI", "UCICC": "UCI", "UCIDK": "UCI", "UCIDK1": "UCI", "UCIEKP": "UCI", "UCIEKP1": "UCI", "UCIF": "UCI", "UCIF1": "UCI", "UCIF4": "UCI", "UCIHS": "UCI", "UCIIP": "UCI", "UCIKJ": "UCI", "UCIKSM": "UCI", "UCILG": "UCI", "UCILG1": "UCI", "UCILGQ": "UCI", "UCILGS": "UCI", "UCINRT": "UCI", "UCINRT1": "UCI", "UCIO": "UCI", "UCIO1": "UCI", "UCIP": "UCI", "UCIPO": "UCI", "UCIS": "UCI", "UCISL": "UCI", "UCISL1": "UCI", "UCIT": "UCI", "UCIT11": "UCI", "UCITB": "UCI", "UCITCP": "UCI", "UCITPM": "UCI", "UCITR": "UCI", "UCIUN": "UCI", "UDSE": "UDSE", "UDSEPO": "UDSE", "UDSET": "UDSE", "UOICN": "UOI", "UOIK42": "UOI", "UOIR06": "UOI", "UOI1": "UOI", "UOIB": "UOI", "UOICNQ": "UOI", "UOIK42Q": "UOI", "UOIQ": "UOI", "UOIR061": "UOI", "UOIR06Q": "UOI", "UPC": "UPC", "UPC1": "UPC", "UPCB": "UPC", "UPCB1": "UPC", "UPCBFSC": "UPC", "UPCBP": "UPC", "UPCC": "UPC", "UPCCAS": "UPC", "UPCCP": "UPC", "UPCCP1": "UPC", "UPCCP2": "UPC", "UPCCPFSC": "UPC", "UPCCPKSM": "UPC", "UPCDEC": "UPC", "UPCEKP": "UPC", "UPCEKP1": "UPC", "UPCF4": "UPC", "UPCFSC": "UPC", "UPCFSC1": "UPC", "UPCH": "UPC", "UPCHS": "UPC", "UPCIP": "UPC", "UPCKJ": "UPC", "UPCKJFSC": "UPC", "UPCKJFSC1": "UPC", "UPCKSM": "UPC", "UPCLTP": "UPC", "UPCNRT": "UPC", "UPCNRT1": "UPC", "UPCO": "UPC", "UPCPJ": "UPC", "UPCPJFSC": "UPC", "UPCPJQ": "UPC", "UPCPO": "UPC", "UPCPOFSC": "UPC", "UPCQ": "UPC", "UPCS": "UPC", "UPCSBC": "UPC", "UPCSBC1": "UPC", "UPCSF": "UPC", "UPCSL": "UPC", "UPCSP": "UPC", "UPCSWL": "UPC", "UPCSWL1": "UPC", "UPCT": "UPC", "UPCT1": "UPC", "UPCT11": "UPC", "UPCTCP": "UPC", "UPCTPM": "UPC", "UPCTPM1": "UPC", "UPCUN": "UPC", "UPCUN1": "UPC", "UPTI": "UPTI", "UQCC": "UQCC", "UQCCO": "UQCC", "UQCCB": "UQCC", "USC": "USC", "USW": "USW", "UTC": "UTC", "UTC1": "UTC", "UTCB": "UTC", "UTCC": "UTC", "UTCCP": "UTC", "UTCCTC": "UTC", "UTCD": "UTC", "UTCDB": "UTC", "UTCEKP": "UTC", "UTCEKP1": "UTC", "UTCF": "UTC", "UTCF1": "UTC", "UTCF4": "UTC", "UTCFSC": "UTC", "UTCH": "UTC", "UTCHS": "UTC", "UTCIP": "UTC", "UTCKSM": "UTC", "UTCKSM1": "UTC", "UTCL": "UTC", "UTCLTS": "UTC", "UTCO": "UTC", "UTCPO": "UTC", "UTCS": "UTC", "UTCSD": "UTC", "UTCSD1": "UTC", "UTCSL": "UTC", "UTCSP": "UTC", "UTCST": "UTC", "UTCT": "UTC", "UTCT1": "UTC", "UTCTCP": "UTC", "UTCTPM": "UTC", "UTCTPM1": "UTC", "UTCTRS": "UTC", "UTCUF": "UTC", "LSVPG": "VPG", "VPG": "VPG", "V&S": "V&S",
"CKCEW": "CKC", "EEPT": "EEP", "KKP": "KK", "KKPEFSC": "KK", "KKPFSC": "KK", "KKPFSC1": "KK", "KKPLHFSC": "KK", "KKPPOFSC": "KK",
"NPAPNB": "NPA", "PNB2": "PNB", "PNB2B": "PNB", "PNBB": "PNB", "PNB2BSL": "PNB", "PNB2SL": "PNB", "PNBSL": "PNB", "SWPCEW": "SWP", "TM": "TMC"
};

const getCleanName = (name) => {
const raw = name?.toString().trim().toUpperCase();
return CUSTOMER_MAP[raw] || raw;
};

const getBaseGrade = (grade) => {
    if (!grade) return 'UNKNOWN';
    const raw = grade.toUpperCase();
    if (raw.startsWith('KAU')) return 'KAU';
    const m = raw.match(/^[A-Z]+/);
    return m ? m[0] : raw.substring(0, 2);
};

// --- [EMBEDDED TARGET DATA] ---
const EMBEDDED_TARGET = {
"ADM":0, "AIP":200, "APM":300, "APW":0, "ASPT":20, "ATB":150, "BSI":100, "C&H":120, "CEN":550, "CKC":0, "CNK":0, "CNP":200, "CPC":150, "DCP":0, "DM":600, "EPCO":250, "IEC":0, "JK":300, "JL":500, "JS":0, "JSR":120, "KC":0, "KH":0, "KK":250, "KSG":250, "LEE":250, "LFB":2300, "LKTM":0, "MST":100, "NPA":70, "PNB":150, "PSP":40, "PST":0, "PTB":600, "SKP":200, "SM":250, "SNP":250, "SPC":1300, "SPP":650, "SSP":0, "STFSC":0, "SWL":10, "SWP":0, "SYP":250, "TIP":120, "TKB":0, "TMC":150, "TMEW":0, "TMP":500, "TNK":0, "TOA":30, "TOP":0, "TRT":0, "TSH":0, "TSP":20, "TSS":200, "TT":250, "TVTK":0, "TWPP":120, "TWS":500, "UCC":50, "UCI":1600, "UDSE":400, "UOI":850, "UPC":1400, "UPTI":100, "UQCC":800, "USC":0, "USW":30, "UTC":1800, "VPG":0, "V&S":20, "WPP":0
};

const U_GROUP_KEYS = ['UPC', 'UOI', 'UCI', 'UTC', 'UQCC'];

// --- [2] CHART TOOLTIPS & PANELS ---
const CustomTooltip = ({ active, payload, label }) => {
if (active && payload && payload.length) {
return (
<div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-xl text-xs min-w-[140px] z-50">
<p className="font-black text-slate-800 dark:text-slate-200 mb-2 border-b border-slate-100 dark:border-slate-700 pb-1">{`เวลา: ${label}`}</p>
{payload.map((entry, index) => (
<div key={index} className="flex items-center justify-between gap-4 py-0.5">
<div className="flex items-center gap-1.5">
<div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
<span className="text-slate-600 dark:text-slate-300 font-bold">{entry.name}:</span>
</div>
<span className="font-black" style={{ color: entry.color }}>
{entry.value !== null && entry.value !== undefined ? Number(entry.value).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' T' : 'N/A'}
</span>
</div>
))}
</div>
);
}
return null;
};

const WidthTrendTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const sortedGrades = Object.entries(data.grades).sort((a,b) => b[1] - a[1]);
    
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700 p-3 rounded-xl shadow-xl text-xs z-50 text-white min-w-[180px]">
        <p className="font-black text-amber-400 mb-1 border-b border-slate-700 pb-1">หน้ากว้าง {data.label}</p>
        <div className="space-y-1 mt-2 mb-2">
          <p className="text-slate-300 font-bold flex justify-between"><span>น้ำหนักรวม:</span> <span className="text-white">{data.tons.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T</span></p>
          <p className="text-slate-300 font-bold flex justify-between"><span>จำนวนม้วน:</span> <span className="text-white">{data.rolls.toLocaleString()} ม้วน</span></p>
        </div>
        <div className="bg-slate-800/80 rounded-lg p-2 border border-slate-700">
          <p className="text-[9px] text-slate-400 font-bold uppercase mb-1 flex items-center gap-1">เกรดที่ใช้ไซส์นี้ (Top Grades):</p>
          {sortedGrades.slice(0, 5).map(([g, t]) => (
            <p key={g} className="text-[10px] font-bold flex justify-between text-slate-200 mt-0.5">
              <span>{g}:</span> <span className="text-blue-300">{t.toLocaleString(undefined, {maximumFractionDigits:1})} T</span>
            </p>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const InsightPanel = ({ dataObj, showYear, isCumulative, isMoM }) => {
if (!dataObj) return <div className="text-center text-slate-400 py-4 text-[10px] italic bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 mt-2">ไม่มีข้อมูลสำหรับช่วงเวลาที่เลือก (คลิกที่กราฟหรือเลือกจากเมนู)</div>;
const d = dataObj;
const v24 = isCumulative ? d.acc2024 : d['2024'], v25 = isCumulative ? d.acc2025 : d['2025'], v26 = isCumulative ? d.acc2026 : d.raw2026;
const r26 = isCumulative ? d.accRev26 : d.rawRev26;
const m26 = isCumulative ? d.accM26 : d.rawM26;
const l26 = isCumulative ? d.accL26 : d.rawL26;

return (
<div className="bg-slate-50 dark:bg-slate-800/80 rounded-xl p-3 border border-slate-200 dark:border-slate-700 mt-2 text-xs w-full shadow-inner transition-all">
<p className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 border-b border-slate-200 dark:border-slate-700 pb-1"><Activity size={12} className="inline mr-1"/> ข้อมูลเจาะลึก: {isMoM ? 'เดือน' : 'วันที่'} <span className="text-blue-600 dark:text-blue-400">{d.label}</span></p>
<div className="grid grid-cols-2 gap-2 mb-2">
{showYear['2024'] && <div className="bg-white dark:bg-slate-900 border-l-4 border-emerald-500 p-2 shadow-sm rounded-lg"><div className="flex justify-between items-center text-slate-500 dark:text-slate-400 mb-1"><span className="font-bold text-[10px]">2024</span></div><div className="text-emerald-600 dark:text-emerald-400 font-black text-sm">{(v24 || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T</div></div>}
{showYear['2025'] && <div className="bg-white dark:bg-slate-900 border-l-4 border-orange-500 p-2 shadow-sm rounded-lg"><div className="flex justify-between items-center text-slate-500 dark:text-slate-400 mb-1"><span className="font-bold text-[10px]">2025</span></div><div className="text-orange-600 dark:text-orange-400 font-black text-sm">{(v25 || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T</div></div>}
</div>
{showYear['2026'] && v26 !== null && (
<div className="bg-slate-900 border-l-4 border-blue-500 p-2.5 shadow-sm rounded-lg text-white md:col-span-3">
<div className="flex justify-between items-center mb-1.5">
    <span className="font-bold text-[11px]">2026 (ACTUAL)</span>
    <div className="flex gap-2">
        <span className="text-[9px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-300 font-bold">TGT: 22,000</span>
        {!isMoM && <span className="text-[9px] bg-blue-900/50 border border-blue-800 px-2 py-0.5 rounded text-blue-300 font-bold">EST: {((d.acc2026 || 0) / parseInt(d.label) * 31).toLocaleString(undefined, {maximumFractionDigits:0})}</span>}
    </div>
</div>
<div className="text-blue-400 font-black text-lg mb-2">{(v26 || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} <span className="text-[10px] text-slate-400 font-bold">Tons</span></div>
<div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/50">
<div><p className="text-[8px] text-slate-400 uppercase font-bold mb-0.5">Medium</p><p className="text-[10px] font-black text-blue-200">{(m26 || 0).toLocaleString(undefined, {maximumFractionDigits:0})} T</p></div>
<div><p className="text-[8px] text-slate-400 uppercase font-bold mb-0.5">Liner</p><p className="text-[10px] font-black text-teal-200">{(l26 || 0).toLocaleString(undefined, {maximumFractionDigits:0})} T</p></div>
<div><p className="text-[8px] text-slate-400 uppercase font-bold mb-0.5">Revenue</p><p className="text-[10px] font-black text-emerald-300">฿{((r26 || 0)/1e6).toFixed(2)}M</p></div>
</div>
</div>
)}
</div>
);
};

const SegmentedControl = ({ options, value, onChange }) => (
<div className="flex bg-slate-100 dark:bg-[#2C2C2E] p-1 rounded-xl w-full overflow-x-auto no-scrollbar border border-transparent dark:border-slate-700">
{options.map((opt) => (
<button
key={opt.value}
onClick={() => onChange(opt.value)}
className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
value === opt.value ? 'bg-white dark:bg-slate-600 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
}`}
>
{opt.label}
</button>
))}
</div>
);

// --- [3] MAIN APP COMPONENT ---
export default function App() {
const [theme, setTheme] = useState(() => safeStorageGet('utp_theme', 'light'));
const [viewMode, setViewMode] = useState('pc');
const [activeTab, setActiveTab] = useState('summary'); // 'summary', 'matrix', 'box', 'production', 'logistics'
useEffect(() => {
safeStorageSet('utp_theme', theme);
if (typeof document !== 'undefined') {
document.documentElement.classList.toggle('dark', theme === 'dark');
}
}, [theme]);

const SAVE_KEY = 'utp_full_dashboard_session_v31_autosync';
const [allSalesData, setAllSalesData] = useState([]);
const [targetDataRaw, setTargetDataRaw] = useState({});
const [isDashboardStarted, setIsDashboardStarted] = useState(false);
const [isLoading, setIsLoading] = useState(false);
const [exportModalMessage, setExportModalMessage] = useState('');
const [sortConfig, setSortConfig] = useState({ key: 'actual', direction: 'desc' });
const [activeBox, setActiveBox] = useState(null);
const [showYear, setShowYear] = useState({ '2024': true, '2025': true, '2026': true });

// REAL TIME DATES
const today = new Date();
const currentMonthStr = String(today.getMonth() + 1).padStart(2, '0');
const currentDayStr = String(today.getDate()).padStart(2, '0');

// SET DEFAULTS TO REAL-TIME CURRENT MONTH
const [chartMonthFilter, setChartMonthFilter] = useState(currentMonthStr);
const [matrixMonthFilter, setMatrixMonthFilter] = useState(currentMonthStr);
const [selectedDayTrend1, setSelectedDayTrend1] = useState(currentDayStr);
const [selectedDayTrend2, setSelectedDayTrend2] = useState(currentDayStr);
const [selectedMonthMom, setSelectedMonthMom] = useState(currentMonthStr);
const [chartFilterCustomer, setChartFilterCustomer] = useState('All');
const [chartFilterSearch, setChartFilterSearch] = useState('');
const [chartFilterGradeGroup, setChartFilterGradeGroup] = useState('All');
const [chartFilterGrade, setChartFilterGrade] = useState('All');

// Box Filters
const [boxFilterCustomer, setBoxFilterCustomer] = useState('All');
const [boxFilterGradeGroup, setBoxFilterGradeGroup] = useState('All');
const [boxFilterGrade, setBoxFilterGrade] = useState('All');
const [boxSearchTerm, setBoxSearchTerm] = useState('');
const [boxViewMode, setBoxViewMode] = useState('Grade');

// Matrix Filters
const [searchTerm, setSearchTerm] = useState('');
const [filterStatus, setFilterStatus] = useState('All');
const [matrixMode, setMatrixMode] = useState('Cards');
const [expandedCard, setExpandedCard] = useState(null);

const daysInMonth = 31;
const presentationFont = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const matrixRef = useRef(null);

const saveSession = (data, tgt) => {
try { safeStorageSet(SAVE_KEY, JSON.stringify({ timestamp: new Date().getTime(), allSalesData: data, targetDataRaw: tgt })); } catch (e) {}
};
const clearSession = () => { safeStorageRemove(SAVE_KEY); setAllSalesData([]); setTargetDataRaw({}); setIsDashboardStarted(false); };

const parseCSVRow = (str) => {
let arr = [], quote = false, col = '';
if (!str) return [];
for (let i = 0; i < str.length; i++) {
let cc = str[i], nc = str[i+1];
if (cc === '"' && quote && nc === '"') { col += cc; ++i; continue; }
if (cc === '"') { quote = !quote; continue; }
if (cc === ',' && !quote) { arr.push(col); col = ''; continue; }
col += cc;
}
arr.push(col); return arr.map(s => s.trim());
};

const normalizeDate = (dateStr) => {
if (!dateStr) return null;
if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) return dateStr.substring(0, 10);
if (dateStr.includes('/')) {
const parts = dateStr.split(' ')[0].split('/');
if (parts[2]?.length === 4) return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
if (parts[0]?.length === 4) return `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
}
return null;
};

const getEstimatedPrice = (customer, grade) => {
const BASE_PRICES = { 'KA': 20750, 'KI': 18250, 'KAU': 17750, 'KC': 14750, 'CA': 12500, 'CJ': 18250, 'C': 12500, 'K': 19000 };
const SPECIAL_PRICES = { 'UOIK42': { 'CJ': 18250 }, 'UTCSD': { 'KA': 19750 } };
const isSpecialCustomer = Object.keys(SPECIAL_PRICES).find(key => customer && customer.includes(key));
if (isSpecialCustomer) {
const custPrices = SPECIAL_PRICES[isSpecialCustomer];
const matchedGrade = Object.keys(custPrices).sort((a,b) => b.length - a.length).find(k => grade?.startsWith(k));
if (matchedGrade) return custPrices[matchedGrade];
}
const matchedBaseGrade = Object.keys(BASE_PRICES).sort((a, b) => b.length - a.length).find(k => grade?.startsWith(k));
return matchedBaseGrade ? BASE_PRICES[matchedBaseGrade] : (grade?.startsWith('C') ? 12500 : 19000);
};

const fetchGoogleSheets = async () => {
setIsLoading(true);
try {
const SHEET_ID = '1pUS-KyNndP4ecLRwwc3FRdB4_23qtgbeLKPCcGjEL9U';
const tabs = ['2024', '2025', 'YTD'];
const fetchPromises = tabs.map(tab => fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`).then(res => res.text()));
const [csv2024, csv2025, csvYTD] = await Promise.all(fetchPromises);

const cleanStr = (s) => s ? s.toString().replace(/['"\u200B]/g, '').replace(/\s+/g, '').trim().toUpperCase() : '';
const isTrashNumber = (str) => {
if (!str) return true;
if (str.includes('TOTAL')) return true;
const noComma = str.replace(/,/g, '');
if (!isNaN(Number(noComma))) return true;
return false;
};

const mapCustomerName = (rawName) => {
if (!rawName) return "UNKNOWN";
let clean = cleanStr(rawName);
return CUSTOMER_MAP[clean] || clean;
};

const newTarget = {};
Object.entries(EMBEDDED_TARGET).forEach(([cust, val]) => {
let finalCust = mapCustomerName(cust);
if (val > 0) {
newTarget[finalCust] = (newTarget[finalCust] || 0) + val;
}
});

const allData = [];

const processSalesData = (csvText) => {
const lines = csvText.split('\n').filter(l => l.trim()).slice(1);
let dIdx = 0;       // วันที่ (A)
let cIdx = 2;       // ลูกค้า (C)
let gIdx = 3;       // เกรดกระดาษ (D)
let widthIdx = 5;   // หน้ากว้าง (F)
let rollsIdx = 6;   // จำนวนม้วน (G)
let wIdx = 7;       // น้ำหนัก (H)

lines.forEach(l => {
const cols = parseCSVRow(l);
if (cols.length > Math.max(cIdx, gIdx, wIdx, widthIdx, rollsIdx, dIdx) && cols[dIdx]) {
let rawCust = cleanStr(cols[cIdx]);
let finalCust = mapCustomerName(rawCust);
if (!isTrashNumber(finalCust)) {
const dateStr = normalizeDate(cols[dIdx]);
if (dateStr) {
const grade = cleanStr(cols[gIdx]);
const weight = parseFloat(cols[wIdx].replace(/,/g, '')) || 0;
const width = parseFloat(cols[widthIdx].replace(/,/g, '')) || 0;
const rolls = parseInt(cols[rollsIdx].replace(/,/g, ''), 10) || 0;

allData.push({
date: dateStr, customer: finalCust, grade: grade, weight: weight,
width: width, rolls: rolls,
revenue: weight * getEstimatedPrice(finalCust, grade),
year: dateStr.substring(0, 4), month: dateStr.substring(5, 7), day: dateStr.substring(8, 10)
});
}
}
}
});
};

processSalesData(csv2024); processSalesData(csv2025); processSalesData(csvYTD);

setAllSalesData(allData); setTargetDataRaw(newTarget); saveSession(allData, newTarget); setIsDashboardStarted(true);
} catch (err) {
setExportModalMessage('เกิดข้อผิดพลาดในการดึงข้อมูลจาก Google Sheets กรุณาตรวจสอบลิงก์ว่าเปิดแชร์ Anyone with the link หรือไม่');
} finally { setIsLoading(false); }
};

// --- [AUTO SYNC LOGIC] ---
useEffect(() => {
    let hasValidCache = false;
    try {
        const savedStr = safeStorageGet(SAVE_KEY);
        if (savedStr) {
            const parsed = JSON.parse(savedStr);
            // ถ้ามี Cache ที่อายุไม่เกิน 15 นาที ให้โหลดเข้า Dashboard ทันที
            if (new Date().getTime() - parsed.timestamp < 900000) {
                setAllSalesData(parsed.allSalesData || []);
                setTargetDataRaw(parsed.targetDataRaw || {});
                if (parsed.allSalesData && parsed.allSalesData.length > 0) {
                    setIsDashboardStarted(true);
                    hasValidCache = true;
                }
            } else {
                safeStorageRemove(SAVE_KEY);
            }
        }
    } catch (e) {}

    // ถ้ายอมให้ Auto Sync ทันทีที่เข้าเว็บ หรือ Cache หมดอายุ
    if (!hasValidCache) {
        fetchGoogleSheets();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

const currentTargetVolume = useMemo(() => {
return matrixMonthFilter === 'All' ? 264000 : 22000;
}, [matrixMonthFilter]);

const timeConfig = useMemo(() => {
if (!allSalesData.length) return { currY: '2026', currM: '01', prevY: '2025', maxDay: 1 };
let maxDate = '2026-01-01';
allSalesData.forEach(d => { if (d.year === '2026' && d.date > maxDate) maxDate = d.date; });
return { currY: maxDate.substring(0, 4), currM: maxDate.substring(5, 7), prevY: (parseInt(maxDate.substring(0, 4)) - 1).toString(), maxDay: parseInt(maxDate.substring(8, 10)) || 1 };
}, [allSalesData]);

const matrixCurrentData = useMemo(() => {
if (!timeConfig || !allSalesData.length) return [];
return allSalesData.filter(d => d.year === '2026' && (matrixMonthFilter === 'All' ? true : d.month === matrixMonthFilter));
}, [allSalesData, timeConfig, matrixMonthFilter]);

const matrixPrevYearDataMap = useMemo(() => {
if (!timeConfig) return {};
const map = {};
allSalesData.forEach(d => { if (d.year === '2025' && (matrixMonthFilter === 'All' ? true : d.month === matrixMonthFilter)) { map[d.customer] = (map[d.customer] || 0) + d.weight; } });
return map;
}, [allSalesData, timeConfig, matrixMonthFilter]);

// --- PIVOT DATA FOR PRODUCTION INSIGHTS ---
const pivotData = useMemo(() => {
if (!matrixCurrentData.length) return null;
const custSet = new Set([...matrixCurrentData.map(d => d.customer), ...Object.keys(targetDataRaw)]);
const customers = Array.from(custSet).sort();
const allGrades = Array.from(new Set(matrixCurrentData.map(d => d.grade))).sort();
const grades = [...allGrades.filter(g => g?.startsWith('C')), ...allGrades.filter(g => g?.startsWith('K'))];
const table = {};
const prevTable = {};
const gradeTotals = { total: 0, medium: 0, liner: 0, prevTotal: 0 };

grades.forEach(g => gradeTotals[g] = 0);
customers.forEach(c => {
gradeTotals.prevTotal += matrixPrevYearDataMap[c] || 0;
const baseCustTarget = targetDataRaw[c] || 0;
const adjustedCustTarget = matrixMonthFilter === 'All' ? baseCustTarget * 12 : baseCustTarget;
table[c] = { 
  total: 0, prevTotal: matrixPrevYearDataMap[c] || 0, medium: 0, liner: 0, revenue: 0, target: adjustedCustTarget,
  widths: {}, totalRolls: 0, trips: 0 
};
prevTable[c] = { total: matrixPrevYearDataMap[c] || 0, revenue: 0 };
grades.forEach(g => table[c][g] = 0);
});
matrixCurrentData.forEach(d => {
if(table[d.customer]) {
table[d.customer][d.grade] += d.weight; table[d.customer].total += d.weight; table[d.customer].revenue += d.revenue;
if (d.grade?.startsWith('C')) { table[d.customer].medium += d.weight; gradeTotals.medium += d.weight; }
else { table[d.customer].liner += d.weight; gradeTotals.liner += d.weight; }
gradeTotals[d.grade] += d.weight; gradeTotals.total += d.weight;

// Capture Operation Data
if (d.width) table[d.customer].widths[d.width] = (table[d.customer].widths[d.width] || 0) + d.weight;
if (d.rolls) table[d.customer].totalRolls += d.rolls;
table[d.customer].trips += 1;
}
});

customers.forEach(c => {
table[c].yoyDiff = table[c].total - table[c].prevTotal;
table[c].yoyPct = table[c].prevTotal > 0 ? (table[c].yoyDiff / table[c].prevTotal) * 100 : (table[c].total > 0 ? 999.99 : 0);
table[c].achieve = table[c].target > 0 ? (table[c].total / table[c].target) * 100 : (table[c].total > 0 ? 999.99 : 0);
table[c].pctM = table[c].total > 0 ? (table[c].medium / table[c].total) * 100 : 0;
table[c].pctL = table[c].total > 0 ? (table[c].liner / table[c].total) * 100 : 0;

// Calculate main width and avg rolls
table[c].mainWidth = Object.keys(table[c].widths).sort((a,b) => table[c].widths[b] - table[c].widths[a])[0] || '-';
table[c].avgRolls = table[c].trips > 0 ? (table[c].totalRolls / table[c].trips).toFixed(0) : 0;
});

return { customers, grades, table, prevTable, gradeTotals, grandTotal: gradeTotals.total, grandPrevTotal: gradeTotals.prevTotal, grandRevenue: customers.reduce((s,c)=>s+table[c].revenue, 0) };
}, [matrixCurrentData, targetDataRaw, matrixPrevYearDataMap, matrixMonthFilter]);

// --- PRODUCTION HEATMAP DATA ---
const heatmapData = useMemo(() => {
if (!matrixCurrentData.length) return { matrix: [], widths: [], grades: [] };
const widths = Array.from(new Set(matrixCurrentData.map(d => d.width))).filter(Boolean).sort((a,b)=>a-b);
const baseGrades = Array.from(new Set(matrixCurrentData.map(d => getBaseGrade(d.grade)))).filter(Boolean).sort();
const map = {};
let maxVol = 0;
baseGrades.forEach(g => {
  map[g] = {};
  widths.forEach(w => map[g][w] = 0);
});
matrixCurrentData.forEach(d => {
  const g = getBaseGrade(d.grade);
  if (g && d.width && map[g]) {
    map[g][d.width] += d.weight;
    if (map[g][d.width] > maxVol) maxVol = map[g][d.width];
  }
});
return { matrix: map, widths, grades: baseGrades, maxVol };
}, [matrixCurrentData]);

const widthTrendData = useMemo(() => {
if (!matrixCurrentData.length) return [];
const map = {};
matrixCurrentData.forEach(d => {
    if (d.width && d.width > 0) {
    if (!map[d.width]) map[d.width] = { width: d.width, tons: 0, rolls: 0, grades: {} };
    map[d.width].tons += d.weight;
    map[d.width].rolls += d.rolls;
    
    // ดึงรหัสตัวอักษรของเกรดออกมาจัดกลุ่มย่อยในหน้ากว้างนั้นๆ
    const g = getBaseGrade(d.grade);
    map[d.width].grades[g] = (map[d.width].grades[g] || 0) + d.weight;
    }
});
return Object.values(map)
    .sort((a, b) => b.tons - a.tons)
    .slice(0, 15) // แสดง Top 15 หน้ากว้าง
    .map(item => ({
    ...item,
    label: `${item.width} mm (${(item.width / 25.4).toFixed(1)}")`
    }));
}, [matrixCurrentData]);

const estimatedVolume = useMemo(() => {
if (!pivotData || !timeConfig) return 0;
const daysInCurrentMonth = new Date(parseInt(timeConfig.currY), parseInt(timeConfig.currM), 0).getDate();
let passedDays = timeConfig.maxDay || 1;
if (matrixMonthFilter === 'All') {
    const pastDays = (parseInt(timeConfig.currM) - 1) * 30 + passedDays;
    return pastDays > 0 ? (pivotData.grandTotal / pastDays) * 365 : 0;
} else {
    if (matrixMonthFilter === timeConfig.currM) {
    return passedDays > 0 ? (pivotData.grandTotal / passedDays) * daysInCurrentMonth : 0;
    } else if (matrixMonthFilter < timeConfig.currM) {
    return pivotData.grandTotal;
    } else {
    return 0;
    }
}
}, [pivotData, timeConfig, matrixMonthFilter]);


const boxData = useMemo(() => {
if (!matrixCurrentData.length) return [];
const filteredSource = matrixCurrentData.filter(d => {
return (boxFilterCustomer === 'All' || d.customer === boxFilterCustomer) &&
(boxFilterGradeGroup === 'All' || d.grade?.startsWith(boxFilterGradeGroup)) &&
(boxFilterGrade === 'All' || d.grade === boxFilterGrade) &&
(boxSearchTerm === '' || d.customer?.toLowerCase().includes(boxSearchTerm.toLowerCase()));
});

const gradeSummaryObj = {};
filteredSource.forEach(d => {
// [UPDATE] ดึงรหัสตัวอักษรของเกรดออกมาได้แม่นยำขึ้น เช่น C110 จะได้ C, CA125 จะได้ CA ทำให้จัดกลุ่ม Box ถูกต้อง!
const displayKey = boxViewMode === 'Grade' ? getBaseGrade(d.grade) : d.grade;

if (!gradeSummaryObj[displayKey]) { 
  gradeSummaryObj[displayKey] = { grade: displayKey, volume: 0, revenue: 0, uGroupCusts: {}, freeCusts: {} }; 
}
gradeSummaryObj[displayKey].volume += d.weight;
gradeSummaryObj[displayKey].revenue += d.revenue;

if(d.weight > 0) {
  const isUGroup = U_GROUP_KEYS.some(k => d.customer?.toUpperCase().includes(k));
  if (isUGroup) {
    gradeSummaryObj[displayKey].uGroupCusts[d.customer] = (gradeSummaryObj[displayKey].uGroupCusts[d.customer] || 0) + d.weight;
  } else {
    gradeSummaryObj[displayKey].freeCusts[d.customer] = (gradeSummaryObj[displayKey].freeCusts[d.customer] || 0) + d.weight;
  }
}
});
return Object.values(gradeSummaryObj).sort((a,b) => b.volume - a.volume).map((item, index) => {
let topUName = '-', topUTons = 0;
Object.entries(item.uGroupCusts).forEach(([n, t]) => { if (t > topUTons) { topUTons = t; topUName = n; } });
let topFName = '-', topFTons = 0;
Object.entries(item.freeCusts).forEach(([n, t]) => { if (t > topFTons) { topFTons = t; topFName = n; } });

return { ...item, rank: index + 1, topUGroup: { name: topUName, tons: topUTons }, topFreeMkt: { name: topFName, tons: topFTons } };
});
}, [matrixCurrentData, boxFilterCustomer, boxFilterGradeGroup, boxFilterGrade, boxSearchTerm, boxViewMode]);

const kpis = useMemo(() => {
if (!pivotData) return { progress: 0, mRatio: 0, lRatio: 0 };
const total = pivotData.gradeTotals.medium + pivotData.gradeTotals.liner;
return { progress: (pivotData.grandTotal / currentTargetVolume) * 100, mRatio: total > 0 ? (pivotData.gradeTotals.medium / total) * 100 : 0, lRatio: total > 0 ? (pivotData.gradeTotals.liner / total) * 100 : 0 };
}, [pivotData, currentTargetVolume]);

const chartData = useMemo(() => {
if (!allSalesData.length) return { data: [], diff: 0, pct: 0 };
const checkFilter = (d) => {
return (chartFilterCustomer === 'All' || d.customer === chartFilterCustomer) &&
(chartFilterSearch === '' || d.customer?.toLowerCase().includes(chartFilterSearch.toLowerCase())) &&
(chartFilterGradeGroup === 'All' || d.grade?.startsWith(chartFilterGradeGroup)) &&
(chartFilterGrade === 'All' || d.grade === chartFilterGrade);
};

const filtered = allSalesData.filter(d => checkFilter(d));
const isAllMonth = chartMonthFilter === 'All';
const keys = isAllMonth ? ['01','02','03','04','05','06','07','08','09','10','11','12'] : Array.from({length: 31}, (_, i) => (i + 1).toString().padStart(2, '0'));
const grouped = {};
keys.forEach(k => { grouped[k] = { label: k, '2024': 0, '2025': 0, '2026': 0, m24:0, l24:0, m25:0, l25:0, m26:0, l26:0, rev24: 0, rev25: 0, rev26: 0 }; });

filtered.forEach(d => {
if (!isAllMonth && d.month !== chartMonthFilter) return;
const timeKey = isAllMonth ? d.month : d.day;
if (grouped[timeKey] && ['2024', '2025', '2026'].includes(d.year)) {
grouped[timeKey][d.year] += d.weight;
if (d.year === '2024') grouped[timeKey].rev24 += d.revenue;
if (d.year === '2025') grouped[timeKey].rev25 += d.revenue;
if (d.year === '2026') grouped[timeKey].rev26 += d.revenue;
if (d.grade?.startsWith('C')) {
if(d.year === '2024') grouped[timeKey].m24 += d.weight;
if(d.year === '2025') grouped[timeKey].m25 += d.weight;
if(d.year === '2026') grouped[timeKey].m26 += d.weight;
} else {
if(d.year === '2024') grouped[timeKey].l24 += d.weight;
if(d.year === '2025') grouped[timeKey].l25 += d.weight;
if(d.year === '2026') grouped[timeKey].l26 += d.weight;
}
}
});

let acc2024 = 0, acc2025 = 0, acc2026 = 0, accM24=0, accL24=0, accM25=0, accL25=0, accM26=0, accL26=0, accRev24=0, accRev25=0, accRev26=0, total26 = 0, total25 = 0;

const data = keys.map(k => {
const d = grouped[k];
acc2024 += d['2024']; acc2025 += d['2025']; acc2026 += d['2026'];
accM24 += d.m24; accL24 += d.l24; accM25 += d.m25; accL25 += d.l25; accM26 += d.m26; accL26 += d.l26;
accRev24 += d.rev24; accRev25 += d.rev25; accRev26 += d.rev26;
const isFuture2026 = isAllMonth ? k > timeConfig?.currM : (chartMonthFilter === timeConfig?.currM && k > timeConfig?.maxDay);
if (!isFuture2026) { total26 += d['2026']; total25 += d['2025']; }

return {
...d,
raw2026: isFuture2026 && isAllMonth ? null : d['2026'], rawRev26: isFuture2026 && isAllMonth ? null : d.rev26,
acc2024, acc2025, acc2026: isFuture2026 ? null : acc2026, accRev24, accRev25, accRev26: isFuture2026 ? null : accRev26,
rawM24: d.m24, rawL24: d.l24, rawM25: d.m25, rawL25: d.l25, rawM26: isFuture2026 ? null : d.m26, rawL26: isFuture2026 ? null : d.l26,
accM24, accL24, accM25, accL25, accM26: isFuture2026 ? null : accM26, accL26: isFuture2026 ? null : accL26,
mix24: d['2024'] > 0 ? `${((d.m24/d['2024'])*100).toFixed(0)}:${((d.l24/d['2024'])*100).toFixed(0)}` : '0:0',
mix25: d['2025'] > 0 ? `${((d.m25/d['2025'])*100).toFixed(0)}:${((d.l25/d['2025'])*100).toFixed(0)}` : '0:0',
mix26: d['2026'] > 0 ? `${((d.m26/d['2026'])*100).toFixed(0)}:${((d.l26/d['2026'])*100).toFixed(0)}` : '0:0',
accMix24: acc2024 > 0 ? `${((accM24/acc2024)*100).toFixed(0)}:${((accL24/acc2024)*100).toFixed(0)}` : '0:0',
accMix25: acc2025 > 0 ? `${((accM25/acc2025)*100).toFixed(0)}:${((accL25/acc2025)*100).toFixed(0)}` : '0:0',
accMix26: acc2026 > 0 ? `${((accM26/acc2026)*100).toFixed(0)}:${((accL26/acc2026)*100).toFixed(0)}` : '0:0',
};
});

return { data, diff: total26 - total25, pct: total25 > 0 ? ((total26 - total25)/total25)*100 : 0 };
}, [allSalesData, chartMonthFilter, chartFilterCustomer, chartFilterSearch, chartFilterGradeGroup, chartFilterGrade, timeConfig]);

const chartDataMoM = useMemo(() => {
if (!allSalesData.length) return [];
const checkFilter = (d) => {
return (chartFilterCustomer === 'All' || d.customer === chartFilterCustomer) &&
(chartFilterSearch === '' || d.customer?.toLowerCase().includes(chartFilterSearch.toLowerCase())) &&
(chartFilterGradeGroup === 'All' || d.grade?.startsWith(chartFilterGradeGroup)) &&
(chartFilterGrade === 'All' || d.grade === chartFilterGrade);
};

const filtered = allSalesData.filter(d => checkFilter(d));
const keys = ['01','02','03','04','05','06','07','08','09','10','11','12'];
const grouped = {};
keys.forEach(k => { grouped[k] = { label: k, '2024': 0, '2025': 0, '2026': 0, m24:0, l24:0, m25:0, l25:0, m26:0, l26:0, rev24: 0, rev25: 0, rev26: 0 }; });

filtered.forEach(d => {
const timeKey = d.month;
if (grouped[timeKey] && ['2024', '2025', '2026'].includes(d.year)) {
grouped[timeKey][d.year] += d.weight;
if (d.year === '2024') grouped[timeKey].rev24 += d.revenue;
if (d.year === '2025') grouped[timeKey].rev25 += d.revenue;
if (d.year === '2026') grouped[timeKey].rev26 += d.revenue;
if (d.grade?.startsWith('C')) {
if(d.year === '2024') grouped[timeKey].m24 += d.weight;
if(d.year === '2025') grouped[timeKey].m25 += d.weight;
if(d.year === '2026') grouped[timeKey].m26 += d.weight;
} else {
if(d.year === '2024') grouped[timeKey].l24 += d.weight;
if(d.year === '2025') grouped[timeKey].l25 += d.weight;
if(d.year === '2026') grouped[timeKey].l26 += d.weight;
}
}
});

return keys.map(k => {
const d = grouped[k];
const isFuture2026 = k > timeConfig?.currM;
return {
...d,
raw2026: isFuture2026 ? null : d['2026'], rawRev26: isFuture2026 ? null : d.rev26, rawM26: isFuture2026 ? null : d.m26, rawL26: isFuture2026 ? null : d.l26,
mix24: d['2024'] > 0 ? `${((d.m24/d['2024'])*100).toFixed(0)}:${((d.l24/d['2024'])*100).toFixed(0)}` : '0:0',
mix25: d['2025'] > 0 ? `${((d.m25/d['2025'])*100).toFixed(0)}:${((d.l25/d['2025'])*100).toFixed(0)}` : '0:0',
mix26: d['2026'] > 0 ? `${((d.m26/d['2026'])*100).toFixed(0)}:${((d.l26/d['2026'])*100).toFixed(0)}` : '0:0',
};
});
}, [allSalesData, chartFilterCustomer, chartFilterSearch, chartFilterGradeGroup, chartFilterGrade, timeConfig]);

const strategicInsight = useMemo(() => {
if (!pivotData) return null;
const uGroupCusts = pivotData.customers.filter(c => U_GROUP_KEYS.some(k => c.toUpperCase().includes(k)));
const freeCusts = pivotData.customers.filter(c => !U_GROUP_KEYS.some(k => c.toUpperCase().includes(k)));

const topUGroup = uGroupCusts.map(c => ({name: c, ...pivotData.table[c]})).sort((a,b)=>b.total - a.total).slice(0, 3);
const topFree = freeCusts.map(c => ({name: c, ...pivotData.table[c]})).sort((a,b)=>b.total - a.total).slice(0, 3);

return { topUGroup, topFree };
}, [pivotData]);

const chartGradeGroupList = useMemo(() => Array.from(new Set(allSalesData.map(d => getBaseGrade(d.grade)))).sort(), [allSalesData]);

const filteredCustomers = useMemo(() => {
if (!pivotData) return [];
return pivotData.customers.filter(c => {
const r = pivotData.table[c];
const ach = r.achieve;
return c?.toLowerCase().includes(searchTerm.toLowerCase()) &&
(filterStatus === 'All' || (filterStatus === 'Over' && ach >= 100 && ach !== 999.99) || (filterStatus === 'Near' && ach >= 80 && ach < 100) || (filterStatus === 'Under' && ach < 80));
}).sort((a, b) => {
const rA = pivotData.table[a], rB = pivotData.table[b]; let vA, vB;
if (sortConfig.key === 'customer') return sortConfig.direction === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
if (sortConfig.key === 'achieve') { vA = rA.achieve; vB = rB.achieve; }
else if (sortConfig.key === 'actual') { vA = rA.total; vB = rB.total; }
else if (sortConfig.key === 'ml_ratio') { vA = rA.pctM; vB = rB.pctM; }
else { vA = rA.revenue; vB = rB.revenue; }
return sortConfig.direction === 'asc' ? vA - vB : vB - vA;
});
}, [pivotData, searchTerm, filterStatus, sortConfig]);

const grandStats = pivotData ? {
tons: pivotData.grandTotal, target: currentTargetVolume, achieve: currentTargetVolume > 0 ? (pivotData.grandTotal / currentTargetVolume) * 100 : 0,
yoyDiff: pivotData.grandTotal - pivotData.grandPrevTotal, yoyPct: pivotData.grandPrevTotal > 0 ? ((pivotData.grandTotal - pivotData.grandPrevTotal) / pivotData.grandPrevTotal) * 100 : 0,
rev: pivotData.grandRevenue, avgRev: pivotData.grandTotal > 0 ? pivotData.grandRevenue / pivotData.grandTotal : 0,
medium: pivotData.gradeTotals.medium, liner: pivotData.gradeTotals.liner, pctM: pivotData.grandTotal > 0 ? (pivotData.gradeTotals.medium / pivotData.grandTotal) * 100 : 0, pctL: pivotData.grandTotal > 0 ? (pivotData.gradeTotals.liner / pivotData.grandTotal) * 100 : 0
} : null;

const corpVsOthers = useMemo(() => {
if (!matrixCurrentData || matrixCurrentData.length === 0) return null;
let corpTons = 0, corpM = 0, corpL = 0, othersTons = 0, othersM = 0, othersL = 0;

matrixCurrentData.forEach(d => {
const isTarget = U_GROUP_KEYS.some(k => d.customer?.toUpperCase().includes(k));
if (isTarget) { 
  corpTons += d.weight; 
  if(d.grade?.startsWith('C')) corpM += d.weight; else corpL += d.weight;
}
else { 
  othersTons += d.weight; 
  if(d.grade?.startsWith('C')) othersM += d.weight; else othersL += d.weight;
}
});

return { 
  corp: { tons: corpTons, pctM: corpTons > 0 ? (corpM/corpTons)*100 : 0, pctL: corpTons > 0 ? (corpL/corpTons)*100 : 0 }, 
  others: { tons: othersTons, pctM: othersTons > 0 ? (othersM/othersTons)*100 : 0, pctL: othersTons > 0 ? (othersL/othersTons)*100 : 0 }, 
  total: { tons: corpTons + othersTons } 
};
}, [matrixCurrentData]);

const logisticsPlanning = useMemo(() => {
if (!timeConfig || !allSalesData.length) return null;
const activeMonth = timeConfig.currM;
const currentMonthData2026 = allSalesData.filter(d => d.year === '2026' && d.month === activeMonth);
const currentMonthTons = currentMonthData2026.reduce((s, d) => s + d.weight, 0);
const remTons = Math.max(0, currentTargetVolume - currentMonthTons);
const remDays = Math.max(1, daysInMonth - timeConfig.maxDay);
const isEndOfMonth = remDays <= 5;
const bufferedTonsPerDay = (remTons / remDays) * (isEndOfMonth ? 1.2 : 1.0);
return {
currentMonthTons, remTons, remDays, tonsPerDay: remTons / remDays, isEndOfMonth, activeMonth,
trucks: [
{ name: 'รถพ่วง (36T)', icon: '🚛', capacity: 36, needed: Math.ceil(bufferedTonsPerDay / 36) },
{ name: 'เทรลเลอร์ (28-34T)', icon: '🚚', capacity: 31, needed: Math.ceil(bufferedTonsPerDay / 31) },
{ name: 'รถ 10 ล้อ (16-20T)', icon: '🚛', capacity: 18, needed: Math.ceil(bufferedTonsPerDay / 18) }
]
};
}, [allSalesData, currentTargetVolume, timeConfig]);

const chartCustomerList = useMemo(() => Array.from(new Set(allSalesData.map(d => d.customer))).sort(), [allSalesData]);

const gradeStyles = useMemo(() => {
const styles = {};
if (!pivotData) return styles;
pivotData.grades.forEach(g => {
if (g?.startsWith('C')) styles[g] = { header: 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100 border-blue-200 dark:border-blue-800', cell: 'bg-blue-50/20 dark:bg-blue-900/10' };
else styles[g] = { header: 'bg-teal-100 text-teal-900 dark:bg-teal-900 dark:text-teal-100 border-teal-200 dark:border-teal-800', cell: 'bg-teal-50/20 dark:bg-teal-900/10' };
});
return styles;
}, [pivotData]);

const containerStyle = useMemo(() => {
if (viewMode === 'phone') return { maxWidth: '430px', margin: '0 auto', borderRadius: '2.5rem', border: '8px solid #0f172a', height: '95vh', overflow: 'hidden' };
if (viewMode === 'tablet') return { maxWidth: '820px', margin: '0 auto', borderRadius: '1.5rem', border: '8px solid #0f172a', height: '95vh', overflow: 'hidden' };
return { maxWidth: '100%', borderRadius: '0', height: '100vh', overflow: 'hidden' };
}, [viewMode]);

if (!isDashboardStarted) {
return (
<div className={`min-h-screen flex flex-col items-center justify-center p-6 transition-colors ${theme === 'dark' ? 'bg-slate-950 text-slate-200' : 'bg-slate-900 text-slate-100'}`} style={{ fontFamily: presentationFont }}>
<div className={`p-8 rounded-2xl shadow-2xl max-w-lg w-full border text-center transition-colors ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-800 border-slate-700'}`}>
<div className="w-20 h-20 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-inner"><BarChart2 size={40} /></div>
<h1 className="text-3xl font-bold mb-2">UTP Daily Report</h1>
<p className="text-slate-400 text-sm mb-8 italic">"Interactive Pro - Mobile Friendly Edition"</p>
<button onClick={() => fetchGoogleSheets()} disabled={isLoading} className="w-full py-4 rounded-xl font-bold text-lg bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 transition-all text-white shadow-xl active:scale-95 flex justify-center items-center gap-2">
{isLoading ? <><RefreshCw className="animate-spin" /> กำลังดึงข้อมูล...</> : <><CloudDownload /> ดึงข้อมูลจาก Google Sheets</>}
</button>
{exportModalMessage && <p className="text-rose-500 mt-4 text-sm font-bold">{exportModalMessage}</p>}
</div>
</div>
);
}

return (
<div className={`${theme === 'dark' ? 'dark' : ''} min-h-screen bg-slate-200 dark:bg-slate-900 md:p-4 transition-colors duration-300 flex items-center justify-center`}>
<div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 relative w-full shadow-2xl flex flex-col" style={{ ...containerStyle, fontFamily: presentationFont }}>
{exportModalMessage && (
<div className="absolute inset-0 z-[200] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
<div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 max-w-md w-full border border-slate-100 dark:border-slate-800">
<div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center mb-4"><AlertCircle size={24} /></div>
<h3 className="text-lg font-black text-slate-800 dark:text-white mb-2">ข้อความจากระบบ</h3>
<p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed mb-6">{exportModalMessage}</p>
<button onClick={() => setExportModalMessage('')} className="w-full py-3 bg-slate-900 dark:bg-slate-700 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">เข้าใจแล้ว ลุยต่อ!</button>
</div>
</div>
)}

{/* --- Header --- */}
<div className="flex-none p-2 md:p-3">
<div className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-slate-900 p-2 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 gap-2 relative z-50">
<h1 className="text-xs font-bold flex items-center gap-2 text-slate-900 dark:text-white"><div className="p-1.5 bg-blue-600 rounded-lg text-white shadow-sm"><BarChart2 size={14} /></div>UTP Daily Report | Cloud Sync Pro</h1>
<div className="flex flex-wrap gap-2 items-center">
<div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 mr-2">
{['phone', 'tablet', 'pc'].map(m => (
<button key={m} onClick={() => setViewMode(m)} className={`p-1 rounded-md transition-all ${viewMode === m ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
{m === 'phone' ? <Smartphone size={12}/> : m === 'tablet' ? <Tablet size={12}/> : <Monitor size={12}/>}
</button>
))}
</div>

<div className="flex items-center gap-1.5 mr-2 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full border border-slate-200 dark:border-slate-700">
<Sun size={12} className="text-amber-500"/>
<button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className={`w-9 h-4 rounded-full relative transition-colors duration-300 ease-in-out shadow-inner ${theme === 'dark' ? 'bg-emerald-500' : 'bg-slate-300'}`}>
<div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-[1px] transition-transform duration-300 ease-in-out shadow-sm ${theme === 'dark' ? 'translate-x-[20px]' : 'translate-x-[2px]'}`}></div>
</button>
<Moon size={12} className="text-blue-500"/>
</div>
{chartData?.diff !== undefined && (
<div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border ${chartData.diff >= 0 ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800'}`}>
{chartData.diff >= 0 ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} YoY DIFF: {chartData.diff.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T ({chartData.pct.toFixed(2)}%)
</div>
)}
<button onClick={() => fetchGoogleSheets()} disabled={isLoading} className="bg-indigo-600 text-white py-1 px-3 rounded-lg text-[10px] font-bold hover:bg-indigo-500 disabled:bg-indigo-400 transition-all flex items-center gap-1.5">{isLoading ? <RefreshCw size={12} className="animate-spin"/> : <CloudDownload size={12}/>} อัปเดต (Sync)</button>
<button onClick={() => setExportModalMessage('ระบบพร้อมถ่ายภาพหน้าจอเป็น JPG เมื่อรันบนเซิร์ฟเวอร์จริง')} className="bg-emerald-600 text-white py-1 px-3 rounded-lg text-[10px] font-bold hover:bg-emerald-500 transition-all flex items-center gap-1.5"><Camera size={12}/> แคปหน้าจอ</button>
<button onClick={clearSession} className="bg-rose-600 text-white py-1 px-3 rounded-lg text-[10px] font-bold hover:bg-rose-500 transition-all flex items-center gap-1.5"><RotateCcw size={12}/> ล้างค่า</button>
</div>
</div>
</div>

{/* --- Main Content (Scrollable) --- */}
<main className="flex-1 overflow-y-auto px-2 md:px-3 pb-24 relative z-0">
{/* View: SUMMARY */}
{activeTab === 'summary' && (
<div className="space-y-3 animate-in fade-in duration-300">
<div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm">
    <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-0.5 tracking-wider">Volume YTD (เดือน {matrixMonthFilter === 'All' ? '1-12' : matrixMonthFilter})</p>
    <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">{(pivotData?.grandTotal || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} <span className="text-[10px] text-slate-300 dark:text-slate-600">/ {currentTargetVolume.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T</span></h2>
    <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-1.5 overflow-hidden"><div className="h-full bg-blue-600 rounded-full" style={{width: `${Math.min(((pivotData?.grandTotal || 0) / currentTargetVolume) * 100 || 0, 100)}%`}}></div></div>
    <div className="mt-2 flex justify-between items-center text-[9px] font-bold border-t border-slate-100 dark:border-slate-800 pt-1.5">
        <span className="text-slate-400 uppercase">Estimate (สิ้นเดือน/ปี):</span>
        <span className="text-blue-500">{estimatedVolume.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T</span>
    </div>
</div>
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm"><p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-0.5 tracking-wider">Mix (M:L)</p><h2 className="text-lg font-black text-slate-800 dark:text-slate-100">{kpis.mRatio.toFixed(1)}% : {kpis.lRatio.toFixed(1)}%</h2></div>
<div className="bg-slate-900 dark:bg-slate-800 rounded-xl p-3 text-white shadow-lg relative border dark:border-slate-700"><p className="text-[9px] font-bold opacity-60 uppercase mb-0.5 tracking-wider">Revenue (Matrix Value)</p><h2 className="text-lg font-black">฿{(pivotData?.grandRevenue/1000000 || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} M</h2><div className="absolute top-0 right-0 p-1.5 opacity-10"><DollarSign size={35}/></div></div>
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm"><p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-0.5 tracking-wider">Avg Price / Ton</p><h2 className="text-lg font-black text-emerald-600 dark:text-emerald-400">฿{grandStats?.avgRev?.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) || 0}</h2></div>
</div>

{corpVsOthers && (
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm relative overflow-hidden mb-3">
  <div className="flex items-center justify-between mb-3 relative z-10">
    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black uppercase text-[10px] tracking-widest"><Activity size={14}/> U-Group</div>
    <div className="bg-slate-900 dark:bg-slate-800 px-3 py-1 rounded-full text-white text-[10px] font-black flex items-center gap-1.5 border border-slate-700"><Swords size={12} className="text-amber-500"/> VS</div>
    <div className="flex items-center gap-2 text-orange-500 font-black uppercase text-[10px] tracking-widest">Free Market <User size={14}/></div>
  </div>
  
  <div className="flex justify-between items-end mb-3 relative z-10">
    <div>
      <h2 className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{corpVsOthers.corp.tons.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} <span className="text-[12px] text-slate-400">T</span></h2>
      <p className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">M:L Ratio {corpVsOthers.corp.pctM.toFixed(0)}:{corpVsOthers.corp.pctL.toFixed(0)}</p>
    </div>
    <div className="text-right">
      <h2 className="text-2xl font-black text-orange-500">{corpVsOthers.others.tons.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} <span className="text-[12px] text-slate-400">T</span></h2>
      <p className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">M:L Ratio {corpVsOthers.others.pctM.toFixed(0)}:{corpVsOthers.others.pctL.toFixed(0)}</p>
    </div>
  </div>

  <div className="w-full flex h-6 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner border border-slate-200 dark:border-slate-700 relative z-10">
    <div style={{width: `${(corpVsOthers.corp.tons / corpVsOthers.total.tons) * 100 || 0}%`}} className="bg-indigo-500 h-full flex items-center pl-3 text-[10px] text-white font-black transition-all">U-GROUP {((corpVsOthers.corp.tons / corpVsOthers.total.tons) * 100 || 0).toFixed(1)}%</div>
    <div style={{width: `${(corpVsOthers.others.tons / corpVsOthers.total.tons) * 100 || 0}%`}} className="bg-orange-500 h-full flex items-center justify-end pr-3 text-[10px] text-white font-black transition-all">{((corpVsOthers.others.tons / corpVsOthers.total.tons) * 100 || 0).toFixed(1)}% FREE MKT</div>
  </div>
</div>
)}

{/* --- Trend Filters --- */}
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative z-0 mb-3">
<div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-800 pb-2 gap-2">
<div className="flex items-center gap-2 text-blue-600 dark:text-blue-400"><Filter size={14} /><span className="text-[10px] font-bold uppercase tracking-widest">Trend Analytics Filter & Visibility</span></div>
<div className="flex flex-wrap items-center gap-3">
<div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-2 py-1">
<Calendar size={12} className="text-blue-600 dark:text-blue-400" />
<span className="text-[9px] font-bold text-blue-700 dark:text-blue-300 uppercase">เลือกเดือนกราฟ:</span>
<select value={chartMonthFilter} onChange={(e) => setChartMonthFilter(e.target.value)} className="text-[10px] font-black bg-transparent outline-none text-blue-700 dark:text-blue-300 cursor-pointer">
<option value="All">All Months (12 M)</option>
{['01','02','03','04','05','06','07','08','09','10','11','12'].map(m => <option key={m} value={m}>Month {m}</option>)}
</select>
</div>
<div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-slate-700 pl-3">
<button onClick={() => setShowYear(p => ({...p, '2024': !p['2024']}))} className={`px-2 py-1 rounded text-[9px] font-black transition-all ${showYear['2024'] ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>2024</button>
<button onClick={() => setShowYear(p => ({...p, '2025': !p['2025']}))} className={`px-2 py-1 rounded text-[9px] font-black transition-all ${showYear['2025'] ? 'bg-orange-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>2025</button>
<button onClick={() => setShowYear(p => ({...p, '2026': !p['2026']}))} className={`px-2 py-1 rounded text-[9px] font-black transition-all ${showYear['2026'] ? 'bg-blue-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>YTD</button>
</div>
<button onClick={() => { setChartFilterCustomer('All'); setChartFilterSearch(''); setChartFilterGradeGroup('All'); setChartFilterGrade('All'); setChartMonthFilter(currentMonthStr); }} className="flex items-center gap-1 px-2 py-1 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-800 rounded-lg text-[9px] font-bold hover:bg-rose-100 transition-all ml-1"><RotateCcw size={10}/> RESET</button>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 relative z-10">
<div className="flex flex-col gap-1"><span className="text-[9px] font-bold text-slate-400 uppercase ml-1">Customer</span><select value={chartFilterCustomer} onChange={(e) => setChartFilterCustomer(e.target.value)} className="text-[11px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none text-slate-700 dark:text-slate-300"><option value="All">All Customer</option>{chartCustomerList.map(name => (<option key={name} value={name}>{name}</option>))}</select></div>
<div className="flex flex-col gap-1"><span className="text-[9px] font-bold text-slate-400 uppercase ml-1">Search</span><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} /><input type="text" placeholder="Search..." value={chartFilterSearch} onChange={(e) => setChartFilterSearch(e.target.value)} className="w-full text-[11px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-2 outline-none text-slate-700 dark:text-slate-300"/></div></div>
<div className="flex flex-col gap-1"><span className="text-[9px] font-bold text-slate-400 uppercase ml-1">Grade Group</span><select value={chartFilterGradeGroup} onChange={(e) => {setChartFilterGradeGroup(e.target.value); setChartFilterGrade('All');}} className="text-[11px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none text-slate-700 dark:text-slate-300"><option value="All">All Groups</option>{chartGradeGroupList.map(prefix => (<option key={prefix} value={prefix}>{prefix}</option>))}</select></div>
<div className="flex flex-col gap-1"><span className="text-[9px] font-bold text-slate-400 uppercase ml-1">Specific Grade</span><select value={chartFilterGrade} onChange={(e) => setChartFilterGrade(e.target.value)} className="text-[11px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none text-slate-700 dark:text-slate-300"><option value="All">All Grades</option>{pivotData?.grades?.filter(g => chartFilterGradeGroup === 'All' || g?.startsWith(chartFilterGradeGroup)).map(g => (<option key={g} value={g}>{g}</option>))}</select></div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative">
<div className="flex justify-between items-start mb-4 relative z-10">
<div className="flex flex-col gap-1">
<h3 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2"><TrendingUp size={14}/> Cumulative Trend YTD</h3>
<p className="text-[9px] font-bold text-slate-400">กำลังแสดง: <span className="text-blue-500">{chartFilterCustomer}</span> : <span className="text-emerald-500">{chartFilterGradeGroup}</span> : <span className="text-amber-500">{chartFilterGrade}</span></p>
</div>
</div>
<div className="h-[200px] w-full">
<ResponsiveContainer width="100%" height="100%">
<AreaChart data={chartData?.data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} onClick={(state) => { if (state && state.activeLabel) setSelectedDayTrend1(state.activeLabel); }}>
<CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#334155' : '#f1f5f9'} />
<XAxis dataKey="label" tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} />
<YAxis tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} />
<Tooltip content={<CustomTooltip />} allowEscapeViewBox={{ x: false, y: true }} wrapperStyle={{ zIndex: 1000 }} isAnimationActive={false}/>
{showYear['2024'] && <Area type="monotone" name="2024" dataKey="acc2024" stroke="#10b981" strokeDasharray="5 5" fill="none" connectNulls={true} isAnimationActive={false} />}
{showYear['2025'] && <Area type="monotone" name="2025" dataKey="acc2025" stroke="#F97316" strokeDasharray="3 3" fill="none" connectNulls={true} isAnimationActive={false} />}
{showYear['2026'] && <Area type="monotone" name="2026 (YTD)" dataKey="acc2026" stroke="#2563eb" strokeWidth={3} fillOpacity={0.08} fill="#2563eb" connectNulls={true} isAnimationActive={false} />}
</AreaChart>
</ResponsiveContainer>
</div>
<div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
<div className="flex items-center gap-2 mb-2">
<span className="text-[10px] font-bold text-slate-500 uppercase">เลือกดูข้อมูลวันที่:</span>
<select value={selectedDayTrend1} onChange={(e) => setSelectedDayTrend1(e.target.value)} className="text-xs font-black bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 outline-none text-slate-700 dark:text-slate-300">
{chartData?.data?.map(d => <option key={d.label} value={d.label}>{d.label}</option>)}
</select>
</div>
<InsightPanel dataObj={chartData?.data?.find(d => d.label === selectedDayTrend1)} showYear={showYear} isCumulative={true} isMoM={false} />
</div>
</div>

<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative">
<div className="flex justify-between items-start mb-4 relative z-10">
<div className="flex flex-col gap-1">
<h3 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2"><Activity size={14}/> Daily YoY Momentum</h3>
<p className="text-[9px] font-bold text-slate-400">กำลังแสดง: <span className="text-blue-500">{chartFilterCustomer}</span> : <span className="text-emerald-500">{chartFilterGradeGroup}</span> : <span className="text-amber-500">{chartFilterGrade}</span></p>
</div>
</div>
<div className="h-[200px] w-full">
<ResponsiveContainer width="100%" height="100%">
<LineChart data={chartData?.data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} onClick={(state) => { if (state && state.activeLabel) setSelectedDayTrend2(state.activeLabel); }}>
<CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#334155' : '#f1f5f9'} />
<XAxis dataKey="label" tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} />
<YAxis tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} />
<Tooltip content={<CustomTooltip />} allowEscapeViewBox={{ x: false, y: true }} wrapperStyle={{ zIndex: 1000 }} isAnimationActive={false}/>
{showYear['2024'] && <Line type="monotone" name="2024" dataKey="2024" stroke="#10b981" strokeDasharray="3 3" dot={false} isAnimationActive={false} />}
{showYear['2025'] && <Line type="monotone" name="2025" dataKey="2025" stroke="#F97316" strokeDasharray="3 3" dot={false} isAnimationActive={false} />}
{showYear['2026'] && <Line type="monotone" name="2026 (Daily)" dataKey="raw2026" stroke="#2563eb" strokeWidth={3} dot={{r: 2, fill: '#2563eb'}} isAnimationActive={false} />}
</LineChart>
</ResponsiveContainer>
</div>
<div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
<div className="flex items-center gap-2 mb-2">
<span className="text-[10px] font-bold text-slate-500 uppercase">เลือกดูข้อมูลวันที่:</span>
<select value={selectedDayTrend2} onChange={(e) => setSelectedDayTrend2(e.target.value)} className="text-xs font-black bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 outline-none text-slate-700 dark:text-slate-300">
{chartData?.data?.map(d => <option key={d.label} value={d.label}>{d.label}</option>)}
</select>
</div>
<InsightPanel dataObj={chartData?.data?.find(d => d.label === selectedDayTrend2)} showYear={showYear} isCumulative={false} isMoM={false} />
</div>
</div>
</div>

<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative mb-3">
<div className="flex justify-between items-start mb-4 relative z-10">
<div className="flex flex-col gap-1">
<h3 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2"><BarChart2 size={14}/> Historical MoM Trend (Jan - Dec)</h3>
</div>
</div>
<div className="h-[200px] w-full">
<ResponsiveContainer width="100%" height="100%">
<LineChart data={chartDataMoM} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} onClick={(state) => { if (state && state.activeLabel) setSelectedMonthMom(state.activeLabel); }}>
<CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#334155' : '#f1f5f9'} />
<XAxis dataKey="label" tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} />
<YAxis tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} />
<Tooltip content={<CustomTooltip />} allowEscapeViewBox={{ x: false, y: true }} wrapperStyle={{ zIndex: 1000 }} isAnimationActive={false}/>
{showYear['2024'] && <Line type="monotone" name="2024" dataKey="2024" stroke="#10b981" strokeDasharray="3 3" dot={false} isAnimationActive={false}/>}
{showYear['2025'] && <Line type="monotone" name="2025" dataKey="2025" stroke="#f97316" strokeDasharray="3 3" dot={false} isAnimationActive={false}/>}
{showYear['2026'] && <Line type="monotone" name="2026 (Monthly)" dataKey="raw2026" stroke="#3b82f6" strokeWidth={3} dot={{r: 2, fill: '#3b82f6'}} isAnimationActive={false}/>}
</LineChart>
</ResponsiveContainer>
</div>
<div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
<div className="flex items-center gap-2 mb-2">
<span className="text-[10px] font-bold text-slate-500 uppercase">เลือกดูข้อมูลเดือน:</span>
<select value={selectedMonthMom} onChange={(e) => setSelectedMonthMom(e.target.value)} className="text-xs font-black bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 outline-none text-slate-700 dark:text-slate-300">
{chartDataMoM?.map(d => <option key={d.label} value={d.label}>Month {d.label}</option>)}
</select>
</div>
<InsightPanel dataObj={chartDataMoM?.find(d => d.label === selectedMonthMom)} showYear={showYear} isCumulative={false} isMoM={true} />
</div>
</div>

<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative mb-3">
<h3 className="text-[10px] font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-widest mb-3 border-b border-slate-100 dark:border-slate-800 pb-2"><Trophy size={14} className="text-amber-500 fill-amber-500"/> Top by Volume Accounts (Top 3)</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
    <div className="bg-indigo-100 dark:bg-indigo-900/40 p-2 border-b border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300 font-black text-[10px] tracking-widest text-center">U-GROUP TOP 3</div>
    <table className="w-full text-left text-[10px]">
      <tbody>
      {strategicInsight?.topUGroup?.map((r, idx) => (
      <tr key={idx} className="border-b dark:border-slate-700 last:border-0 hover:bg-white dark:hover:bg-slate-800">
        <td className="p-2 font-black text-slate-400 text-center w-8">#{idx+1}</td>
        <td className="p-2 font-bold text-slate-800 dark:text-slate-200 truncate max-w-[120px]">{r.name}</td>
        <td className="p-2 text-right">
          <div className="font-black text-indigo-600 dark:text-indigo-400">{r.total?.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) || 0} T</div>
          <div className="text-[8px] text-slate-400">M:L {r.pctM?.toFixed(0)}:{r.pctL?.toFixed(0)}</div>
        </td>
      </tr>
      ))}
      </tbody>
    </table>
  </div>
  
  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
    <div className="bg-orange-100 dark:bg-orange-900/40 p-2 border-b border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-300 font-black text-[10px] tracking-widest text-center">FREE MARKET TOP 3</div>
    <table className="w-full text-left text-[10px]">
      <tbody>
      {strategicInsight?.topFree?.map((r, idx) => (
      <tr key={idx} className="border-b dark:border-slate-700 last:border-0 hover:bg-white dark:hover:bg-slate-800">
        <td className="p-2 font-black text-slate-400 text-center w-8">#{idx+1}</td>
        <td className="p-2 font-bold text-slate-800 dark:text-slate-200 truncate max-w-[120px]">{r.name}</td>
        <td className="p-2 text-right">
          <div className="font-black text-orange-600 dark:text-orange-400">{r.total?.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) || 0} T</div>
          <div className="text-[8px] text-slate-400">M:L {r.pctM?.toFixed(0)}:{r.pctL?.toFixed(0)}</div>
        </td>
      </tr>
      ))}
      </tbody>
    </table>
  </div>
</div>
</div>
</div>
)}

{/* View: MATRIX */}
{activeTab === 'matrix' && (
<div className="space-y-4 animate-in fade-in duration-300">
<SegmentedControl
value={matrixMode}
onChange={setMatrixMode}
options={[{label: 'Card View', value: 'Cards'}, {label: 'Full Table', value: 'Table'}]}
/>
<div className="relative">
<Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
<input type="text" placeholder="ค้นหาชื่อลูกค้า (Clean Name)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-3 rounded-xl bg-white dark:bg-[#1C1C1E] border border-slate-200 dark:border-slate-800 text-sm font-bold shadow-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white transition-all"/>
</div>

{matrixMode === 'Cards' && (
<div className="space-y-3">
{filteredCustomers.map((c) => {
const r = pivotData.table[c];
const isExpanded = expandedCard === c;
const remainingTons = r.target - r.total;
return (
<div key={c} onClick={() => setExpandedCard(isExpanded ? null : c)} className="bg-white dark:bg-[#1C1C1E] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden cursor-pointer transition-all active:scale-[0.98]">
<div className="p-4 flex flex-col gap-3">
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 bg-blue-50 dark:bg-[#2C2C2E] rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 font-black text-sm">{c.substring(0,2)}</div>
<div>
<p className="font-black text-slate-800 dark:text-white text-base truncate max-w-[140px] md:max-w-xs">{c}</p>
<p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">M:L Ratio {r.pctM.toFixed(0)}:{r.pctL.toFixed(0)}</p>
</div>
</div>
{isExpanded ? <ChevronUp size={14} className="text-slate-400"/> : <ChevronDown size={14} className="text-slate-400"/>}
</div>
{/* Target / Actual / Remaining Data on Collapsed state */}
<div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-black/20 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
<div className="text-center border-r border-slate-200 dark:border-slate-700">
<p className="text-[9px] text-slate-400 uppercase font-bold mb-0.5">Target</p>
<p className="text-xs font-black text-slate-700 dark:text-slate-300">{r.target.toLocaleString(undefined, {maximumFractionDigits:0})} T</p>
</div>
<div className="text-center border-r border-slate-200 dark:border-slate-700">
<p className="text-[9px] text-slate-400 uppercase font-bold mb-0.5">ขายแล้ว</p>
<p className="text-xs font-black text-blue-600">{r.total.toLocaleString(undefined, {maximumFractionDigits:0})} T</p>
</div>
<div className="text-center">
<p className="text-[9px] text-slate-400 uppercase font-bold mb-0.5">ขาดอีก</p>
<p className={`text-xs font-black ${remainingTons > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
{remainingTons > 0 ? remainingTons.toLocaleString(undefined, {maximumFractionDigits:0}) + ' T' : 'Achieved'}
</p>
</div>
</div>
</div>
{isExpanded && (
<div className="px-4 pb-4 pt-0 bg-white dark:bg-[#1C1C1E]">
<div className="grid grid-cols-2 gap-3 mb-3 pt-3 border-t border-slate-100 dark:border-slate-800">
<div className="bg-slate-50 dark:bg-[#2C2C2E] p-2 rounded-lg border border-slate-100 dark:border-slate-700">
<p className="text-[9px] text-slate-400 uppercase font-bold">Revenue</p>
<p className="text-xs font-black text-emerald-500">฿{(r.revenue/1e6).toFixed(2)}M</p>
</div>
<div className="bg-slate-50 dark:bg-[#2C2C2E] p-2 rounded-lg border border-slate-100 dark:border-slate-700">
<p className="text-[9px] text-slate-400 uppercase font-bold">% Achieve</p>
<p className={`text-xs font-black ${r.achieve >= 100 ? 'text-emerald-500' : 'text-rose-500'}`}>{r.achieve === 999.99 ? 'NEW' : `${r.achieve.toFixed(1)}%`}</p>
</div>
<div className="bg-slate-50 dark:bg-[#2C2C2E] p-2 rounded-lg border border-slate-100 dark:border-slate-700">
<p className="text-[9px] text-slate-400 uppercase font-bold">Diff YoY (Tons)</p>
<p className={`text-xs font-black ${(r.yoyDiff) >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>{(r.yoyDiff) > 0 ? '+' : ''}{(r.yoyDiff).toLocaleString(undefined, {maximumFractionDigits:0})} T</p>
</div>
<div className="bg-slate-50 dark:bg-[#2C2C2E] p-2 rounded-lg border border-slate-100 dark:border-slate-700">
<p className="text-[9px] text-slate-400 uppercase font-bold">Diff YoY (Rev)</p>
<p className={`text-xs font-black ${(r.revenue - pivotData.prevTable[c].revenue) >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>{(r.revenue - pivotData.prevTable[c].revenue) > 0 ? '+' : ''}฿{((r.revenue - pivotData.prevTable[c].revenue)/1e6).toFixed(1)}M</p>
</div>
</div>

{/* --- OPERATION INSIGHTS IN CUSTOMER CARD --- */}
<div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg p-2.5 mb-3">
  <p className="text-[9px] text-blue-600 dark:text-blue-400 uppercase font-bold mb-1.5 flex items-center gap-1"><Settings size={10}/> Operation Insight</p>
  <div className="grid grid-cols-2 gap-2">
    <div>
      <p className="text-[8px] text-slate-500 dark:text-slate-400">หน้ากว้างหลักที่สั่ง (Main Width)</p>
      <p className="text-[11px] font-black text-blue-700 dark:text-blue-300 mt-0.5">
        {r.mainWidth !== '-' ? `${r.mainWidth} mm (${(r.mainWidth / 25.4).toFixed(1)}")` : '-'}
      </p>
    </div>
    <div>
      <p className="text-[8px] text-slate-500 dark:text-slate-400">สั่งเฉลี่ย (Avg. Rolls / Order)</p>
      <p className="text-[11px] font-black text-indigo-600 dark:text-indigo-400 mt-0.5">{r.avgRolls} ม้วน</p>
    </div>
  </div>
</div>

<div>
<p className="text-[9px] text-slate-400 uppercase font-bold mb-1">Top Grades</p>
<div className="flex flex-wrap gap-1">
{Object.keys(r).filter(k => pivotData.grades.includes(k) && r[k] > 0).sort((a,b) => r[b]-r[a]).slice(0,4).map(g => (
<span key={g} className="text-[9px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-bold">{g}: {r[g].toLocaleString(undefined, {maximumFractionDigits:0})}</span>
))}
</div>
</div>
</div>
)}
</div>
)
})}
</div>
)}

{matrixMode === 'Table' && (
<div ref={matrixRef} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg flex flex-col relative z-0">
<div className="p-3 bg-slate-50 dark:bg-slate-800 border-b dark:border-slate-700 flex flex-wrap gap-2 items-center justify-between rounded-t-xl">
<div className="flex items-center gap-3"><h2 className="text-[10px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">Master Matrix</h2></div>
<div className="flex flex-wrap gap-2 items-center">
<div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg px-2 py-1"><Calendar size={12} className="text-indigo-600 dark:text-indigo-400"/><select value={matrixMonthFilter} onChange={(e) => setMatrixMonthFilter(e.target.value)} className="text-[10px] font-black bg-transparent outline-none text-indigo-700 dark:text-indigo-300 cursor-pointer"><option value="All">All Months</option><option value="01">JAN</option><option value="02">FEB</option><option value="03">MAR</option><option value="04">APR</option><option value="05">MAY</option><option value="06">JUN</option><option value="07">JUL</option><option value="08">AUG</option><option value="09">SEP</option><option value="10">OCT</option><option value="11">NOV</option><option value="12">DEC</option></select></div>
<div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1"><ArrowUp size={12} className="text-slate-400"/><select value={sortConfig.key} onChange={(e) => setSortConfig(prev => ({ ...prev, key: e.target.value }))} className="text-[10px] font-bold bg-transparent outline-none cursor-pointer text-slate-700 dark:text-slate-300"><option value="customer">Alphabet</option><option value="achieve">%ACH</option><option value="actual">ACTUAL</option><option value="ml_ratio">%M:L</option><option value="revenue">REVENUE</option></select><button onClick={() => { setSortConfig(p => ({ ...p, direction: p.direction === 'asc' ? 'desc' : 'asc' })); }} className="ml-1 p-0.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-700 dark:text-slate-300">{sortConfig.direction === 'asc' ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}</button></div>
<select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="text-[10px] font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-slate-700 dark:text-slate-300"><option value="All">All Status</option><option value="Over">100%+</option><option value="Near">80-99%</option><option value="Under">&lt;80%</option></select>
</div>
</div>
<div className="overflow-x-auto relative z-10 w-full" style={{ maxHeight: '60vh' }}>
<table className="w-full text-[10px] text-right border-collapse whitespace-nowrap min-w-full">
<thead className="sticky top-0 z-20">
{grandStats && (
<tr className="bg-slate-900 dark:bg-slate-950 text-white shadow-xl border-b-2 border-slate-950 dark:border-slate-800 z-30 font-bold">
<td className="p-2 text-left border-r dark:border-slate-800 sticky left-0 bg-slate-900 dark:bg-slate-950 z-40 uppercase tracking-widest text-blue-400">Grand Total</td>
<td className="p-1.5 border-r dark:border-slate-800 text-blue-300 font-black">TGT: {grandStats.target.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-amber-400 font-black">ACT: {grandStats.tons.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className={`p-1.5 border-r dark:border-slate-800 ${grandStats.yoyDiff > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{grandStats.yoyDiff > 0 ? '+' : ''}{grandStats.yoyDiff.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className={`p-1.5 border-r dark:border-slate-800 ${grandStats.yoyPct > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{grandStats.yoyPct > 0 ? '+' : ''}{grandStats.yoyPct.toFixed(2)}%</td>
<td className="p-1.5 border-r dark:border-slate-800 text-emerald-400 font-black">{(grandStats.achieve || 0).toFixed(2)}%</td>
<td className="p-1.5 border-r dark:border-slate-800 text-emerald-200">฿{grandStats.rev.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-blue-100 italic">฿{grandStats.avgRev.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-blue-100">{grandStats.medium.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-cyan-100">{grandStats.liner.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-slate-300">{grandStats.pctM.toFixed(1)}%</td><td className="p-1.5 border-r dark:border-slate-800 text-slate-300">{grandStats.pctL.toFixed(1)}%</td>
{pivotData?.grades?.map(g => (<td key={g} className="p-1.5 border-r dark:border-slate-800 opacity-50 italic">{(pivotData.gradeTotals?.[g] || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>))}
</tr>
)}
<tr className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-tight shadow-sm">
<th className="p-2 text-left sticky left-0 bg-slate-200 dark:bg-slate-800 border-r dark:border-slate-700 min-w-[140px] z-20 shadow-md">Customer Name</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-200">Target</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-slate-100 font-black">Actual</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-orange-100 dark:bg-orange-900/50 text-orange-900 dark:text-orange-200">YoY (T)</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-orange-50 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300">YoY %</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-200">% Ach.</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-900 dark:text-indigo-200">Revenue</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 italic">Avg Price</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300">M (T)</th>
<th className="p-1.5 border-r dark:border-slate-700 bg-teal-50 dark:bg-teal-900/20 text-teal-800 dark:text-teal-300">L (T)</th>
<th className="p-1.5 border-r dark:border-slate-700 text-slate-400">% M</th><th className="p-1.5 border-r dark:border-slate-700 text-slate-400">% L</th>
{pivotData?.grades?.map(g => (<th key={g} className={`p-1.5 border-r dark:border-slate-700 ${gradeStyles[g]?.header || ''}`}>{g}</th>))}
</tr>
</thead>
<tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
{filteredCustomers.map(c => {
const r = pivotData?.table[c];
if (!r) return null;
const ach = r.achieve;
return (
<tr key={c} className="hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition-colors group">
<td className="p-2 text-left sticky left-0 bg-white dark:bg-slate-900 border-r dark:border-slate-800 font-bold text-slate-900 dark:text-slate-200 group-hover:bg-slate-50 dark:group-hover:bg-slate-800 transition-all truncate max-w-[140px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] z-10">{c}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-blue-700 dark:text-blue-400 bg-blue-50/20 dark:bg-blue-900/10">{r.target.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 font-black text-slate-900 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-800/50">{r.total.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className={`p-1.5 border-r dark:border-slate-800 font-bold ${r.yoyDiff > 0 ? 'text-emerald-600 dark:text-emerald-400' : (r.yoyDiff < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400')}`}>{r.yoyDiff > 0 ? '+' : ''}{r.yoyDiff !== 0 ? r.yoyDiff.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) : '-'}</td>
<td className={`p-1.5 border-r dark:border-slate-800 font-bold ${r.yoyPct > 0 ? 'text-emerald-600 dark:text-emerald-400' : (r.yoyPct < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400')}`}>{r.yoyPct === 999.99 ? <span className="text-[9px] bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 px-1 rounded">NEW</span> : `${r.yoyPct > 0 ? '+' : ''}${r.yoyPct.toFixed(0)}%`}</td>
<td className={`p-1.5 border-r dark:border-slate-800 font-bold ${ach >= 100 && ach !== 999.99 ? 'text-emerald-600 dark:text-emerald-400' : ach >= 80 && ach !== 999.99 ? 'text-amber-600 dark:text-amber-400' : ach === 999.99 ? 'text-blue-500' : 'text-rose-600 dark:text-rose-400'}`}>{ach === 999.99 ? 'N/A' : `${ach.toFixed(2)}%`}</td>
<td className="p-1.5 border-r dark:border-slate-800 font-black text-emerald-700 dark:text-emerald-400">฿{r.revenue.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-slate-400 italic font-medium">฿{(r.revenue/r.total || 0).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-2 border-r dark:border-slate-800 text-blue-700 dark:text-blue-400">{r.medium.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-teal-700 dark:text-teal-400">{r.liner.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</td>
<td className="p-1.5 border-r dark:border-slate-800 text-slate-400">{((r.medium/r.total || 0)*100).toFixed(0)}%</td><td className="p-1.5 border-r dark:border-slate-800 text-slate-400">{((r.liner/r.total || 0)*100).toFixed(0)}%</td>
{pivotData?.grades?.map(g => (<td key={g} className={`p-1.5 border-r dark:border-slate-800 ${gradeStyles[g]?.cell || ''}`}>{r[g] > 0 ? r[g].toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) : ''}</td>))}
</tr>
);
})}
</tbody>
</table>
</div>
</div>
)}
</div>
)}

{/* View: BOX BY BOX */}
{activeTab === 'box' && (
<div className="space-y-4 animate-in fade-in duration-300">
<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative z-0">
<div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
<h3 className="text-[10px] font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-widest"><Package size={12} className="text-amber-500"/> Performance Box-by-Box</h3>
<div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
<button onClick={() => { setActiveBox(null); setBoxViewMode('Grade'); }} className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[9px] font-black transition-all ${boxViewMode === 'Grade' ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-300 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><LayoutGrid size={11}/> ALL GRADE</button>
<button onClick={() => { setActiveBox(null); setBoxViewMode('Gram'); }} className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[9px] font-black transition-all ${boxViewMode === 'Gram' ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-300 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><List size={11}/> ALL GRADE/GRAM</button>
</div>
</div>
<div className="flex flex-wrap gap-2 items-center mb-4">
<select value={boxFilterCustomer} onChange={(e) => setBoxFilterCustomer(e.target.value)} className="text-[9px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-slate-700 dark:text-slate-300"><option value="All">Customer: All</option>{chartCustomerList.map(c=><option key={c} value={c}>{c}</option>)}</select>
<select value={boxFilterGradeGroup} onChange={(e) => {setBoxFilterGradeGroup(e.target.value); setBoxFilterGrade('All');}} className="text-[9px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-slate-700 dark:text-slate-300"><option value="All">Group: All</option>{chartGradeGroupList.map(g=><option key={g} value={g}>{g}</option>)}</select>
<select value={boxFilterGrade} onChange={(e) => setBoxFilterGrade(e.target.value)} className="text-[9px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none text-slate-700 dark:text-slate-300"><option value="All">Gram: All</option>{pivotData?.grades?.filter(g => boxFilterGradeGroup === 'All' || g?.startsWith(boxFilterGradeGroup)).map(g=><option key={g} value={g}>{g}</option>)}</select>
<div className="relative"><Search size={10} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"/><input type="text" placeholder="Search..." value={boxSearchTerm} onChange={(e) => setBoxSearchTerm(e.target.value)} className="pl-6 pr-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] outline-none text-slate-700 dark:text-slate-300"/></div>
<button onClick={() => { setBoxFilterCustomer('All'); setBoxFilterGradeGroup('All'); setBoxFilterGrade('All'); setBoxSearchTerm(''); setBoxViewMode('Grade'); setActiveBox(null); }} className="flex items-center gap-1 px-2 py-1 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-800 rounded-lg text-[9px] font-bold hover:bg-rose-100 transition-all"><RotateCcw size={10}/> RESET</button>
</div>
<div className="grid grid-cols-4 md:grid-cols-6 gap-2">
{boxData?.map((b, i) => (
<React.Fragment key={b.grade + i}>
<div className="relative cursor-pointer" onClick={() => setActiveBox(activeBox === i ? null : i)}>
{i < 3 && <div className={`absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black z-10 shadow-sm border border-white dark:border-slate-900 ${i === 0 ? 'bg-amber-500 text-white' : i === 1 ? 'bg-slate-400 text-white' : 'bg-orange-700 text-white'}`}>{i + 1}</div>}
<div className={`h-12 flex items-center justify-center rounded-xl border transition-all duration-300 ${activeBox === i ? 'ring-2 ring-amber-500 shadow-md scale-[1.02]' : 'hover:scale-[1.02]'} ${b.grade?.startsWith('C') ? 'bg-blue-50/50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-800/50' : 'bg-teal-50/50 dark:bg-teal-900/20 border-teal-100 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-800/50'}`}>
<span className={`text-[10px] font-black tracking-tighter transition-colors ${b.grade?.startsWith('C') ? 'text-blue-700 dark:text-blue-400' : 'text-teal-700 dark:text-teal-400'}`}>{b.grade}</span>
</div>
</div>
{activeBox === i && (
<div className="col-span-4 md:col-span-6 mt-1 mb-3 p-4 bg-slate-900 dark:bg-[#1C1C1E] rounded-xl text-white shadow-xl border border-slate-700 dark:border-white/10 animate-in fade-in slide-in-from-top-2">
<div className="flex justify-between items-center border-b border-slate-700 dark:border-white/10 pb-2 mb-3">
<span className="text-[12px] font-bold uppercase text-amber-500 tracking-widest">{b.grade} INSIGHT</span>
<button onClick={(e) => { e.stopPropagation(); setActiveBox(null); }} className="text-slate-400 hover:text-white bg-slate-800 p-1 rounded-full transition-colors"><X size={14}/></button>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
<div>
<p className="text-[9px] text-slate-400 uppercase font-bold">Total Volume</p>
<p className="text-sm font-black text-blue-400 mt-0.5">{b.volume.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})} T</p>
</div>
<div>
<p className="text-[9px] text-slate-400 uppercase font-bold">AVG. REV</p>
<p className="text-sm font-black text-emerald-400 mt-0.5">฿{b.volume > 0 ? (b.revenue/b.volume).toLocaleString(undefined, {maximumFractionDigits:0}) : 0}/T</p>
</div>
<div className="border-l border-slate-700 pl-4">
<p className="text-[9px] text-indigo-400 uppercase font-bold flex items-center gap-1"><User size={10}/> Top U-Group</p>
<p className="text-[11px] font-black text-indigo-300 truncate mt-0.5">{b.topUGroup.name}</p>
<p className="text-[9px] font-bold text-slate-300">({b.topUGroup.tons.toLocaleString(undefined, {maximumFractionDigits:0})} T / {b.volume > 0 ? ((b.topUGroup.tons/b.volume)*100).toFixed(0) : 0}%)</p>
</div>
<div className="border-l border-slate-700 pl-4">
<p className="text-[9px] text-orange-400 uppercase font-bold flex items-center gap-1"><User size={10}/> Top Free Mkt</p>
<p className="text-[11px] font-black text-orange-300 truncate mt-0.5">{b.topFreeMkt.name}</p>
<p className="text-[9px] font-bold text-slate-300">({b.topFreeMkt.tons.toLocaleString(undefined, {maximumFractionDigits:0})} T / {b.volume > 0 ? ((b.topFreeMkt.tons/b.volume)*100).toFixed(0) : 0}%)</p>
</div>
</div>
</div>
)}
</React.Fragment>
))}
</div>
</div>
</div>
)}

{/* --- View: PRODUCTION & OPERATION --- */}
{activeTab === 'production' && (
<div className="space-y-4 animate-in fade-in duration-300">

<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative z-0">
  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
    <h3 className="text-[10px] font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-widest"><Settings size={14} className="text-blue-500"/> Width Demand Heatmap</h3>
  </div>
  
  <div className="overflow-x-auto pb-2">
    <table className="w-full text-center border-collapse text-[9px] min-w-[500px]">
      <thead>
        <tr>
          <th className="p-2 text-left text-slate-500 font-bold sticky left-0 bg-white dark:bg-slate-900 z-20 w-20 border-b border-slate-200 dark:border-slate-700 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Grade \ Width</th>
          {heatmapData.widths.map(w => (
            <th key={w} className="p-2 font-black text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 whitespace-nowrap align-bottom">
              {w} mm
              <div className="text-[8px] text-slate-400 font-bold mt-0.5 tracking-tighter">({(w / 25.4).toFixed(1)}")</div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {heatmapData.grades.map(g => (
          <tr key={g} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 group">
            <td className="p-2 text-left font-black text-slate-800 dark:text-slate-200 sticky left-0 bg-white dark:bg-slate-900 z-10 border-r border-b border-slate-100 dark:border-slate-800 group-hover:bg-slate-50 dark:group-hover:bg-slate-800/50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">{g}</td>
            {heatmapData.widths.map(w => {
              const val = heatmapData.matrix[g]?.[w] || 0;
              const intensity = val > 0 ? 0.15 + (val / heatmapData.maxVol) * 0.85 : 0;
              const textColor = intensity > 0.5 ? '#ffffff' : (theme === 'dark' ? '#93c5fd' : '#1e3a8a');
              return (
                <td key={w} className="p-1 border-b border-slate-50 dark:border-slate-800/30">
                  {val > 0 ? (
                    <div 
                      className={`w-full py-2 rounded-md text-[9px] font-bold flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-sm`}
                      style={{ backgroundColor: `rgba(59, 130, 246, ${intensity})`, color: textColor, minHeight: '28px' }}
                      title={`เกรด ${g} หน้ากว้าง ${w} mm (${(w / 25.4).toFixed(1)} นิ้ว): ${val.toFixed(2)} ตัน`}
                    >
                      {val.toFixed(0)}
                    </div>
                  ) : (
                    <div className="w-full py-2 rounded-md bg-slate-50 dark:bg-slate-800/20 text-[9px] text-slate-300 dark:text-slate-600 flex items-center justify-center" style={{ minHeight: '28px' }}>-</div>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  <p className="text-[8px] text-slate-400 italic mt-2">*สีน้ำเงินเข้มแสดงถึงความต้องการสูง ฝ่ายผลิตสามารถตั้งเครื่องเตรียมผลิต (Deckle Optimization) ล่วงหน้าได้</p>
</div>

<div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm relative z-0">
  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
    <h3 className="text-[10px] font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 uppercase tracking-widest"><BarChartIcon size={14} className="text-amber-500"/> Top Width Demand (เทรนด์หน้ากว้างยอดฮิต)</h3>
  </div>
  <div className="h-[250px] w-full mt-2">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={widthTrendData} margin={{ top: 10, right: 10, bottom: 40, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#334155' : '#f1f5f9'} />
        <XAxis dataKey="label" tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} tickLine={false} interval={0} angle={-40} textAnchor="end" />
        <YAxis tick={{fontSize: 9, fill: theme === 'dark' ? '#94a3b8' : '#64748b'}} axisLine={false} tickLine={false} />
        <Tooltip content={<WidthTrendTooltip />} cursor={{fill: theme === 'dark' ? '#334155' : '#f1f5f9'}} />
        <Bar dataKey="tons" radius={[4, 4, 0, 0]}>
          {widthTrendData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={index === 0 ? '#f59e0b' : index === 1 ? '#3b82f6' : index === 2 ? '#10b981' : '#94a3b8'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
  <p className="text-[8px] text-slate-400 italic mt-2">*แสดงหน้ากว้างที่มีปริมาณความต้องการสูงสุด 15 อันดับแรก เพื่อใช้เป็นข้อมูลในการวางแผนหน้าตัด (สีส้ม/น้ำเงิน/เขียว คือ Top 3)</p>
</div>

</div>
)}

{/* View: LOGISTICS */}
{activeTab === 'logistics' && logisticsPlanning && (
<div className="space-y-4 animate-in fade-in duration-300">
<div className="mb-3 bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50 rounded-xl p-3 shadow-sm relative">
<div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none text-indigo-900"><Truck size={80}/></div>
<div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
<div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400"><Truck size={16} /><span className="text-[10px] font-bold uppercase tracking-widest">Logistics Planning & Execution</span><span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300 px-2 py-0.5 rounded text-[8px] font-black">YTD (Month: {logisticsPlanning?.activeMonth})</span></div>
{logisticsPlanning?.isEndOfMonth && <span className="text-[9px] bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded font-bold flex items-center gap-1 border border-amber-200 dark:border-amber-800"><AlertCircle size={10}/> END OF MONTH BUFFER (+20% Trucks)</span>}
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
<div className="md:col-span-1 space-y-3 border-r border-indigo-50 dark:border-indigo-900/20 pr-4">
<div className="bg-indigo-50/50 dark:bg-indigo-900/20 p-2 rounded-lg"><p className="text-[9px] font-bold text-indigo-400 dark:text-indigo-500 uppercase">วันที่เหลือในเดือนนี้</p><h4 className="text-lg font-black text-indigo-700 dark:text-indigo-300 flex items-center gap-2"><Calendar size={14}/> {logisticsPlanning?.remDays || 0} วัน</h4></div>
<div className="bg-amber-50/50 dark:bg-amber-900/20 p-2 rounded-lg"><p className="text-[9px] font-bold text-amber-500 dark:text-amber-600 uppercase">ตันที่เหลือเพื่อให้ถึงเป้า</p><h4 className="text-lg font-black text-amber-700 dark:text-amber-400">{logisticsPlanning?.remTons?.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) || 0} T</h4></div>
<div className="bg-emerald-50/50 dark:bg-emerald-900/20 p-2 rounded-lg"><p className="text-[9px] font-bold text-emerald-500 dark:text-emerald-600 uppercase">Run Rate ที่ต้องทำให้ได้</p><h4 className="text-lg font-black text-emerald-700 dark:text-emerald-400">{logisticsPlanning?.tonsPerDay?.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) || 0} T/Day</h4></div>
</div>
<div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
{logisticsPlanning && logisticsPlanning.trucks.map((truck, key) => (
<div key={key} className={`bg-white dark:bg-slate-900 border p-3 rounded-xl shadow-sm transition-all ${logisticsPlanning.isEndOfMonth ? 'border-amber-200 dark:border-amber-800 bg-amber-50/20 dark:bg-amber-900/10' : 'border-slate-100 dark:border-slate-800'}`}>
<div className="text-xl mb-1">{truck.icon}</div><p className="text-[10px] font-black text-slate-800 dark:text-slate-200 mb-1">{truck.name}</p><p className="text-[9px] text-slate-400 dark:text-slate-500 mb-3">Capacity: {truck.capacity.toFixed(2)}T / คัน</p>
<div className="border-t border-slate-100 dark:border-slate-800 pt-2 mt-2"><p className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase">ต้องใช้รถเพิ่มอีก</p><div className="flex items-baseline gap-1"><span className="text-xl font-black text-indigo-600 dark:text-indigo-400">{Math.ceil(truck.needed)}</span><span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase">คัน / วัน</span></div><p className="text-[8px] text-slate-300 dark:text-slate-600 italic mt-1 font-medium">รวมทั้งหมด: {Math.ceil(truck.needed * logisticsPlanning.remDays)} คัน</p></div>
</div>
))}
</div>
</div>
</div>
</div>
)}
</main>

{/* --- Bottom Navigation (Updated to 5 Tabs) --- */}
<nav className="flex-none bg-white/90 dark:bg-[#1C1C1E]/90 backdrop-blur-2xl border-t border-slate-200 dark:border-slate-800 flex justify-around items-center pt-2 pb-6 px-2 md:px-4 z-50">
{[
{ id: 'summary', icon: BarChart2, label: 'Overview' },
{ id: 'matrix', icon: List, label: 'Matrix' },
{ id: 'box', icon: Package, label: 'Grades' },
{ id: 'production', icon: LayoutGrid, label: 'Operation' },
{ id: 'logistics', icon: Truck, label: 'Logistics' }
].map(tab => (
<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === tab.id ? 'text-blue-600 dark:text-blue-400 scale-105' : 'text-slate-400 hover:text-slate-500'}`}>
<tab.icon size={18} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
<span className={`text-[8px] uppercase tracking-wider ${activeTab === tab.id ? 'font-black' : 'font-bold'}`}>{tab.label}</span>
</button>
))}
</nav>
</div>
</div>
);
}
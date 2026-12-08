import { exercises, type Tense } from './exercises';
export interface Attempt { id:string; answer:string; correct:boolean; }
export interface History { id:string; date:string; mode:string; exam:boolean; source?:'ru'|'fr'; attempts:Attempt[]; }
export interface Progress { attempts:number; correct:number; xp:number; streak:number; bestStreak:number; days:string[]; mistakes:string[]; byTense:Record<Tense,{total:number;correct:number}>; history:History[]; }
export const freshProgress = ():Progress => ({attempts:0,correct:0,xp:0,streak:0,bestStreak:0,days:[],mistakes:[],byTense:{present:{total:0,correct:0},past:{total:0,correct:0},future:{total:0,correct:0}},history:[]});
export const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
export function dayStreak(days:string[], today=new Date()):number {let count=0;const d=new Date(today);if(!days.includes(dayKey(d)))d.setDate(d.getDate()-1);while(days.includes(dayKey(d))){count++;d.setDate(d.getDate()-1);}return count;}
export function recordAttempt(old:Progress, attempt:Attempt):Progress {
 const e=exercises.find(e=>e.id===attempt.id);if(!e)return old;
 const streak=attempt.correct?old.streak+1:0;const bucket=old.byTense[e.tense];
 return {...old,attempts:old.attempts+1,correct:old.correct+Number(attempt.correct),xp:old.xp+(attempt.correct?10:2),streak,bestStreak:Math.max(old.bestStreak,streak),days:[...new Set([...old.days,dayKey()])],mistakes:attempt.correct?old.mistakes.filter(id=>id!==e.id):[...new Set([...old.mistakes,e.id])],byTense:{...old.byTense,[e.tense]:{total:bucket.total+1,correct:bucket.correct+Number(attempt.correct)}}};
}
export function parseProgress(raw:string|null):Progress {
 if(!raw)return freshProgress();
 try {const p=JSON.parse(raw) as Progress;
 if(!p||![p.attempts,p.correct,p.xp,p.streak,p.bestStreak].every(n=>Number.isFinite(n)&&n>=0)||!Array.isArray(p.days)||!p.days.every(d=>typeof d==='string')||!Array.isArray(p.mistakes)||!p.mistakes.every(id=>typeof id==='string')||!Array.isArray(p.history)||!p.history.every(h=>typeof h.id==='string'&&typeof h.date==='string'&&Number.isFinite(Date.parse(h.date))&&['choice','blank','tense','mistake','rewrite','translation','situation','mixed','review'].includes(h.mode)&&typeof h.exam==='boolean'&&(h.source===undefined||h.source==='ru'||h.source==='fr')&&Array.isArray(h.attempts)&&h.attempts.every(a=>typeof a.id==='string'&&typeof a.answer==='string'&&typeof a.correct==='boolean'))||!['present','past','future'].every(t=>{const b=p.byTense?.[t as Tense];return b&&Number.isFinite(b.total)&&Number.isFinite(b.correct);}))return freshProgress();
 return p;
 } catch{return freshProgress();}
}

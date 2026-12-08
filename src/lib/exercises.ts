export type Lang = 'en' | 'ru' | 'fr';
export type Tense = 'present' | 'past' | 'future';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Mode = 'choice' | 'blank' | 'tense' | 'mistake' | 'rewrite' | 'translation' | 'situation';
export type Localized = Record<Lang, string>;
export const loc = (en: string, ru: string, fr: string): Localized => ({ en, ru, fr });
export interface Exercise { id: string; mode: Mode; tense: Tense; difficulty: Difficulty; topic: string; instruction: Localized; prompt: string; answers: string[]; options?: string[]; explanation: Localized; source?: Record<'ru' | 'fr', string>; }
// Reviewed base clauses. No generated irregular lexical verbs: tense changes apply only to the modal phrase.
const scenes = [
 ['school','finish the homework','закончить домашнюю работу','finir les devoirs'],
 ['school','bring a notebook','принести тетрадь','apporter un cahier'],
 ['school','read the instructions','прочитать инструкции','lire les consignes'],
 ['school','return the library book','вернуть библиотечную книгу','rendre le livre à la bibliothèque'],
 ['workplace','attend the meeting','присутствовать на собрании','assister à la réunion'],
 ['workplace','send the report','отправить отчёт','envoyer le rapport'],
 ['workplace','check the schedule','проверить расписание','vérifier le planning'],
 ['workplace','wear a uniform','носить униформу','porter un uniforme'],
 ['laboratory','wear safety glasses','носить защитные очки','porter des lunettes de protection'],
 ['laboratory','label the samples','подписать образцы','étiqueter les échantillons'],
 ['laboratory','clean the equipment','почистить оборудование','nettoyer le matériel'],
 ['laboratory','record the results','записать результаты','noter les résultats'],
 ['traffic','show a driving licence','предъявить водительское удостоверение','présenter un permis de conduire'],
 ['traffic','check the tyres','проверить шины','vérifier les pneus'],
 ['traffic','pay for parking','заплатить за парковку','payer le stationnement'],
 ['traffic','use a different road','поехать по другой дороге','prendre une autre route'],
 ['everyday','buy a ticket','купить билет','acheter un billet'],
 ['everyday','call the dentist','позвонить стоматологу','appeler le dentiste'],
 ['everyday','wash the dishes','помыть посуду','faire la vaisselle'],
 ['everyday','charge the phone','зарядить телефон','recharger le téléphone'],
] as const;
type Pattern = { tense: Tense; family: string; form: (third: boolean, singular: boolean) => string; question?: boolean; negative?: boolean; rule: Localized; wrong: string };
const p = (tense: Tense, family: string, form: Pattern['form'], rule: Localized, wrong: string, question = false, negative = false): Pattern => ({tense,family,form,rule,wrong,question,negative});
const presentHave = loc('Use have to for an obligation; he/she takes has to.','Have to выражает обязанность; с he/she используйте has to.','Have to exprime une obligation ; avec he/she, utilisez has to.');
const noObligation = loc('This means it is not necessary, not forbidden. After do/does/did, use the base form have or need.','Это означает отсутствие необходимости, а не запрет. После do/does/did используйте have или need.','Cela signifie que ce n’est pas nécessaire, pas que c’est interdit. Après do/does/did, utilisez have ou need.');
const questionRule = loc('Put Do/Does/Did/Will before the subject. Use the base form have/need after the subject.','Поставьте Do/Does/Did/Will перед подлежащим. После подлежащего используйте have/need.','Placez Do/Does/Did/Will avant le sujet. Après le sujet, utilisez la base have/need.');
const patterns: Pattern[] = [
 p('present','have to',t=>t?'has to':'have to',presentHave,'having to'),
 p('present','need to',t=>t?'needs to':'need to',loc('Need to expresses necessity. Add -s with he/she.','Need to выражает необходимость. С he/she добавьте -s.','Need to exprime une nécessité. Ajoutez -s avec he/she.'),'needing to'),
 p('present','must',()=> 'must',loc('Must expresses a strong obligation and is followed by a base verb, without to.','Must выражает строгую обязанность. После него — глагол без to.','Must exprime une obligation forte et est suivi de la base verbale sans to.'),'must to'),
 p('present','must',()=> "mustn't",loc('Must not means forbidden. It does not mean optional.','Must not означает запрет, а не отсутствие обязанности.','Must not exprime une interdiction, et non une absence d’obligation.'),"don't must",false,true),
 p('present','have to',t=>t?"doesn't have to":"don't have to",noObligation,"doesn't has to",false,true),
 p('present','need to',t=>t?"doesn't need to":"don't need to",noObligation,"don't needs to",false,true),
 p('past','have to',()=> 'had to',loc('Use had to for past obligation. Must has no past-tense form.','Для обязанности в прошлом используйте had to. У must нет формы прошедшего времени.','Utilisez had to pour une obligation passée. Must n’a pas de forme au passé.'),'musted to'),
 p('past','need to',()=> 'needed to',loc('Needed to expresses necessity in the past.','Needed to выражает необходимость в прошлом.','Needed to exprime une nécessité passée.'),'did needed to'),
 p('past','have to',()=> "didn't have to",noObligation,"didn't had to",false,true),
 p('past','need to',()=> "didn't need to",noObligation,"didn't needed to",false,true),
 p('past','be allowed to',(_,s)=>s?"wasn't allowed to":"weren't allowed to",loc('Past prohibition: was not allowed to with I/he/she; were not allowed to with you/we/they.','Запрет в прошлом: was not allowed to с I/he/she; were not allowed to с you/we/they.','Interdiction passée : was not allowed to avec I/he/she ; were not allowed to avec you/we/they.'),'not allowed to',false,true),
 p('past','have to',()=> 'Did',questionRule,'Did had',true),
 p('future','have to',()=> 'will have to',loc('Use will have to for an obligation at a future time.','Для будущей обязанности используйте will have to.','Utilisez will have to pour une obligation future.'),'will has to'),
 p('future','need to',()=> 'will need to',loc('Use will need to for future necessity. Will is followed by a base verb.','Will need to выражает будущую необходимость. После will — начальная форма.','Will need to exprime une nécessité future. Will est suivi de la base verbale.'),'will needs to'),
 p('future','have to',()=> "won't have to",noObligation,"won't has to",false,true),
 p('future','need to',()=> "won't need to",noObligation,"won't needs to",false,true),
 p('future','have to',()=> 'Will',questionRule,'Will does',true),
 p('future','need to',()=> 'Will',questionRule,'Will needs',true),
];
const modes: Mode[] = ['choice','blank','tense','mistake','rewrite','situation'];
const cap = (s: string) => s[0].toUpperCase()+s.slice(1);
const subjects = ['I','You','He','She','We','They'];
const time = {present:'today',past:'yesterday',future:'tomorrow'};
const levels: Difficulty[] = ['easy','medium','hard'];
// Difficulty follows the target structure: basic obligation, agreement/necessity,
// then prohibition, negative past/future forms and auxiliary questions.
const patternLevels: Difficulty[] = ['easy','medium','easy','hard','medium','hard','easy','medium','hard','hard','hard','hard','easy','medium','hard','hard','hard','hard'];
export const exercises: Exercise[] = scenes.flatMap(([topic,verb],si) => patterns.map((template,pi): Exercise => {
 const pat = pi===11 && si%2===0 ? {...template,family:'need to'} : template;
 const subject = subjects[si%6], third = ['He','She'].includes(subject), singular = ['I','He','She'].includes(subject);
 // Present questions also appear in each subject family, replacing one affirmative template for half the scenarios.
 const presentQuestion = pi < 2 && si%2 === 1;
 const question = pat.question || presentQuestion;
 const form = presentQuestion ? (third?'Does':'Do') : pat.form(third,singular);
 const lowerSubject = subject === 'I' ? 'I' : subject.toLowerCase();
 const tail = `${verb} ${time[pat.tense]}`;
 const sentence = question ? `${form} ${lowerSubject} ${pat.family} ${tail}?` : `${subject} ${form} ${tail}.`;
 const mode = modes[(si+pi)%6];
 const full = !['choice','blank','situation'].includes(mode);
 const instruction = loc(`Use “${pat.family}”. ${full?'Write the complete sentence.':'Fill the gap.'}`,`Используйте «${pat.family}». ${full?'Напишите всё предложение.':'Заполните пропуск.'}`,`Utilisez « ${pat.family} ». ${full?'Écrivez la phrase complète.':'Complétez le blanc.'}`);
 let prompt = question ? `___ ${lowerSubject} ${pat.family} ${tail}?` : `${subject} ___ ${tail}.`;
 if(mode==='mistake') prompt = question ? `${pat.wrong} ${lowerSubject} ${pat.family} ${tail}?` : `${subject} ${pat.wrong} ${tail}.`;
 if(mode==='tense') {
   const fromPresent = pat.tense!=='present';
   const otherTime = fromPresent?'today':'yesterday';
   const sourceForm = fromPresent?(pat.negative?(pat.family==='be allowed to'?(third?"isn't allowed to":subject==='I'?"am not allowed to":"aren't allowed to"):third?`doesn't ${pat.family}`:`don't ${pat.family}`):third?(pat.family==='need to'?'needs to':'has to'):pat.family):(pat.negative?(pat.family==='must'?(singular?"wasn't allowed to":"weren't allowed to"):`didn't ${pat.family}`):(pat.family==='must'?'had to':pat.family==='need to'?'needed to':'had to'));
   prompt = question ? `${fromPresent?(third?'Does':'Do'):'Did'} ${lowerSubject} ${pat.family} ${verb} ${otherTime}?` : `${subject} ${sourceForm} ${verb} ${otherTime}.`;
   // Must does not inflect: request the present must form from a natural past paraphrase.
   instruction.en += ` Change to ${pat.tense}; use “${time[pat.tense]}”.`;
   instruction.ru += ` Измените время на ${{present:'настоящее',past:'прошедшее',future:'будущее'}[pat.tense]}; используйте «${time[pat.tense]}».`;
   instruction.fr += ` Passez au ${pat.tense==='present'?'présent':pat.tense==='past'?'passé':'futur'} ; utilisez « ${time[pat.tense]} ».`;
 }
 const meaning = pat.negative ? ((pat.family==='must'||pat.family==='be allowed to')?'forbidden':'optional') : 'required';
 const context = question ? `Ask whether this is necessary ${time[pat.tense]}.` : `This action ${pat.tense==='past'?'was':pat.tense==='future'?'will be':'is'} ${meaning} ${time[pat.tense]}.`;
 if(mode==='rewrite') prompt = question ? `${pat.tense==='past'?'Was it':pat.tense==='future'?'Will it be':'Is it'} necessary for ${subject==='I'?'me':subject==='He'?'him':subject==='She'?'her':subject==='We'?'us':subject==='They'?'them':'you'} to ${tail}?` : `For ${subject==='I'?'me':subject==='He'?'him':subject==='She'?'her':subject==='We'?'us':subject==='They'?'them':'you'}, it ${pat.tense==='past'?'was':pat.tense==='future'?'will be':'is'} ${meaning==='optional'?'not necessary':meaning==='forbidden'?'forbidden':'necessary'} to ${tail}.`;
 prompt = prompt.replace('will be not necessary','will not be necessary');
 if(['choice','blank','situation'].includes(mode)) prompt = `${context}\n${prompt}`;
 if(mode==='situation')prompt = `${({school:'A teacher is explaining the instructions for a school activity.',workplace:'A manager is explaining the arrangements at work.',laboratory:'A technician is explaining the laboratory procedure.',traffic:'A driving instructor is explaining the travel arrangements.',everyday:'A family is discussing the plans for the day.'} as Record<string,string>)[topic]} ${prompt}`;
 const answers = [full?sentence:form];
 const options = mode==='choice'?[form,pat.wrong,question?'Are':pat.tense==='past'?'will have to':pat.tense==='future'?'had to':'had to',question?'Has':'to must']:undefined;
 return { id:`${si}-${pi}`,mode,tense:pat.tense,difficulty:question?'hard':patternLevels[pi],topic,instruction,prompt,answers,options,explanation: question ? questionRule : pat.rule };
}));
for (const [si,[topic,verb,ru,fr]] of scenes.entries()) {
 for (const [ti,tense] of (['present','past','future'] as const).entries()) {
  const forms = ['have to','had to','will have to'];
  const answer = `I ${forms[ti]} ${verb} ${time[tense]}.`;
  exercises.push({id:`tr-${si}-${ti}`,mode:'translation',tense,difficulty:levels[si%3],topic,instruction:loc('Translate into English. Use “have to” in the correct tense.','Переведите на английский. Используйте have to в нужном времени.','Traduisez en anglais. Utilisez have to au temps correct.'),prompt:'',answers:[answer],source:{ru:[`Сегодня мне нужно ${ru}.`,`Вчера мне пришлось ${ru}.`,`Завтра мне придётся ${ru}.`][ti],fr:[`Aujourd’hui, je dois ${fr}.`,`Hier, j’ai dû ${fr}.`,`Demain, je devrai ${fr}.`][ti]},explanation:loc('Use have to, had to, or will have to to match the time. The rest of the verb stays in its base form.','Используйте have to, had to или will have to в зависимости от времени. Основной глагол остаётся в начальной форме.','Utilisez have to, had to ou will have to selon le temps. Le verbe principal reste à la base verbale.')});
 }
}
export function normalizeAnswer(value: string): string {
 return value.toLowerCase().replace(/[’‘`]/g,"'").replace(/\b(can't)\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\b(don't|doesn't|didn't|mustn't|needn't|wasn't|weren't|isn't|aren't)\b/g,w=>({'don\'t':'do not','doesn\'t':'does not','didn\'t':'did not','mustn\'t':'must not','needn\'t':'need not','wasn\'t':'was not','weren\'t':'were not','isn\'t':'is not','aren\'t':'are not'}[w]!)).replace(/\b(i|you|he|she|we|they)'ll\b/g,'$1 will').replace(/[.,?!;:]/g,'').replace(/\s+/g,' ').trim();
}
export function checkAnswer(exercise: Exercise, value: string): boolean {
 const equivalent = (s:string) => normalizeAnswer(s).replace(/\btires\b/g,'tyres').replace(/\blicense\b/g,'licence');
 const normal = equivalent(value);
 if(!normal) return false;
 return exercise.answers.some(answer=>{
  const expected = equivalent(answer);
  if(normal===expected) return true;
  // Time adverbs may naturally appear at either end of a full sentence.
  for(const adverb of ['today','yesterday','tomorrow']) {
   if(expected.endsWith(` ${adverb}`) && normal===`${adverb} ${expected.slice(0,-adverb.length-1)}`) return true;
  }
  return false;
 });
}
// Finite, reviewed lexical alternatives for translation tasks; no fuzzy matching.
const alternatives: Record<string,string[]> = {
 'finish the homework':['finish my homework','complete the homework','complete my homework'],
 'read the instructions':['read the directions'],
 'return the library book':['return the book to the library','take the book back to the library'],
 'attend the meeting':['go to the meeting'],
 'check the schedule':['check the timetable'],
 'label the samples':['label the specimens'],
 'record the results':['write down the results','note the results'],
 'show a driving licence':["show a driver's licence","present a driving licence"],
 'use a different road':['take a different road','take another road','use another road'],
 'call the dentist':['phone the dentist','telephone the dentist'],
 'wash the dishes':['do the dishes','do the washing-up'],
 'charge the phone':['recharge the phone'],
};
for (const exercise of exercises.filter(e=>e.mode==='translation')) {
 const original=exercise.answers[0];
 for(const [phrase,variants] of Object.entries(alternatives)) {
  if(original.includes(phrase))exercise.answers.push(...variants.map(v=>original.replace(phrase,v)));
 }
}
export function shuffle<T>(items: T[], random = Math.random): T[] { const result=[...items]; for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result; }
export function validateBank(): string[] {
 const errors: string[]=[];const ids=new Set<string>();const prompts=new Set<string>();
 for(const e of exercises){
  if(ids.has(e.id)) errors.push(`Duplicate id: ${e.id}`);ids.add(e.id);
  const key = `${e.mode}|${e.instruction.en}|${e.prompt}|${e.source?.fr??''}`;
  if(prompts.has(key))errors.push(`Duplicate exercise: ${e.id}`);prompts.add(key);
  if(!e.answers.length||e.answers.some(a=>!a.trim()))errors.push(`Missing answer: ${e.id}`);
  if(Object.values(e.instruction).some(v=>!v)||Object.values(e.explanation).some(v=>!v))errors.push(`Missing localization: ${e.id}`);
  if(e.options && (new Set(e.options.map(normalizeAnswer)).size!==4||e.options.filter(o=>checkAnswer(e,o)).length!==1))errors.push(`Ambiguous choices: ${e.id}`);
  if(e.answers.some(a=>/\b(does|did|will) (?:has|had|needs|needed)\b/i.test(a)))errors.push(`Bad auxiliary: ${e.id}`);
 }
 return errors;
}

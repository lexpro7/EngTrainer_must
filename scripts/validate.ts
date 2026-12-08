import { exercises, validateBank } from '../src/lib/exercises';
const errors=validateBank();
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Validated ${exercises.length} unique exercises: answers, localizations, auxiliary forms and single-answer choices.`);
for(const mode of new Set(exercises.map(e=>e.mode)))console.log(`${mode}: ${exercises.filter(e=>e.mode===mode).length}`);

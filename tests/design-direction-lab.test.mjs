import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const component=await readFile(new URL('../components/design-direction-lab.tsx',import.meta.url),'utf8');
const styles=await readFile(new URL('../app/design-lab/design-lab.css',import.meta.url),'utf8');
const page=await readFile(new URL('../app/design-lab/page.tsx',import.meta.url),'utf8');
test('three directions share the six required screens',()=>{for(const x of ['Editorial Academic','Contemporary Scientific','Modern Global Institution','Homepage','Course discovery','Course detail','Student dashboard','Lesson / classroom','Mobile homepage'])assert.ok(component.includes(x));assert.match(component,/setDirection\(k\)/);assert.match(component,/setScreen\(s\.id\)/);});
test('prototype truth boundary is explicit',()=>{assert.match(component,/PROTOTYPE \/ DEMONSTRATION/);assert.match(component,/No live identity, AI, academic or payment service is connected/);assert.match(component,/local preview state only/);assert.match(page,/index: false, follow: false/);});
test('responsive and reduced motion support exist',()=>{assert.match(styles,/@media\(max-width:620px\)/);assert.match(styles,/prefers-reduced-motion:reduce/);assert.match(component,/aria-pressed/);});

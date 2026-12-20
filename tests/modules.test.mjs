import assert from 'node:assert/strict';
import {courses} from '../courses/registry.mjs';
assert.deepEqual(courses.map(c=>c.code),["AML2050","AML2060","AML2070","AML2080","AMP2090","ELL1000","PYL1002"]);
assert.equal(new Set(courses.map(c=>c.theme.accent)).size,7);
for(const c of courses){assert.ok(Array.isArray(c.chapters));assert.equal(new Set(c.chapters.map(x=>x.id)).size,c.chapters.length);}
console.log('Module contract checks passed');

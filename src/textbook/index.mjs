import {foundations} from "./foundations33.mjs";
import {mechanisms} from "./mechanisms.mjs";
import {order} from "./order.mjs";
import {choices} from "./choices.mjs";
import {objects} from './objects.mjs';
import {search} from './search.mjs';
import {bridge} from './bridge.mjs';
import {cppTextbook} from './cpp.mjs';
import {algorithmTextbook} from './algorithms.mjs';
import {systemsTextbook} from './systems.mjs';
import {batch33} from './batch33.mjs';
export const textbook={...foundations,...mechanisms,...order,...choices,...batch33,...cppTextbook,...algorithmTextbook,...systemsTextbook,...objects,...search,...bridge};
// Only entries explicitly reviewed and written at textbook depth get this badge.
// Basic lessons remain accessible and keep their IDs and existing learning records.
export const deepIds=Object.keys(textbook);
export const depthLabel=id=>textbook[id]?'深度完成':'基础版 · 待深化';
import {saveExample} from './save-example.mjs';
for(const [id,example] of Object.entries(saveExample))textbook[id].advanced.push(example);

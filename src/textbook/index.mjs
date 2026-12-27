import {objects} from './objects.mjs';
import {search} from './search.mjs';
import {bridge} from './bridge.mjs';
import {cppTextbook} from './cpp.mjs';
import {algorithmTextbook} from './algorithms.mjs';
import {systemsTextbook} from './systems.mjs';
export const textbook={...cppTextbook,...algorithmTextbook,...systemsTextbook,...objects,...search,...bridge};
// Only entries explicitly reviewed and written at textbook depth get this badge.
// Basic lessons remain accessible and keep their IDs and existing learning records.
export const deepIds=Object.keys(textbook);
export const depthLabel=id=>textbook[id]?'深度完成':'基础版 · 待深化';

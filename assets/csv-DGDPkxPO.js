import"./numeric-BtW4uajo.js";var e=`﻿`;function t(e,t){if(Array.isArray(e)){let r=e[t];return r==null?``:n(r)}if(e instanceof Float64Array){let n=e[t];return n===n?String(n):``}if(e instanceof Int32Array)return e[t]===-0x80000000?``:String(e[t]);let r=e[t];return r===255?``:r?`TRUE`:`FALSE`}function n(e){return/[",\r\n]/.test(e)||/^\s|\s$/.test(e)?`"${e.replace(/"/g,`""`)}"`:e}function r(e,r){let i=r??Object.keys(e.cols),a=[i.map(n).join(`,`)];for(let n=0;n<e.nrow;n++)a.push(i.map(r=>t(e.cols[r],n)).join(`,`));return a.join(`\r
`)+`\r
`}function i(e,t){let r=t??(e.length?Object.keys(e[0]):[]),i=e=>e==null||typeof e==`number`&&!Number.isFinite(e)?``:typeof e==`boolean`?e?`TRUE`:`FALSE`:typeof e==`number`?String(e):n(String(e));return[r.map(n).join(`,`),...e.map(e=>r.map(t=>i(e[t])).join(`,`))].join(`\r
`)+`\r
`}var a=t=>e+t;export{r as n,a as r,i as t};
//# sourceMappingURL=csv-DGDPkxPO.js.map
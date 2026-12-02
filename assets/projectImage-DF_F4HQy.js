import{g as n}from"./index-CExD48WB.js";import{P as e,s as u}from"./contact-CKtd9Yq6.js";const i=["http:","https:","data:","blob:"];function c(t){return i.some(r=>t.startsWith(r))}function p(t,r=e){if(!t||!t.trim())return null;const o=t.trim();if(c(o))return o;const{bucket:s,path:l}=u(o);return l?n(s,l)||null:n(r,s)||null}export{p as r};
//# sourceMappingURL=projectImage-DF_F4HQy.js.map

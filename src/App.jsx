import { useState, useCallback, useRef } from "react";
import * as XLSX from "xlsx";

/* eslint-disable */
// dom-to-image-more 3.4.0 embutido — evita dependência de CDN (cdnjs bloqueado por CSP no Vercel)
let __dtim__ = undefined; try { __dtim__ = (() => { /*! dom-to-image-more 21-08-2024 */
(l=>{let f=(()=>{let e=0;return{escape:function(e){return e.replace(/([.*+?^${}()|[]\/\\])/g,"\\$1")},isDataUrl:function(e){return-1!==e.search(/^(data:)/)},canvasToBlob:function(t){if(t.toBlob)return new Promise(function(e){t.toBlob(e)});return(r=>new Promise(function(e){var t=u(r.toDataURL().split(",")[1]),n=t.length,o=new Uint8Array(n);for(let e=0;e<n;e++)o[e]=t.charCodeAt(e);e(new Blob([o],{type:"image/png"}))}))(t)},resolveUrl:function(e,t){var n=document.implementation.createHTMLDocument(),o=n.createElement("base"),r=(n.head.appendChild(o),n.createElement("a"));return n.body.appendChild(r),o.href=t,r.href=e,r.href},getAndEncode:function(s){let e=a.impl.urlCache.find(function(e){return e.url===s});e||(e={url:s,promise:null},a.impl.urlCache.push(e));null===e.promise&&(a.impl.options.cacheBust&&(s+=(/\?/.test(s)?"&":"?")+(new Date).getTime()),e.promise=new Promise(function(t){let e=a.impl.options.httpTimeout,r=new XMLHttpRequest;if(r.onreadystatechange=function(){if(4===r.readyState)if(300<=r.status)n?t(n):l(`cannot fetch resource: ${s}, status: `+r.status);else{let e=new FileReader;e.onloadend=function(){t(e.result)},e.readAsDataURL(r.response)}},r.ontimeout=function(){n?t(n):l(`timeout of ${e}ms occured while fetching resource: `+s)},r.responseType="blob",r.timeout=e,0<a.impl.options.useCredentialsFilters.length&&(a.impl.options.useCredentials=0<a.impl.options.useCredentialsFilters.filter(e=>0<=s.search(e)).length),a.impl.options.useCredentials&&(r.withCredentials=!0),a.impl.options.corsImg&&0===s.indexOf("http")&&-1===s.indexOf(window.location.origin)){var i="POST"===(a.impl.options.corsImg.method||"GET").toUpperCase()?"POST":"GET";r.open(i,(a.impl.options.corsImg.url||"").replace("#{cors}",s),!0);let t=!1,n=a.impl.options.corsImg.headers||{},o=(Object.keys(n).forEach(function(e){-1!==n[e].indexOf("application/json")&&(t=!0),r.setRequestHeader(e,n[e])}),(e=>{try{return JSON.parse(JSON.stringify(e))}catch(e){l("corsImg.data is missing or invalid",e.toString())}})(a.impl.options.corsImg.data||""));Object.keys(o).forEach(function(e){"string"==typeof o[e]&&(o[e]=o[e].replace("#{cors}",s))}),r.send(t?JSON.stringify(o):o)}else r.open("GET",s,!0),r.send();let n;function l(e){console.error(e),t("")}a.impl.options.imagePlaceholder&&(i=a.impl.options.imagePlaceholder.split(/,/))&&i[1]&&(n=i[1])}));return e.promise},uid:function(){return"u"+("0000"+(Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)+e++},delay:function(n){return function(t){return new Promise(function(e){setTimeout(function(){e(t)},n)})}},asArray:function(t){var n=[],o=t.length;for(let e=0;e<o;e++)n.push(t[e]);return n},escapeXhtml:function(e){return e.replace(/%/g,"%25").replace(/#/g,"%23").replace(/\n/g,"%0A")},makeImage:function(o){return"data:,"!==o?new Promise(function(e,t){let n=new Image;a.impl.options.useCredentials&&(n.crossOrigin="use-credentials"),n.onload=function(){window&&window.requestAnimationFrame?window.requestAnimationFrame(function(){e(n)}):e(n)},n.onerror=t,n.src=o}):Promise.resolve()},width:function(e){var t=i(e,"width");if(!isNaN(t))return t;var t=i(e,"border-left-width"),n=i(e,"border-right-width");return e.scrollWidth+t+n},height:function(e){var t=i(e,"height");if(!isNaN(t))return t;var t=i(e,"border-top-width"),n=i(e,"border-bottom-width");return e.scrollHeight+t+n},getWindow:t,isElement:r,isElementHostForOpenShadowRoot:function(e){return r(e)&&null!==e.shadowRoot},isShadowRoot:n,isInShadowRoot:o,isHTMLElement:function(e){return e instanceof t(e).HTMLElement},isHTMLCanvasElement:function(e){return e instanceof t(e).HTMLCanvasElement},isHTMLInputElement:function(e){return e instanceof t(e).HTMLInputElement},isHTMLImageElement:function(e){return e instanceof t(e).HTMLImageElement},isHTMLLinkElement:function(e){return e instanceof t(e).HTMLLinkElement},isHTMLScriptElement:function(e){return e instanceof t(e).HTMLScriptElement},isHTMLStyleElement:function(e){return e instanceof t(e).HTMLStyleElement},isHTMLTextAreaElement:function(e){return e instanceof t(e).HTMLTextAreaElement},isShadowSlotElement:function(e){return o(e)&&e instanceof t(e).HTMLSlotElement},isSVGElement:function(e){return e instanceof t(e).SVGElement},isSVGRectElement:function(e){return e instanceof t(e).SVGRectElement},isDimensionMissing:function(e){return isNaN(e)||e<=0}};function t(e){e=e?e.ownerDocument:void 0;return(e?e.defaultView:void 0)||l||window}function n(e){return e instanceof t(e).ShadowRoot}function o(e){return null!==e&&"getRootNode"in e&&n(e.getRootNode())}function r(e){return e instanceof t(e).Element}function i(t,n){if(t.nodeType===c){let e=m(t).getPropertyValue(n);if("px"===e.slice(-2))return e=e.slice(0,-2),parseFloat(e)}return NaN}})(),r=(()=>{let o=/url\(['"]?([^'"]+?)['"]?\)/g;return{inlineAll:function(t,o,r){if(!e(t))return Promise.resolve(t);return Promise.resolve(t).then(n).then(function(e){let n=Promise.resolve(t);return e.forEach(function(t){n=n.then(function(e){return i(e,t,o,r)})}),n})},shouldProcess:e,impl:{readUrls:n,inline:i}};function e(e){return-1!==e.search(o)}function n(e){for(var t,n=[];null!==(t=o.exec(e));)n.push(t[1]);return n.filter(function(e){return!f.isDataUrl(e)})}function i(n,o,t,e){return Promise.resolve(o).then(function(e){return t?f.resolveUrl(e,t):e}).then(e||f.getAndEncode).then(function(e){return n.replace((t=o,new RegExp(`(url\\(['"]?)(${f.escape(t)})(['"]?\\))`,"g")),`$1${e}$3`);var t})}})(),e={resolveAll:function(){return t().then(function(e){return Promise.all(e.map(function(e){return e.resolve()}))}).then(function(e){return e.join("\n")})},impl:{readAll:t}};function t(){return Promise.resolve(f.asArray(document.styleSheets)).then(function(e){let n=[];return e.forEach(function(t){if("cssRules"in Object.getPrototypeOf(t))try{f.asArray(t.cssRules||[]).forEach(n.push.bind(n))}catch(e){console.error("domtoimage: Error while reading CSS rules from "+t.href,e.toString())}}),n}).then(function(e){return e.filter(function(e){return e.type===CSSRule.FONT_FACE_RULE}).filter(function(e){return r.shouldProcess(e.style.getPropertyValue("src"))})}).then(function(e){return e.map(t)});function t(t){return{resolve:function(){var e=(t.parentStyleSheet||{}).href;return r.inlineAll(t.cssText,e)},src:function(){return t.style.getPropertyValue("src")}}}}let n={inlineAll:function t(e){if(!f.isElement(e))return Promise.resolve(e);return n(e).then(function(){return f.isHTMLImageElement(e)?o(e).inline():Promise.all(f.asArray(e.childNodes).map(function(e){return t(e)}))});function n(o){let e=["background","background-image"],t=e.map(function(t){let e=o.style.getPropertyValue(t),n=o.style.getPropertyPriority(t);return e?r.inlineAll(e).then(function(e){o.style.setProperty(t,e,n)}):Promise.resolve()});return Promise.all(t).then(function(){return o})}},impl:{newImage:o}};function o(n){return{inline:function(e){if(f.isDataUrl(n.src))return Promise.resolve();return Promise.resolve(n.src).then(e||f.getAndEncode).then(function(t){return new Promise(function(e){n.onload=e,n.onerror=e,n.src=t})})}}}let s={copyDefaultStyles:!0,imagePlaceholder:void 0,cacheBust:!1,useCredentials:!1,useCredentialsFilters:[],httpTimeout:3e4,styleCaching:"strict",corsImg:void 0,adjustClonedNode:void 0},a={toSvg:d,toPng:function(e,t){return i(e,t).then(function(e){return e.toDataURL()})},toJpeg:function(e,t){return i(e,t).then(function(e){return e.toDataURL("image/jpeg",(t?t.quality:void 0)||1)})},toBlob:function(e,t){return i(e,t).then(f.canvasToBlob)},toPixelData:function(t,e){return i(t,e).then(function(e){return e.getContext("2d").getImageData(0,0,f.width(t),f.height(t)).data})},toCanvas:i,impl:{fontFaces:e,images:n,util:f,inliner:r,urlCache:[],options:{}}},c=(l.domtoimage=a,("undefined"!=typeof Node?Node.ELEMENT_NODE:void 0)||1),m=(void 0!==l?l.getComputedStyle:void 0)||("undefined"!=typeof window?window.getComputedStyle:void 0)||globalThis.getComputedStyle,u=(void 0!==l?l.atob:void 0)||("undefined"!=typeof window?window.atob:void 0)||globalThis.atob;function d(e,r){let t=a.impl.util.getWindow(e);var n=r=r||{};void 0===n.copyDefaultStyles?a.impl.options.copyDefaultStyles=s.copyDefaultStyles:a.impl.options.copyDefaultStyles=n.copyDefaultStyles,a.impl.options.imagePlaceholder=(void 0===n.imagePlaceholder?s:n).imagePlaceholder,a.impl.options.cacheBust=(void 0===n.cacheBust?s:n).cacheBust,a.impl.options.corsImg=(void 0===n.corsImg?s:n).corsImg,a.impl.options.useCredentials=(void 0===n.useCredentials?s:n).useCredentials,a.impl.options.useCredentialsFilters=(void 0===n.useCredentialsFilters?s:n).useCredentialsFilters,a.impl.options.httpTimeout=(void 0===n.httpTimeout?s:n).httpTimeout,a.impl.options.styleCaching=(void 0===n.styleCaching?s:n).styleCaching;let i=[];return Promise.resolve(e).then(function(e){if(e.nodeType===c)return e;var t=e,n=e.parentNode,o=document.createElement("span");return n.replaceChild(o,t),o.append(e),i.push({parent:n,child:t,wrapper:o}),o}).then(function(e){return function l(t,s,r,u){let e=s.filter;if(t===h||f.isHTMLScriptElement(t)||f.isHTMLStyleElement(t)||f.isHTMLLinkElement(t)||null!==r&&e&&!e(t))return Promise.resolve();return Promise.resolve(t).then(n).then(o).then(function(e){return c(e,a(t))}).then(i).then(function(e){return d(e,t)});function n(e){return f.isHTMLCanvasElement(e)?f.makeImage(e.toDataURL()):e.cloneNode(!1)}function o(e){return s.adjustClonedNode&&s.adjustClonedNode(t,e,!1),Promise.resolve(e)}function i(e){return s.adjustClonedNode&&s.adjustClonedNode(t,e,!0),Promise.resolve(e)}function a(e){return f.isElementHostForOpenShadowRoot(e)?e.shadowRoot:e}function c(n,e){let o=t(e),r=Promise.resolve();if(0!==o.length){let t=m(i(e));f.asArray(o).forEach(function(e){r=r.then(function(){return l(e,s,t,u).then(function(e){e&&n.appendChild(e)})})})}return r.then(function(){return n});function i(e){return f.isShadowRoot(e)?e.host:e}function t(t){if(f.isShadowSlotElement(t)){let e=t.assignedNodes();if(e&&0<e.length())return e}return t.childNodes}}function d(u,a){return!f.isElement(u)||f.isShadowSlotElement(a)?Promise.resolve(u):Promise.resolve().then(e).then(t).then(n).then(o).then(function(){return u});function e(){function o(e,t){t.font=e.font,t.fontFamily=e.fontFamily,t.fontFeatureSettings=e.fontFeatureSettings,t.fontKerning=e.fontKerning,t.fontSize=e.fontSize,t.fontStretch=e.fontStretch,t.fontStyle=e.fontStyle,t.fontVariant=e.fontVariant,t.fontVariantCaps=e.fontVariantCaps,t.fontVariantEastAsian=e.fontVariantEastAsian,t.fontVariantLigatures=e.fontVariantLigatures,t.fontVariantNumeric=e.fontVariantNumeric,t.fontVariationSettings=e.fontVariationSettings,t.fontWeight=e.fontWeight}function e(e,t){let n=m(e);n.cssText?(t.style.cssText=n.cssText,o(n,t.style)):(y(s,e,n,r,t),null===r&&(["inset-block","inset-block-start","inset-block-end"].forEach(e=>t.style.removeProperty(e)),["left","right","top","bottom"].forEach(e=>{t.style.getPropertyValue(e)&&t.style.setProperty(e,"0px")})))}e(a,u)}function t(){let s=f.uid();function t(r){let i=m(a,r),l=i.getPropertyValue("content");if(""!==l&&"none"!==l){let e=u.getAttribute("class")||"",t=(u.setAttribute("class",e+" "+s),document.createElement("style"));function n(){let e=`.${s}:`+r,t=(i.cssText?n:o)();return document.createTextNode(e+`{${t}}`);function n(){return`${i.cssText} content: ${l};`}function o(){let e=f.asArray(i).map(t).join("; ");return e+";";function t(e){let t=i.getPropertyValue(e),n=i.getPropertyPriority(e)?" !important":"";return e+": "+t+n}}}t.appendChild(n()),u.appendChild(t)}}[":before",":after"].forEach(function(e){t(e)})}function n(){f.isHTMLTextAreaElement(a)&&(u.innerHTML=a.value),f.isHTMLInputElement(a)&&u.setAttribute("value",a.value)}function o(){f.isSVGElement(u)&&(u.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.isSVGRectElement(u))&&["width","height"].forEach(function(e){let t=u.getAttribute(e);t&&u.style.setProperty(e,t)})}}}(e,r,null,t)}).then(r.disableEmbedFonts?Promise.resolve(e):p).then(g).then(function(t){r.bgcolor&&(t.style.backgroundColor=r.bgcolor);r.width&&(t.style.width=r.width+"px");r.height&&(t.style.height=r.height+"px");r.style&&Object.keys(r.style).forEach(function(e){t.style[e]=r.style[e]});let e=null;"function"==typeof r.onclone&&(e=r.onclone(t));return Promise.resolve(e).then(function(){return t})}).then(function(e){let n=r.width||f.width(e),o=r.height||f.height(e);return Promise.resolve(e).then(function(e){return e.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),(new XMLSerializer).serializeToString(e)}).then(f.escapeXhtml).then(function(e){var t=(f.isDimensionMissing(n)?' width="100%"':` width="${n}"`)+(f.isDimensionMissing(o)?' height="100%"':` height="${o}"`);return`<svg xmlns="http://www.w3.org/2000/svg"${(f.isDimensionMissing(n)?"":` width="${n}"`)+(f.isDimensionMissing(o)?"":` height="${o}"`)}><foreignObject${t}>${e}</foreignObject></svg>`}).then(function(e){return"data:image/svg+xml;charset=utf-8,"+e})}).then(function(e){for(;0<i.length;){var t=i.pop();t.parent.replaceChild(t.child,t.wrapper)}return e}).then(function(e){return a.impl.urlCache=[],(()=>{h&&(document.body.removeChild(h),h=null),v&&clearTimeout(v),v=setTimeout(()=>{v=null,w={}},2e4)})(),e})}function i(r,i){return d(r,i=i||{}).then(f.makeImage).then(function(e){var t="number"!=typeof i.scale?1:i.scale,n=((e,t)=>{let n=i.width||f.width(e),o=i.height||f.height(e);return f.isDimensionMissing(n)&&(n=f.isDimensionMissing(o)?300:2*o),f.isDimensionMissing(o)&&(o=n/2),(e=document.createElement("canvas")).width=n*t,e.height=o*t,i.bgcolor&&((t=e.getContext("2d")).fillStyle=i.bgcolor,t.fillRect(0,0,e.width,e.height)),e})(r,t),o=n.getContext("2d");return o.msImageSmoothingEnabled=!1,o.imageSmoothingEnabled=!1,e&&(o.scale(t,t),o.drawImage(e,0,0)),n})}let h=null;function p(n){return e.resolveAll().then(function(e){var t;return""!==e&&(t=document.createElement("style"),n.appendChild(t),t.appendChild(document.createTextNode(e))),n})}function g(e){return n.inlineAll(e).then(function(){return e})}function y(e,t,i,l,n){let s=a.impl.options.copyDefaultStyles?((t,e)=>{var n,o=(e=>("relaxed"!==t.styleCaching?e:e.filter((e,t,n)=>0===t||t===n.length-1)).join(">"))(e=(e=>{var t=[];do{if(e.nodeType===c){var n=e.tagName;if(t.push(n),E.includes(n))break}}while(e=e.parentNode);return t})(e));{if(w[o])return w[o];e=((e,t)=>{let n=e.body;do{var o=t.pop(),o=e.createElement(o);n.appendChild(o),n=o}while(0<t.length);return n.textContent="​",n})((n=(()=>{if(h)return h.contentWindow;t=document.characterSet||"UTF-8",e=(e=document.doctype)?(`<!DOCTYPE ${s(e.name)} ${s(e.publicId)} `+s(e.systemId)).trim()+">":"",(h=document.createElement("iframe")).id="domtoimage-sandbox-"+f.uid(),h.style.visibility="hidden",h.style.position="fixed",document.body.appendChild(h);var e,t,n=h,o="domtoimage-sandbox";try{return n.contentWindow.document.write(e+`<html><head><meta charset='${t}'><title>${o}</title></head><body></body></html>`),n.contentWindow}catch(e){}var r=document.createElement("meta");r.setAttribute("charset",t);try{var i=document.implementation.createHTMLDocument(o),l=(i.head.appendChild(r),e+i.documentElement.outerHTML);return n.setAttribute("srcdoc",l),n.contentWindow}catch(e){}return n.contentDocument.head.appendChild(r),n.contentDocument.title=o,n.contentWindow;function s(e){var t;return e?((t=document.createElement("div")).innerText=e,t.innerHTML):""}})()).document,e),n=((e,t)=>{let n={},o=e.getComputedStyle(t);return f.asArray(o).forEach(function(e){n[e]="width"===e||"height"===e?"auto":o.getPropertyValue(e)}),n})(n,e);var r=e;do{var i=r.parentElement;null!==i&&i.removeChild(r),r=i}while(r&&"BODY"!==r.tagName);return w[o]=n}})(e,t):{},u=n.style;f.asArray(i).forEach(function(e){var t,n=i.getPropertyValue(e),o=s[e],r=l?l.getPropertyValue(e):void 0;u.getPropertyValue(e)||(n!==o||l&&n!==r)&&(o=i.getPropertyPriority(e),r=u,n=n,o=o,t=0<=["background-clip"].indexOf(e=e),o?(r.setProperty(e,n,o),t&&r.setProperty("-webkit-"+e,n,o)):(r.setProperty(e,n),t&&r.setProperty("-webkit-"+e,n)))})}let v=null,w={},E=["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DETAILS","DIALOG","DD","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SVG","TABLE","UL","math","svg","BODY","HEAD","HTML"]})(typeof window!=="undefined"?window:globalThis);; return (typeof window!=="undefined"?window.domtoimage:undefined); })(); } catch(e) { console.error("dom-to-image init failed", e); }
/* eslint-enable */

// ── Brand Assets (embedded) ───────────────────────────────────────────────────
const LOGO             = "/logos/shield-green.png";
const LOGO_SHIELD_GOLD = "/logos/shield-gold.png";
const LOGO_WORDMARK    = "/logos/wordmark-gold.png";

// ── Brand Themes ──────────────────────────────────────────────────────────────
const BRANDS = {
  granara: {
    id: "granara",
    name: "GRANARA",
    cardBg:      "#002621",
    cardMid:     "#013A34",
    cardBorder:  "#AF965D",
    cardGold:    "#AF965D",
    cardGoldDim: "#65562E",
    headerGrad:  "linear-gradient(90deg,#001a17 0%,#013A34 100%)",
    sectionBg:   "#013A3444",
    logoHeader:  LOGO_WORDMARK,
    logoFooter:  LOGO_SHIELD_GOLD,
    logoHeaderH: 44,
    logoFooterH: 36,
    footerUrl:   "app.gtrd.com.br/relatorios",
    accentPos:   "#6fcf97",
    accentNeg:   "#eb5757",
    // ExportTab compat aliases
    accent:      "#AF965D",
    commodityStyle: { background:"linear-gradient(90deg,#013A34,#002621)", borderBottom:"1px solid #AF965D44" },
  },
  getreide: {
    id: "getreide",
    name: "GETREIDE COMMODITIES",
    cardBg:      "#0d2e0d",
    cardMid:     "#1C8152",
    cardBorder:  "#FFD768",
    cardGold:    "#FFD768",
    cardGoldDim: "#BFD730",
    headerGrad:  "linear-gradient(90deg,#0d2e0d 0%,#1C8152 100%)",
    sectionBg:   "#1C815222",
    logoHeader:  "/logos/gtrd-wordmark1.png",
    logoFooter:  "/logos/gtrd-shield.png",
    logoHeaderH: 52,
    logoFooterH: 60,
    footerUrl:   "app.gtrd.com.br/relatorios",
    accentPos:   "#6fcf97",
    accentNeg:   "#eb5757",
    // ExportTab compat aliases
    accent:      "#FFD768",
    commodityStyle: { background:"linear-gradient(90deg,#1C8152,#0d2e0d)", borderBottom:"1px solid #FFD76844" },
  },
};

const ICON_CORN        = "/logos/icon-corn.png";
const ICON_SOY         = "/logos/icon-soy.png";

// ── Brand Colors ──────────────────────────────────────────────────────────────
const G = {
  darkGreen: "#002621", midGreen: "#013A34", slateGreen: "#2F3F3C",
  cream: "#EFE8D8", gold: "#AF965D", goldDark: "#65562E",
};

// ── Ano-safra (marketing year) ────────────────────────────────────────────────
const MY_MON = { JAN:0,FEB:1,MAR:2,APR:3,MAY:4,JUN:5,JUL:6,AUG:7,SEP:8,OCT:9,NOV:10,DEC:11 };

// "AUG 27, 2026" → Date (UTC)
function parseUSDate(s) {
  const m = /([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s*(\d{4})/.exec(s || "");
  const mon = m ? MY_MON[m[1].toUpperCase()] : null;
  return mon == null ? null : new Date(Date.UTC(+m[3], mon, +m[2]));
}

// "08/27/2026" (MM/DD/YYYY) → Date (UTC)
function parseMDY(s) {
  const p = String(s || "").split("/");
  return p.length === 3 ? new Date(Date.UTC(+p[2], +p[0]-1, +p[1])) : null;
}

// "Sep 2025/Aug 2026" → rótulos do ano-safra + data-fim
function myFromString(my) {
  const m = /([A-Za-z]{3})[a-z]*\s+(\d{4})\s*\/\s*([A-Za-z]{3})[a-z]*\s+(\d{4})/.exec(my || "");
  const endMon = m ? MY_MON[m[3].toUpperCase()] : null;
  if (endMon == null) return null;
  const y0 = +m[2], y1 = +m[4];
  const full  = (a,b) => `${a}/${String(b).slice(-2)}`;
  const short = (a,b) => `${String(a).slice(-2)}/${String(b).slice(-2)}`;
  return {
    label: full(y0,y1),   prev: full(y0-1,y1-1),   next: full(y0+1,y1+1),
    short: short(y0,y1),  shortPrev: short(y0-1,y1-1), shortNext: short(y0+1,y1+1),
    end: new Date(Date.UTC(y1, endMon+1, 0)),  // último dia do mês final do MY
  };
}

// Ano-safra de milho/soja (1º set – 31 ago) que contém a data informada
function mySepAug(date) {
  if (!(date instanceof Date) || isNaN(date)) return null;
  const y0 = date.getUTCMonth() >= 8 ? date.getUTCFullYear() : date.getUTCFullYear() - 1;
  return myFromString(`Sep ${y0}/Aug ${y0+1}`);
}

// Semanas até o fim do ano-safra (fracionário — use assim no ritmo necessário)
function weeksLeft(from, end) {
  return (from && end) ? Math.max(0, (end - from) / 6048e5) : null;
}

// ── Parsers ───────────────────────────────────────────────────────────────────
function parseAMS(text) {
  const lines = text.split("\n").map(l => l.replace(/\r/g, ""));
  let result = { corn: {}, soy: {}, reportDate: "", weekEnding: "" };

  // Extract week ending date — try multiple patterns
  const weekPatterns = [
    /REPORTED IN WEEK ENDING[:\s]+(\w+\.?\s+\d+,?\s*\d{4})/i,
    /WEEK\s+ENDING[:\s]+(\w+\.?\s+\d+,?\s*\d{4})/i,
    /ENDING\s+(\w+\.?\s+\d+,?\s*\d{4})/i,
  ];
  for (const re of weekPatterns) {
    const m = text.match(re);
    if (m) { result.weekEnding = m[1].trim(); break; }
  }

  // Report date
  const dateMatch = text.match(/Washington[^,\n]*,?\s*(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[,\s]+(\w+\.?\s+\d+,\s*\d{4})/i);
  if (dateMatch) result.reportDate = dateMatch[2];

  // Helper: extract all numbers from a string
  const nums = s => (s.match(/[\d,]+/g) || []).map(n => n.replace(/,/g, "")).filter(n => n.length >= 3);

  // Strategy 1: lines where crop name and numbers are on same line
  for (const line of lines) {
    const trimmed = line.trim();

    if (!result.corn.semanaAtual && /^CORN\b/i.test(trimmed)) {
      const n = nums(trimmed.replace(/^CORN[^0-9]*/i, ""));
      if (n.length >= 4) {
        result.corn = { semanaAtual:n[0], semanaAnterior:n[1], anoAnterior:n[2], acumulado2526:n[3], acumulado2425:n[4]||"" };
      }
    }

    if (!result.soy.semanaAtual && /^SOYBEANS?\b/i.test(trimmed)) {
      const n = nums(trimmed.replace(/^SOYBEANS?[^0-9]*/i, ""));
      if (n.length >= 4) {
        result.soy = { semanaAtual:n[0], semanaAnterior:n[1], anoAnterior:n[2], acumulado2526:n[3], acumulado2425:n[4]||"" };
      }
    }
  }

  // Strategy 2 fallback — crop name on one line, numbers on next
  if (!result.corn.semanaAtual || !result.soy.semanaAtual) {
    let lastLabel = "";
    for (const line of lines) {
      const trimmed = line.trim();
      if (/^CORN\b/i.test(trimmed) && !/\d/.test(trimmed)) { lastLabel = "corn"; continue; }
      if (/^SOYBEANS?\b/i.test(trimmed) && !/\d/.test(trimmed)) { lastLabel = "soy"; continue; }
      const n = nums(trimmed);
      if (n.length >= 4) {
        if (lastLabel === "corn" && !result.corn.semanaAtual) {
          result.corn = { semanaAtual:n[0], semanaAnterior:n[1], anoAnterior:n[2], acumulado2526:n[3], acumulado2425:n[4]||"" };
          lastLabel = "";
        } else if (lastLabel === "soy" && !result.soy.semanaAtual) {
          result.soy = { semanaAtual:n[0], semanaAnterior:n[1], anoAnterior:n[2], acumulado2526:n[3], acumulado2425:n[4]||"" };
          lastLabel = "";
        }
      }
    }
  }

  // Strategy 3 — if still nothing, log raw for debugging (dev only)
  if (!result.corn.semanaAtual) {
    console.warn("[parseAMS] CORN not found. First 3000 chars:", text.slice(0, 3000));
  }

  return result;
}

// ── Crop Progress (NASS prog*.txt) ───────────────────────────────────────────
// Estrutura de cada tabela de estágio:
//   "Corn Mature - Selected States"
//   ...cabeçalho...  ano passado : sem. passada : atual : média 5 anos
//   "18 States ......:    (NA)     83     91     91"
//
// O parser lê a tabela pela POSIÇÃO das colunas, delimitada pelo próprio título,
// em vez de procurar por regex "a primeira linha 18 States que tenha só números".
// Isso cobre:
//  • códigos do NASS no lugar de números — (NA) não disponível, (D), (Z), (X), "-".
//    Caso real: o shutdown do governo dos EUA (out–nov/2025) deixou sem relatório
//    as semanas equivalentes de 2025, então a coluna "ano passado" vem "(NA)".
//    O regex antigo exigia número nessa coluna, pulava a linha correta e casava
//    a "18 States" da próxima tabela numérica — a de CONDIÇÕES (VP P F G E).
//  • quebras de linha CRLF: o antigo corte de seção por "\n\n" nunca casava e a
//    "seção" de cada estágio ia até o fim do arquivo.

const NASS_TITLE_RE = /-\s*Selected States\b/i;          // "Corn Mature - Selected States"
const NASS_TOTAL_RE = /^\s*\d+\s+States\b/i;             // "18 States ......:"

// Linhas de uma tabela: do título dela até o título da tabela seguinte
function nassTable(lines, title) {
  const head = new RegExp("^\\s*" + title.trim().replace(/\s+/g, "\\s+") + "\\b", "i");
  let start = lines.findIndex(l => head.test(l) && NASS_TITLE_RE.test(l));
  if (start === -1) start = lines.findIndex(l => head.test(l));   // layout fora do padrão
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (NASS_TITLE_RE.test(lines[i])) { end = i; break; }
  }
  return lines.slice(start, end);
}

// Tokens crus de uma linha "rótulo .....: v1 v2 v3 ..." (primeira que casar)
function nassRow(tableLines, labelRe) {
  const line = (tableLines || []).find(l => labelRe.test(l));
  if (!line) return null;
  const i = line.indexOf(":");
  if (i === -1) return null;
  return line.slice(i + 1).trim().split(/\s+/).filter(Boolean);
}

const nassIsNA = tok => /^\(?[A-Z]{1,2}\)?$/.test(tok);   // (NA) NA (D) (Z) (X)

function parseCropProgress(text) {
  const result = { date: "", corn: {}, soy: {}, anoPassadoNA: false };
  const lines = String(text || "").replace(/\r\n?/g, "\n").split("\n");

  const dateMatch = String(text || "").match(/Released\s+(\w+\s+\d+,\s*\d+)/i);
  if (dateMatch) result.date = dateMatch[1];

  // Linha de total ("18 States") → { anoPassado, semPassada, atual, media5 }
  function progress(title) {
    const v = nassRow(nassTable(lines, title), NASS_TOTAL_RE);
    if (!v) return null;
    if (v.length !== 4) {
      // Não chuta posição: melhor deixar vazio do que publicar coluna trocada
      console.warn(`[parseCropProgress] ${title}: esperava 4 colunas, veio ${v.length}:`, v);
      return null;
    }
    if (nassIsNA(v[0])) result.anoPassadoNA = true;
    const cell = tok => (/^\d+$/.test(tok) ? tok : "");   // "-" e códigos → vazio
    return { anoPassado: cell(v[0]), semPassada: cell(v[1]), atual: cell(v[2]), media5: cell(v[3]) };
  }

  const STAGES = {
    corn: [
      ["plantado",       "Corn Planted"],
      ["emergido",       "Corn Emerged"],
      ["embonecamento",  "Corn Silking"],
      ["pastoso",        "Corn Dough"],
      ["formacaoDentes", "Corn Dented"],
      ["maduro",         "Corn Mature"],
      ["colhido",        "Corn Harvested"],
    ],
    soy: [
      ["plantado",       "Soybeans Planted"],
      ["emergido",       "Soybeans Emerged"],
      ["florescendo",    "Soybeans Blooming"],
      ["vaginando",      "Soybeans Setting Pods"],
      ["quedaFolhas",    "Soybeans Dropping Leaves"],
      ["colhido",        "Soybeans Harvested"],
    ],
  };
  for (const crop of ["corn", "soy"]) {
    for (const [key, title] of STAGES[crop]) {
      const row = progress(title);
      if (row) result[crop][key] = row;
    }
  }

  const cornCond = parseConditionBlock(lines, "Corn Condition");
  const soyCond  = parseConditionBlock(lines, "Soybean Condition");
  if (cornCond._anoPassadoNA || soyCond._anoPassadoNA) result.anoPassadoNA = true;
  delete cornCond._anoPassadoNA; delete soyCond._anoPassadoNA;
  Object.assign(result.corn, cornCond);
  Object.assign(result.soy,  soyCond);

  return result;
}

// Condições (Bom/Regular/Ruim) lidas só dentro da tabela do título informado —
// "18 States" (atual), "Previous week" (semPassada) e "Previous year" (anoPassado),
// colunas VP P F G E. "-" = zero no NASS; (NA) etc. = não disponível → vazio.
function parseConditionBlock(textOrLines, title) {
  const out = {};
  const lines = Array.isArray(textOrLines)
    ? textOrLines
    : String(textOrLines || "").replace(/\r\n?/g, "\n").split("\n");
  const table = nassTable(lines, title);
  if (!table) return out;

  const val  = tok => (tok === "-" ? 0 : /^\d+$/.test(tok) ? +tok : null);
  const five = r => (r && r.length === 5 ? r.map(val) : null);
  const cur  = five(nassRow(table, NASS_TOTAL_RE));
  if (!cur) return out;
  const pyRaw = nassRow(table, /^\s*Previous year\b/i);
  const pw = five(nassRow(table, /^\s*Previous week\b/i));
  const py = five(pyRaw);
  if (pyRaw && pyRaw.some(nassIsNA)) out._anoPassadoNA = true;

  const sum = (r, ...idx) => {
    if (!r) return "";
    const vs = idx.map(i => r[i]);
    return vs.some(v => v === null) ? "" : String(vs.reduce((a, b) => a + b, 0));
  };
  out.bom     = { atual: sum(cur, 3, 4), semPassada: sum(pw, 3, 4), anoPassado: sum(py, 3, 4) };
  out.regular = { atual: sum(cur, 2),    semPassada: sum(pw, 2),    anoPassado: sum(py, 2)    };
  out.ruim    = { atual: sum(cur, 0, 1), semPassada: sum(pw, 0, 1), anoPassado: sum(py, 0, 1) };
  return out;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const toNum = v => parseFloat(String(v||"").replace(/,/g,"").replace(".","").replace(",",".")) || 0;
const fmtBR = v => {
  const n = parseFloat(String(v||"").replace(/,/g,""));
  return isNaN(n)||v===""?"—":Math.round(n).toLocaleString("pt-BR");
};
const pctDiff = (a,b) => {
  const na=parseFloat(String(a).replace(/,/g,"")), nb=parseFloat(String(b).replace(/,/g,""));
  if(!nb) return null;
  return (((na-nb)/nb)*100).toFixed(2);
};

// ── Sub-components ────────────────────────────────────────────────────────────
const GoldLine = () => (
  <div style={{height:1,background:`linear-gradient(90deg,${G.goldDark}44,${G.gold},${G.goldDark}44)`,margin:"10px 0"}}/>
);

function FField({label,value,onChange,sm,ph}) {
  return (
    <div style={{marginBottom:sm?4:8}}>
      <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em",marginBottom:2}}>{label}</div>
      <input value={value} onChange={e=>onChange(e.target.value)} placeholder={ph||"—"}
        style={{width:"100%",background:"rgba(0,0,0,0.25)",border:`1px solid ${G.goldDark}88`,
          borderRadius:3,padding:sm?"4px 7px":"6px 9px",color:"#ffffff",
          fontFamily:"'Courier New',monospace",fontSize:sm?11:13,boxSizing:"border-box",outline:"none"}}
        onFocus={e=>e.target.style.borderColor=G.gold}
        onBlur={e=>e.target.style.borderColor=`${G.goldDark}88`}
      />
    </div>
  );
}

function Row({label,value,bold,accent}) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
      padding:"4px 0",borderBottom:`1px solid ${G.goldDark}22`}}>
      <span style={{fontSize:10,fontFamily:"'Cinzel',serif",letterSpacing:"0.05em",
        color:accent?G.gold:G.cream+"99",textTransform:"uppercase"}}>{label}</span>
      <span style={{fontSize:bold?14:12,fontFamily:"'Courier New',monospace",
        fontWeight:bold?"bold":"normal",color:bold?G.cream:G.cream+"cc"}}>{value}</span>
    </div>
  );
}

function SectionBar({label}) {
  return (
    <div style={{background:G.midGreen,borderLeft:`3px solid ${G.gold}`,
      padding:"4px 10px",marginBottom:5,marginTop:6}}>
      <span style={{fontSize:9,fontFamily:"'Cinzel',serif",letterSpacing:"0.12em",color:G.gold}}>{label}</span>
    </div>
  );
}

function CardShell({icon,title,subtitle,children}) {
  return (
    <div style={{flex:1,minWidth:300,background:`linear-gradient(155deg,${G.darkGreen},${G.midGreen})`,
      border:`1px solid ${G.goldDark}`,borderRadius:2,overflow:"hidden"}}>
      <div style={{background:`linear-gradient(90deg,${G.darkGreen},${G.slateGreen}66)`,
        borderBottom:`2px solid ${G.gold}`,padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
        <img src={icon} style={{width:28,height:28,filter:"invert(1) sepia(1) saturate(2) hue-rotate(5deg)",opacity:.85}} alt="" />
        <div>
          <div style={{fontFamily:"'Cinzel',serif",fontSize:17,letterSpacing:"0.2em",color:G.cream}}>{title}</div>
          <div style={{fontSize:9,color:G.gold,letterSpacing:"0.12em"}}>{subtitle}</div>
        </div>
      </div>
      {children}
    </div>
  );
}

// ── Export Card ───────────────────────────────────────────────────────────────
function ExportCard({label,icon,data,onUpdate,reportDate}) {
  const MY    = mySepAug(parseUSDate(reportDate)) || {};
  const S     = MY.short     || "";
  const SP    = MY.shortPrev || "";
  const semAuto = MY.end ? weeksLeft(parseUSDate(reportDate), MY.end) : null;
  const acum  = parseFloat(data.acumulado2526||0);
  const exp   = parseFloat(data.expectativa||0);
  const sem   = parseFloat(String(data.semanas).replace(",","."))
                || (semAuto ? Math.round(semAuto*10)/10 : 0);
  const pend  = exp-acum;
  const semEsp= sem?(pend/sem):0;
  const dSem  = pctDiff(data.semanaAtual,data.semanaAnterior);
  const dAcum = pctDiff(data.acumulado2526,data.acumulado2425);
  const arrow = v => parseFloat(v)>=0?"▲":"▼";
  const col   = v => parseFloat(v)>=0?"#6fcf97":"#eb5757";

  return (
    <CardShell icon={icon} title={label} subtitle={`EM TONELADAS MÉTRICAS · ATÉ ${reportDate||"—"}`}>
      <div style={{display:"flex"}}>
        {/* inputs */}
        <div style={{flex:1,padding:"12px 12px 12px 14px",borderRight:`1px solid ${G.goldDark}22`}}>
          <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.12em",marginBottom:6}}>DADOS</div>
          <FField label="Semana Atual"       value={data.semanaAtual||""}    onChange={v=>onUpdate("semanaAtual",v)} />
          <FField label="Semana Anterior"    value={data.semanaAnterior||""} onChange={v=>onUpdate("semanaAnterior",v)} />
          <FField label={`Ano Anterior ${SP}`} value={data.anoAnterior||""}    onChange={v=>onUpdate("anoAnterior",v)} />
          <FField label={`Acumulado ${S}`}     value={data.acumulado2526||""}  onChange={v=>onUpdate("acumulado2526",v)} />
          <FField label={`Acumulado ${SP}`}    value={data.acumulado2425||""}  onChange={v=>onUpdate("acumulado2425",v)} />
          <GoldLine/>
          <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.12em",marginBottom:6}}>WASDE</div>
          <FField label="Expectativa Total"  value={data.expectativa||""}    onChange={v=>onUpdate("expectativa",v)} />
          <FField label="Semanas Restantes"  value={data.semanas||""}        onChange={v=>onUpdate("semanas",v)}
            ph={semAuto ? String(Math.round(semAuto*10)/10) : "—"} />
        </div>
        {/* preview */}
        <div style={{flex:1,padding:"12px 14px"}}>
          <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.12em",marginBottom:6}}>RELATÓRIO</div>
          <Row label="Semana Atual"   value={fmtBR(data.semanaAtual)} bold />
          <Row label="Sem. Anterior"  value={fmtBR(data.semanaAnterior)} />
          {dSem!==null&&<div style={{textAlign:"right",fontSize:10,color:col(dSem),fontFamily:"monospace"}}>{arrow(dSem)} {Math.abs(dSem)}%</div>}
          <Row label={`Ano Ant. ${SP}`} value={fmtBR(data.anoAnterior)} />
          <GoldLine/>
          <Row label={`Acum. ${S}`} value={fmtBR(data.acumulado2526)} bold accent />
          <Row label={`Acum. ${SP}`} value={fmtBR(data.acumulado2425)} />
          {dAcum!==null&&<div style={{textAlign:"right",fontSize:10,color:col(dAcum),fontFamily:"monospace"}}>{arrow(dAcum)} {Math.abs(dAcum)}%</div>}
          <GoldLine/>
          <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em",marginBottom:4}}>EMBARQUE</div>
          <Row label="Expectativa"    value={data.expectativa?Number(data.expectativa).toLocaleString("pt-BR"):"—"} />
          <Row label="Acumulado"      value={fmtBR(data.acumulado2526)} />
          <Row label="Pendente"       value={exp&&acum?Math.round(pend).toLocaleString("pt-BR"):"—"} bold />
          <Row label="Sem. Restantes" value={data.semanas||"—"} />
          <Row label="Sem. Esperado"  value={exp&&acum&&sem?Math.round(semEsp).toLocaleString("pt-BR"):"—"} bold accent />
        </div>
      </div>
    </CardShell>
  );
}

// ── Crop Card ─────────────────────────────────────────────────────────────────
const CORN_STAGES_LABELS = {
  plantado:"PLANTADO", emergido:"EMERGIDO", embonecamento:"EMBONECAMENTO", pastoso:"PASTOSO",
  formacaoDentes:"FORMAÇÃO DE DENTES", maduro:"MADURO", colhido:"COLHIDO",
};
const SOY_STAGES_LABELS = {
  plantado:"PLANTADO", emergido:"EMERGIDO", florescendo:"FLORESCENDO",
  vaginando:"EM FORMAÇÃO DE VAGENS", quedaFolhas:"QUEDA DAS FOLHAS", colhido:"COLHIDOS",
};
// dir: +1 → aumentar é POSITIVO (verde ao subir); -1 → aumentar é NEGATIVO (vermelho ao subir); 0 → neutro
const CONDITIONS = [
  {key:"bom",    label:"Bom / Excelente",   color:"#6fcf97", dir:+1},
  {key:"regular",label:"Regular",           color:G.cream+"99", dir:0},
  {key:"ruim",   label:"Ruim / Muito Ruim", color:"#eb5757", dir:-1},
];

// Cor da variação semana-a-semana conforme a direção semântica da categoria.
// Ex.: Bom subiu → verde; Bom caiu → vermelho; Ruim subiu → vermelho; Regular → neutro.
function condTrendColor(cond, prev, atual) {
  const a = parseInt(atual), p = parseInt(prev);
  if (isNaN(a) || isNaN(p) || cond.dir === 0 || a === p) return "#EFE8D8";
  const subiu = a > p;
  const positivo = cond.dir === +1 ? subiu : !subiu;
  return positivo ? "#6fcf97" : "#eb5757";
}

function CropCard({label,icon,isSoy,data,onUpdate,cropDate}) {
  const stageLabels = isSoy ? SOY_STAGES_LABELS : CORN_STAGES_LABELS;
  const activeStages = Object.entries(stageLabels).filter(([k]) => data[k]);

  return (
    <CardShell icon={icon} title={label} subtitle={`PROGRESSO · ATÉ ${cropDate||"—"}`}>
      <div style={{display:"flex"}}>
        {/* inputs */}
        <div style={{flex:1,padding:"12px 12px 12px 14px",borderRight:`1px solid ${G.goldDark}22`}}>
          {Object.entries(stageLabels).map(([k,lbl])=>(
            <div key={k} style={{marginBottom:8}}>
              <SectionBar label={lbl}/>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 6px"}}>
                <FField sm label="Atual %" value={data[k]?.atual||""} onChange={v=>onUpdate(k,"atual",v)} />
                <FField sm label="Sem. Pas." value={data[k]?.semPassada||""} onChange={v=>onUpdate(k,"semPassada",v)} />
                <FField sm label="Ano Pas." value={data[k]?.anoPassado||""} onChange={v=>onUpdate(k,"anoPassado",v)} />
                <FField sm label="Méd. 5A." value={data[k]?.media5||""} onChange={v=>onUpdate(k,"media5",v)} />
              </div>
            </div>
          ))}
          <GoldLine/>
          <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em",marginBottom:4}}>CONDIÇÕES</div>
          {CONDITIONS.map(c=>(
            <div key={c.key} style={{marginBottom:6}}>
              <div style={{fontSize:9,color:c.color,fontFamily:"'Cinzel',serif",marginBottom:2}}>{c.label}</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:"0 6px"}}>
                <FField sm label="Méd. 5A." value={data[c.key]?.media5||""} onChange={v=>onUpdate(c.key,"media5",v)} />
                <FField sm label="Ano Pas." value={data[c.key]?.anoPassado||""} onChange={v=>onUpdate(c.key,"anoPassado",v)} />
                <FField sm label="Sem. Pas." value={data[c.key]?.semPassada||""} onChange={v=>onUpdate(c.key,"semPassada",v)} />
                <FField sm label="Atual %" value={data[c.key]?.atual||""} onChange={v=>onUpdate(c.key,"atual",v)} />
              </div>
            </div>
          ))}
        </div>
        {/* preview */}
        <div style={{flex:1,padding:"12px 14px"}}>
          <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.12em",marginBottom:6}}>RELATÓRIO</div>
          {activeStages.length===0 && (
            <div style={{color:G.goldDark,fontSize:11,fontFamily:"'Cinzel',serif",marginTop:20,textAlign:"center"}}>
              Carregue os dados ou preencha à esquerda
            </div>
          )}
          {activeStages.map(([k,lbl])=>(
            <div key={k} style={{marginBottom:8}}>
              <SectionBar label={lbl}/>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px 0",padding:"0 4px"}}>
                {[["Atual",data[k]?.atual],["Ano Passado",data[k]?.anoPassado],
                  ["Sem. Passada",data[k]?.semPassada],["Média 5 Anos",data[k]?.media5]].map(([l,v])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:10,padding:"2px 4px"}}>
                    <span style={{color:G.cream+"77",fontFamily:"'Cinzel',serif"}}>{l}</span>
                    <span style={{color:"#ffffff",fontFamily:"monospace",
                      fontWeight:l==="Atual"?"bold":"normal"}}>{v?v+"%":"—"}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {Object.keys(data).some(k=>CONDITIONS.map(c=>c.key).includes(k)) && (
            <>
              <GoldLine/>
              <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",marginBottom:4}}>CONDIÇÕES</div>
              {CONDITIONS.map(c=>(
                <div key={c.key} style={{display:"flex",justifyContent:"space-between",
                  alignItems:"center",padding:"4px 0",borderBottom:`1px solid ${G.goldDark}22`}}>
                  <span style={{fontSize:10,fontFamily:"'Cinzel',serif",color:c.color}}>{c.label}</span>
                  <div style={{display:"flex",gap:6,fontFamily:"monospace",alignItems:"center"}}>
                    <span style={{fontSize:10,color:G.cream+"55"}}>{data[c.key]?.semPassada?data[c.key].semPassada+"%":"—"}</span>
                    <span style={{color:G.goldDark}}>→</span>
                    <span style={{fontSize:12,fontWeight:"bold",color:condTrendColor(c,data[c.key]?.semPassada,data[c.key]?.atual)}}>{data[c.key]?.atual?data[c.key].atual+"%":"—"}</span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </CardShell>
  );
}



// ── Export Card Renderers ─────────────────────────────────────────────────────

function fmtE(v) {
  const n = parseFloat(String(v||"").replace(/,/g,""));
  return isNaN(n)||v===""?"—":Math.round(n).toLocaleString("pt-BR");
}
function pctE(a,b){
  const na=parseFloat(String(a).replace(/,/g,"")),nb=parseFloat(String(b).replace(/,/g,""));
  if(!nb)return null;
  return (((na-nb)/nb)*100).toFixed(2);
}

// Shared card shell — dark green, logo header + footer
function CardShellExport({ children, logo, logoFooter, brand }) {
  const B = brand || BRANDS.granara;
  return (
    <div style={{
      background: B.cardBg,
      width:580,
      fontFamily:"'Helvetica Neue',Arial,sans-serif",
      borderRadius:6,
      overflow:"hidden",
      boxShadow:"0 4px 24px rgba(0,0,0,0.5)",
    }}>
      <div style={{
        background: B.headerGrad,
        borderBottom:`2px solid ${B.cardBorder}`,
        padding:"12px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
      }}>
        <img src={logo || B.logoHeader} style={{height: B.logoHeaderH || 44, objectFit:"contain", filter:"drop-shadow(0 2px 6px rgba(0,0,0,0.5))"}} alt={B.name} />
        <div style={{fontSize:8, color:`${B.cardGold}88`, letterSpacing:"0.2em"}}>FONTE: USDA</div>
      </div>

      {children}

      <div style={{
        background: B.cardBg,
        borderTop:`1px solid ${B.cardGoldDim}44`,
        padding:"8px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
      }}>
        <span style={{fontSize:9, color: B.cardGoldDim, letterSpacing:"0.12em", fontStyle:"italic"}}>
          {B.footerUrl}
        </span>
        <img src={logoFooter || B.logoFooter} style={{height: B.logoFooterH || 36, objectFit:"contain"}} alt={B.name} />
      </div>
    </div>
  );
}

function ExportCardExport({ label, icon, data, reportDate, logo, logoFooter, brand }) {
  const MY  = mySepAug(parseUSDate(reportDate)) || {};
  const L   = MY.label || "";
  const LP  = MY.prev  || "";
  const semAuto = MY.end ? weeksLeft(parseUSDate(reportDate), MY.end) : null;
  const B = brand || BRANDS.granara;
  const acum  = parseFloat(data.acumulado2526||0);
  const exp   = parseFloat(data.expectativa||0);
  const sem   = parseFloat(String(data.semanas).replace(",","."))
                || (semAuto ? Math.round(semAuto*10)/10 : 0);
  const pend  = exp - acum;
  const semEsp= sem ? pend/sem : 0;
  const dAcum = pctE(data.acumulado2526, data.acumulado2425);
  const dSem  = pctE(data.semanaAtual, data.semanaAnterior);
  const isPos = v => parseFloat(v) >= 0;
  const arrowCol = v => isPos(v) ? "#6fcf97" : "#eb5757";

  const Row = ({label:l, value, bold, accent}) => (
    <div style={{
      display:"flex", justifyContent:"space-between", alignItems:"baseline",
      padding:"6px 0", borderBottom:"1px solid #ffffff0a",
    }}>
      <span style={{
        fontSize:14, color: accent ? B.cardGold : "#b8c8b8",
        letterSpacing:"0.07em", textTransform:"uppercase",
        fontWeight: bold ? "600" : "normal",
      }}>{l}</span>
      <span style={{
        fontSize: bold ? 26 : 22,
        fontFamily:"'Courier New',monospace",
        fontWeight: bold ? "bold" : "normal",
        color: "#ffffff",
      }}>{value}</span>
    </div>
  );

  return (
    <CardShellExport logo={logo} logoFooter={logoFooter} brand={B}>
      {/* commodity header */}
      <div style={{
        ...B.commodityStyle,
        padding:"14px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <img src={icon} style={{
            width:36, height:36,
            filter:"invert(1) sepia(1) saturate(2) hue-rotate(5deg)", opacity:.9,
          }} alt={label} />
          <div>
            <div style={{fontSize:24, fontWeight:"bold", letterSpacing:"0.2em", color:"#EFE8D8"}}>{label}</div>
            <div style={{fontSize:11, color:B.cardGold, letterSpacing:"0.15em"}}>EM TONELADAS MÉTRICAS</div>
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:9, color:B.cardGoldDim, letterSpacing:"0.1em"}}>RELATÓRIO SEMANAL</div>
          <div style={{fontSize:13, color:B.cardGold, fontWeight:"bold", letterSpacing:"0.1em"}}>ATÉ {reportDate||"—"}</div>
        </div>
      </div>

      {/* body */}
      <div style={{padding:"14px 20px 10px"}}>
        <Row label="Semana Atual"       value={fmtE(data.semanaAtual)}    bold />
        <Row label="Semana Anterior"    value={fmtE(data.semanaAnterior)} />
        {dSem !== null && (
          <div style={{textAlign:"right", fontSize:15, fontFamily:"monospace",
            color:arrowCol(dSem), marginBottom:2}}>
            {isPos(dSem)?"▲":"▼"} {Math.abs(dSem)}% vs sem. anterior
          </div>
        )}
        <Row label={`Ano Anterior ${LP}`} value={fmtE(data.anoAnterior)} />

        {/* divider */}
        <div style={{height:1, background:"linear-gradient(90deg,#AF965D44,#AF965D,#AF965D44)", margin:"10px 0"}} />

        <Row label={`Acumulado ${L}`} value={fmtE(data.acumulado2526)} bold accent />
        <Row label={`Acumulado ${LP}`} value={fmtE(data.acumulado2425)} />
        {dAcum !== null && (
          <div style={{textAlign:"right", fontSize:12, fontFamily:"monospace",
            color:arrowCol(dAcum), fontWeight:"bold", marginBottom:2}}>
            {isPos(dAcum)?"▲":"▼"} {Math.abs(dAcum)}% acumulado
          </div>
        )}

        {/* embarque block */}
        <div style={{
          background:B.sectionBg, border:"1px solid #AF965D22",
          borderRadius:4, padding:"10px 14px", marginTop:10,
        }}>
          <div style={{fontSize:9, color:B.accent, letterSpacing:"0.15em",
            marginBottom:8, borderBottom:`1px solid ${B.accent}33`, paddingBottom:4}}>
            EMBARQUE
          </div>
          {[
            ["Expectativa de Embarque",   data.expectativa ? Number(data.expectativa).toLocaleString("pt-BR") : "—", false],
            ["Embarque Acumulado",         fmtE(data.acumulado2526), false],
            ["Embarque Pendente",          exp&&acum ? Math.round(pend).toLocaleString("pt-BR") : "—", true],
            ["Semanas Restantes",          data.semanas || (semAuto ? String(Math.round(semAuto*10)/10) : "—"), false],
            ["Embarque Semanal Esperado",  exp&&acum&&sem ? Math.round(semEsp).toLocaleString("pt-BR") : "—", true],
          ].map(([l,v,b]) => (
            <div key={l} style={{
              display:"flex", justifyContent:"space-between",
              padding:"4px 0", borderBottom:"1px solid #ffffff08",
            }}>
              <span style={{fontSize:14, color:"#b8c8b8", letterSpacing:"0.05em"}}>{l}</span>
              <span style={{
                fontSize: b ? 17 : 15,
                fontFamily:"monospace", fontWeight: b ? "bold" : "normal",
                color: "#ffffff",
              }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </CardShellExport>
  );
}

function CropCardExport({ label, icon, data, cropDate, logo, logoFooter, isSoy, brand, show5y }) {
  const B = brand || BRANDS.granara;
  const stageLabels = isSoy ? SOY_STAGES_LABELS : CORN_STAGES_LABELS;
  // Estágio "plantado" some quando atinge 100% (plantio concluído) — mantém "emergido"
  const plantioCompleto = parseInt(data.plantado?.atual) >= 100;
  const activeStages = Object.entries(stageLabels).filter(([k]) => {
    if (k === "plantado" && plantioCompleto) return false;
    return data[k]?.atual || data[k]?.anoPassado;
  });
  const hasConditions = CONDITIONS.some(c => data[c.key]?.atual);

  return (
    <CardShellExport logo={logo} logoFooter={logoFooter} brand={B}>
      {/* commodity header */}
      <div style={{
        ...B.commodityStyle,
        padding:"14px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <img src={icon} style={{
            width:36, height:36,
            filter:"invert(1) sepia(1) saturate(2) hue-rotate(5deg)", opacity:.9,
          }} alt={label} />
          <div>
            <div style={{fontSize:24, fontWeight:"bold", letterSpacing:"0.2em", color:"#EFE8D8"}}>{label}</div>
            <div style={{fontSize:11, color:B.cardGold, letterSpacing:"0.15em"}}>PROGRESSO DAS LAVOURAS EUA</div>
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:9, color:B.cardGoldDim, letterSpacing:"0.1em"}}>USDA CROP PROGRESS</div>
          <div style={{fontSize:13, color:B.cardGold, fontWeight:"bold", letterSpacing:"0.1em"}}>ATÉ {cropDate||"—"}</div>
        </div>
      </div>

      {/* conditions — dado mais importante, sempre no topo e com destaque */}
      {hasConditions && (
        <div style={{padding:"16px 20px 4px"}}>
          <div style={{
            background:B.cardBg, border:`1px solid ${B.accent}`,
            borderRadius:6, padding:"16px 18px",
            boxShadow:`0 0 0 1px ${B.accent}33`,
          }}>
            <div style={{fontSize:13, color:"#EFE8D8", letterSpacing:"0.14em", fontWeight:"bold", marginBottom:10}}>
              CONDIÇÕES DAS LAVOURAS
            </div>
            <div style={{
              display:"grid",
              gridTemplateColumns: show5y ? "1fr 64px 72px 72px 92px" : "1fr 72px 72px 92px",
              borderBottom:"1px solid #AF965D44", paddingBottom:6, marginBottom:2,
            }}>
              <span></span>
              {show5y && <span style={{fontSize:9, color:B.cardGold, letterSpacing:"0.06em", textAlign:"center", borderLeft:"1px solid #EFE8D822"}}>MÉD.5A</span>}
              <span style={{fontSize:9, color:B.cardGold, letterSpacing:"0.06em", textAlign:"center", borderLeft:"1px solid #EFE8D822"}}>ANO PAS.</span>
              <span style={{fontSize:9, color:B.cardGold, letterSpacing:"0.06em", textAlign:"center", borderLeft:"1px solid #EFE8D822"}}>SEM. PAS.</span>
              <span style={{fontSize:9, color:B.cardGold, letterSpacing:"0.06em", textAlign:"center", borderLeft:"1px solid #EFE8D822"}}>ATUAL</span>
            </div>
            {CONDITIONS.map(c => {
              const m5 = data[c.key]?.media5;
              const ap = data[c.key]?.anoPassado;
              const sp = data[c.key]?.semPassada;
              const at = data[c.key]?.atual;
              const trendCol = condTrendColor(c, sp, at);
              return (
                <div key={c.key} style={{
                  display:"grid",
                  gridTemplateColumns: show5y ? "1fr 64px 72px 72px 92px" : "1fr 72px 72px 92px",
                  alignItems:"center",
                  padding:"8px 0", borderBottom:"1px solid #ffffff10",
                }}>
                  <span style={{fontSize:16, fontWeight:"bold", color: c.color}}>
                    {c.label}
                  </span>
                  {show5y && (
                    <span style={{fontSize:29, fontFamily:"monospace", color:"#EFE8D866", textAlign:"center", borderLeft:"1px solid #EFE8D815"}}>
                      {m5 ? m5+"%" : "—"}
                    </span>
                  )}
                  <span style={{fontSize:29, fontFamily:"monospace", color:"#EFE8D888", textAlign:"center", borderLeft:"1px solid #EFE8D815"}}>
                    {ap ? ap+"%" : "—"}
                  </span>
                  <span style={{fontSize:29, fontFamily:"monospace", color:"#EFE8D8cc", textAlign:"center", borderLeft:"1px solid #EFE8D815"}}>
                    {sp ? sp+"%" : "—"}
                  </span>
                  <span style={{
                    display:"flex", alignItems:"baseline", justifyContent:"center", gap:4,
                    borderLeft:"1px solid #EFE8D815",
                  }}>
                    <span style={{color:B.cardGoldDim, fontSize:14}}>→</span>
                    <span style={{fontSize:29, fontFamily:"monospace", fontWeight:"bold", color: trendCol}}>
                      {at ? at+"%" : "—"}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* stages */}
      <div style={{padding:"14px 20px 10px"}}>
        {activeStages.length === 0 && (
          <div style={{color:B.cardGoldDim, fontSize:12, textAlign:"center", padding:"24px 0"}}>
            Sem dados carregados
          </div>
        )}
        {activeStages.map(([k, lbl]) => {
          const rows = [["Atual", data[k]?.atual], ["Ano Passado", data[k]?.anoPassado],
            ["Sem. Passada", data[k]?.semPassada]];
          if (show5y) rows.push(["Média 5 Anos", data[k]?.media5]);
          return (
          <div key={k} style={{marginBottom:10}}>
            <div style={{
              borderBottom:`1px solid #EFE8D822`,
              padding:"2px 2px 5px",
              marginBottom:8,
            }}>
              <span style={{fontSize:12, color:"#EFE8D899", letterSpacing:"0.16em", fontWeight:"normal"}}>{lbl}</span>
            </div>
            <div style={{display:"grid", gridTemplateColumns: show5y ? "1fr 1fr" : "1fr 1fr 1fr", gap:"2px 0", padding:"0 4px"}}>
              {rows.map(([l,v])=>(
                <div key={l} style={{display:"flex", justifyContent:"space-between", padding:"3px 8px"}}>
                  <span style={{fontSize:13, color:"#EFE8D877", letterSpacing:"0.05em"}}>{l}</span>
                  <span style={{
                    fontSize: l==="Atual" ? 24 : 20,
                    fontFamily:"monospace",
                    fontWeight: l==="Atual" ? "bold" : "normal",
                    color: l==="Atual" ? "#EFE8D8" : "#b8c8b8",
                  }}>{v ? v+"%" : "—"}</span>
                </div>
              ))}
            </div>
          </div>
          );
        })}
      </div>
    </CardShellExport>
  );
}

// PNG download — toSvg + canvas manual (compatível com CSS Grid e ambiente Vercel)
async function downloadCardPNG(elementId, filename) {
  const el = document.getElementById(elementId);
  if (!el) { alert('Elemento não encontrado: ' + elementId); return; }

  const domtoimage = window.domtoimage || __dtim__;
  if (!domtoimage) { alert('Biblioteca de imagem indisponível'); return; }

  // Inline todas as <img> como base64 para evitar cross-origin taint (logos)
  const imgs = [...el.querySelectorAll('img')];
  const origSrcs = imgs.map(img => img.src);
  await Promise.all(imgs.map(async (img) => {
    if (!img.src || img.src.startsWith('data:')) return;
    try {
      const res = await fetch(img.src);
      const blob = await res.blob();
      await new Promise(r => {
        const fr = new FileReader();
        fr.onload = e => { img.src = e.target.result; r(); };
        fr.readAsDataURL(blob);
      });
    } catch(_) {
      img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    }
  }));

  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

  // Helper: corre uma promise com timeout, para nunca travar em silêncio
  // (ex.: a fonte Cinzel é carregada via @import do Google Fonts; o
  // dom-to-image tenta inlinear o @font-face e isso pode travar por CORS)
  function withTimeout(promise, ms, label) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(`Tempo esgotado: ${label}`)), ms)),
    ]);
  }

  try {
    // toSvg gera o SVG; desenhamos manualmente no canvas (toBlob nativo é confiável)
    // disableEmbedFonts: true evita que a lib tente buscar os arquivos .woff2
    // do Google Fonts (fonts.gstatic.com) via XHR — essa busca pode falhar
    // silenciosamente por CORS e travar a geração do PNG indefinidamente.
    // O texto já é renderizado com a fonte correta porque o navegador a
    // carregou normalmente na página; só não precisamos reincorporá-la no SVG.
    const svgDataUrl = await withTimeout(
      domtoimage.toSvg(el, { scale: 2, disableEmbedFonts: true, cacheBust: true }),
      15000,
      'gerando SVG'
    );
    const W = el.offsetWidth * 2;
    const H = el.offsetHeight * 2;
    if (!W || !H) throw new Error('Elemento com dimensão zero — verifique se o card está visível na tela');

    const blob = await withTimeout(new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = W;
          canvas.height = H;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          canvas.toBlob(b => {
            if (b && b.size > 100) resolve(b);
            else reject(new Error(`Imagem vazia (${b?.size ?? 0}b)`));
          }, 'image/png');
        } catch (drawErr) {
          reject(new Error('Falha ao desenhar no canvas: ' + drawErr.message));
        }
      };
      img.onerror = () => reject(new Error('Falha ao renderizar SVG (provável recurso externo bloqueado por CORS)'));
      img.src = svgDataUrl;
    }), 15000, 'convertendo para PNG');

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  } finally {
    imgs.forEach((img, i) => { img.src = origSrcs[i]; });
  }
}

function ExportTab({ exportData, cropData, reportDate, cropDate, salesData, salesDate, brand }) {
  const T = brand || BRANDS.granara;
  const cardLogo = T.logoHeader;
  const cardLogoFooter = T.logoFooter;
  const [dl, setDl] = useState({});
  const [show5y, setShow5y] = useState(() => {
    try { return localStorage.getItem("granara_show5y") === "1"; } catch(e) { return false; }
  });
  function toggleShow5y() {
    setShow5y(v => {
      const next = !v;
      try { localStorage.setItem("granara_show5y", next ? "1" : "0"); } catch(e) {}
      return next;
    });
  }

  async function handleDL(id, filename) {
    setDl(p => ({...p, [id]: true}));
    try {
      await downloadCardPNG(id, filename);
    } catch(e) {
      alert("Erro ao gerar PNG: " + e.message);
    } finally {
      setDl(p => ({...p, [id]: false}));
    }
  }

  const Section = ({title, id, filename, children}) => (
    <div style={{marginBottom:36}}>
      <div style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        marginBottom:12,
      }}>
        <div style={{fontSize:12, color:T.cardGold, fontFamily:"'Cinzel',serif", letterSpacing:"0.18em"}}>{title}</div>
        <button
          onClick={() => handleDL(id, filename)}
          disabled={dl[id]}
          style={{
            background: dl[id] ? "transparent" : T.cardGold,
            border:`1px solid ${T.cardGoldDim}`, borderRadius:2,
            color: dl[id] ? T.cardGold : "#002621",
            fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:"0.12em",
            padding:"6px 14px", cursor: dl[id] ? "wait" : "pointer", fontWeight:"bold",
          }}>
          {dl[id] ? "⏳ GERANDO..." : "⬇ BAIXAR PNG"}
        </button>
      </div>
      <div id={id} style={{display:"inline-block"}}>
        {children}
      </div>
    </div>
  );

  const date = reportDate || "export";
  const cdate = cropDate || "crop";

  return (
    <div style={{padding:"20px 26px 60px", maxWidth:1300, margin:"0 auto"}}>
      <div style={{fontSize:10, color:"#AF965D55", fontFamily:"'Cinzel',serif",
        letterSpacing:"0.12em", marginBottom:24}}>
        CARDS PRONTOS PARA COMPARTILHAR · IDENTIDADE {T.name}
      </div>

      <Section title="INSPEÇÕES · MILHO" id="ec-corn" filename={`granara-milho-${date}.png`}>
        <ExportCardExport label="MILHO" icon={ICON_CORN} data={exportData.corn} reportDate={reportDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
      </Section>

      <Section title="INSPEÇÕES · SOJA" id="ec-soy" filename={`granara-soja-${date}.png`}>
        <ExportCardExport label="SOJA" icon={ICON_SOY} data={exportData.soy} reportDate={reportDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
      </Section>

      <Section title="INSPEÇÕES · MILHO + SOJA" id="ec-both" filename={`granara-exportacoes-${date}.png`}>
        <div style={{display:"flex", gap:16}}>
          <ExportCardExport label="MILHO" icon={ICON_CORN} data={exportData.corn} reportDate={reportDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
          <ExportCardExport label="SOJA"  icon={ICON_SOY}  data={exportData.soy}  reportDate={reportDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
        </div>
      </Section>


      <Section title="VENDAS · MILHO" id="sc-corn" filename={`granara-milho-vendas-${salesDate||"sales"}.png`}>
        <SalesCardExport label="MILHO" icon={ICON_CORN} data={salesData.corn} salesDate={salesDate}
          logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
      </Section>

      <Section title="VENDAS · SOJA" id="sc-soy" filename={`granara-soja-vendas-${salesDate||"sales"}.png`}>
        <SalesCardExport label="SOJA" icon={ICON_SOY} data={salesData.soy} salesDate={salesDate}
          logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
      </Section>

      <Section title="VENDAS · MILHO + SOJA" id="sc-both" filename={`granara-vendas-${salesDate||"sales"}.png`}>
        <div style={{display:"flex", gap:16}}>
          <SalesCardExport label="MILHO" icon={ICON_CORN} data={salesData.corn} salesDate={salesDate}
            logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
          <SalesCardExport label="SOJA"  icon={ICON_SOY}  data={salesData.soy}  salesDate={salesDate}
            logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
        </div>
      </Section>

      <div style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        marginBottom:12, marginTop:8,
      }}>
        <div style={{fontSize:10, color:"#AF965D55", fontFamily:"'Cinzel',serif", letterSpacing:"0.12em"}}>
          LAVOURAS · CONFIGURAÇÃO DOS CARDS
        </div>
        <label style={{
          display:"flex", alignItems:"center", gap:8, cursor:"pointer",
          fontFamily:"'Cinzel',serif", fontSize:10, letterSpacing:"0.08em", color: T.cardGold,
        }}>
          <input type="checkbox" checked={show5y} onChange={toggleShow5y} style={{width:14, height:14}} />
          EXIBIR MÉDIA DE 5 ANOS
        </label>
      </div>

      <Section title="LAVOURAS · MILHO" id="cc-corn" filename={`granara-milho-lavoura-${cdate}.png`}>
        <CropCardExport label="MILHO" icon={ICON_CORN} data={cropData.corn} cropDate={cropDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} isSoy={false} show5y={show5y} />
      </Section>

      <Section title="LAVOURAS · SOJA" id="cc-soy" filename={`granara-soja-lavoura-${cdate}.png`}>
        <CropCardExport label="SOJA" icon={ICON_SOY} data={cropData.soy} cropDate={cropDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} isSoy={true} show5y={show5y} />
      </Section>

      <Section title="LAVOURAS · MILHO + SOJA" id="cc-both" filename={`granara-lavouras-${cdate}.png`}>
        <div style={{display:"flex", gap:16}}>
          <CropCardExport label="MILHO" icon={ICON_CORN} data={cropData.corn} cropDate={cropDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} isSoy={false} show5y={show5y} />
          <CropCardExport label="SOJA"  icon={ICON_SOY}  data={cropData.soy}  cropDate={cropDate} logo={cardLogo} logoFooter={cardLogoFooter} brand={T} isSoy={true}  show5y={show5y} />
        </div>
      </Section>
    </div>
  );
}


// ── Sales Parser ──────────────────────────────────────────────────────────────
function parseSales(xmlText) {
  const result = { date:"", corn:{}, soy:{} };
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "text/xml");
    const details = doc.querySelectorAll("Details");

    details.forEach(d => {
      const name = d.getAttribute("CommodityName") || "";
      const isCorn = name.includes("CORN - UNMILLED") && !name.includes("SORGHUM");
      const isSoy  = name.includes("SOYBEANS") && !name.includes("CAKE") && !name.includes("MEAL") && !name.includes("OIL");
      if (!isCorn && !isSoy) return;

      const period = d.getAttribute("PeriodEndingDate") || "";
      const dateObj = parseMDY(period);
      const myInfo  = myFromString(d.getAttribute("MarketingYear"));
      const myco    = d.getAttribute("MYCOType") || "";
      const target  = isCorn ? result.corn : result.soy;

      // Linha de fechamento da safra velha nunca deve ganhar: na virada o XML
      // traz "MY Ending" (semana ~53, ano velho) junto com "MY Starting"/
      // "Standard" (semana 1, 2..., ano novo) na MESMA data. O código antigo
      // comparava só o número da semana e 53 > 2, então travava no ano velho.
      if (myco === "MY Ending" && details.length > 1) {
        const temSafraNova = Array.from(details).some(o =>
          (o.getAttribute("CommodityName") || "") === name &&
          (o.getAttribute("MYCOType") || "") !== "MY Ending"
        );
        if (temSafraNova) return;
      }

      // Entre as restantes, vence a data mais recente; empate de data vai
      // para o ano-safra que termina mais tarde.
      const better = !target._date || (dateObj && (
        dateObj > target._date ||
        (dateObj.getTime() === target._date.getTime() &&
         myInfo && (!target._myEnd || myInfo.end > target._myEnd))
      ));

      if (better) {
        target._date  = dateObj;
        target._myEnd = myInfo ? myInfo.end : null;
        target._src   = `${period} · ${d.getAttribute("MarketingYear")} · ${myco} · sem ${d.getAttribute("MarketingYearWeekNumber")}`;

        // Convert MM/DD/YYYY to DD/MM/YYYY
        const parts = period.split("/");
        result.date = parts.length === 3 ? `${parts[1]}/${parts[0]}/${parts[2]}` : period;

        target.vendasSemana        = d.getAttribute("NetSales")                        || "";
        target.vendasAcum2526      = d.getAttribute("TotalCommitment")                || "";
        // Acum ano anterior = embarques acumulados + pendentes do ano anterior,
        // no MESMO ponto da safra (comparação semana-a-semana, não total final)
        const prevAcum  = parseFloat(d.getAttribute("PreviousMKTYearAccumulatedExports") || "0");
        const prevOut   = parseFloat(d.getAttribute("PreviousMKTYearOutstandingSales")   || "0");
        target.vendasAcum2425      = String(prevAcum + prevOut);
        target.vendasSemana2627    = d.getAttribute("NextMKTYearNetSales")           || "";
        target.vendasPendentes2627 = d.getAttribute("NextMKTYearOutstandingSales")   || "";
        target.embarqueSemana      = d.getAttribute("WeeklyExports")                  || "";
        target.embarqueAcum2526    = d.getAttribute("AccumulatedExports")             || "";
        target.embarquePendente    = d.getAttribute("OutstandingSales")               || "";
        target.expectativa         = d.getAttribute("WASDEReportProjectionsQuantity") || "";
        target.embarqueAcum2425    = d.getAttribute("PreviousMKTYearAccumulatedExports") || "";

        // Rótulos do ano-safra vêm do próprio XML (MarketingYear), não hardcoded
        target.my      = myInfo ? myInfo.label : "";
        target.myPrev  = myInfo ? myInfo.prev  : "";
        target.myNext  = myInfo ? myInfo.next  : "";
        target.semanasRestantes = myInfo ? weeksLeft(dateObj, myInfo.end) : null;
      }
    });
  } catch(e) {
    console.error("parseSales error:", e);
  }
  console.info(
    "[parseSales v2] milho ←", result.corn._src || "nenhuma linha",
    "| soja ←", result.soy._src || "nenhuma linha"
  );
  return result;
}

// ── Sales Export Card ─────────────────────────────────────────────────────────
function SalesCardExport({ label, icon, data, salesDate, logo, logoFooter, brand }) {
  const B = brand || BRANDS.granara;
  const fmtS = v => {
    const n = parseFloat(String(v||"").replace(/,/g,"."));
    if (isNaN(n) || v === "") return "—";
    // FAS data is in thousands — multiply by 1000 for full number display
    return Math.round(n * 1000).toLocaleString("pt-BR");
  };
  const pS = (a,b) => {
    const na=parseFloat(String(a).replace(/,/g,".")), nb=parseFloat(String(b).replace(/,/g,"."));
    if(!nb) return null;
    return (((na-nb)/nb)*100).toFixed(2);
  };
  const isPos = v => parseFloat(v) >= 0;
  const arrowCol = v => isPos(v) ? "#6fcf97" : "#eb5757";
  const dVendas = pS(data.vendasAcum2526, data.vendasAcum2425);

  return (
    <CardShellExport logo={logo} logoFooter={logoFooter} brand={B}>
      {/* commodity header */}
      <div style={{
        ...B.commodityStyle,
        padding:"14px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <img src={icon} style={{width:36,height:36,filter:"invert(1) sepia(1) saturate(2) hue-rotate(5deg)",opacity:.9}} alt={label}/>
          <div>
            <div style={{fontSize:22,fontWeight:"bold",letterSpacing:"0.2em",color:"#EFE8D8"}}>{label}</div>
            <div style={{fontSize:11,color:B.cardGold,letterSpacing:"0.15em"}}>EXPORTAÇÕES E VENDAS EUA · EM TONELADAS MÉTRICAS</div>
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:9,color:B.cardGoldDim,letterSpacing:"0.1em"}}>RELATÓRIO SEMANAL</div>
          <div style={{fontSize:13,color:B.cardGold,fontWeight:"bold",letterSpacing:"0.1em"}}>ATÉ {salesDate||"—"}</div>
        </div>
      </div>

      <div style={{padding:"14px 20px 10px"}}>
        {/* VENDAS block */}
        <div style={{background:B.sectionBg,border:"1px solid #AF965D22",borderRadius:4,padding:"10px 14px",marginBottom:10}}>
          <div style={{fontSize:9,color:B.accent,letterSpacing:"0.15em",marginBottom:8,
            borderBottom:`1px solid ${B.accent}33`,paddingBottom:4,fontWeight:"bold"}}>VENDAS</div>
          {[
            [`Vendas da Semana ${data.myNext||""}`,   data.vendasSemana2627,    false, true],
            [`Vendas Pendentes ${data.myNext||""}`,   data.vendasPendentes2627, false, true],
            [`Vendas da Semana ${data.my||""}`,       data.vendasSemana,        false, false],
            [`Vendas Acumuladas ${data.my||""}`,      data.vendasAcum2526,      true,  false],
            [`Vendas Acumuladas ${data.myPrev||""}`,  data.vendasAcum2425,      false, false],
          ].filter(([,v,,soPos]) => !soPos || (data.myNext && parseFloat(String(v||"").replace(/,/g,".")) > 0)
          ).map(([l,v,b])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"1px solid #ffffff08"}}>
              <span style={{fontSize:14,color:b?B.cardGold:"#b8c8b8",letterSpacing:"0.05em",fontWeight:b?"bold":"normal"}}>{l}</span>
              <span style={{fontSize:b?18:15,fontFamily:"monospace",fontWeight:b?"bold":"normal",color:"#ffffff"}}>{fmtS(v)}</span>
            </div>
          ))}
          {dVendas!==null&&(
            <div style={{textAlign:"right",fontSize:15,fontFamily:"monospace",color:arrowCol(dVendas),fontWeight:"bold",marginTop:2}}>
              {isPos(dVendas)?"▲":"▼"} {Math.abs(dVendas)}% acumulado
            </div>
          )}
        </div>

        {/* EMBARQUES block */}
        <div style={{background:B.sectionBg,border:"1px solid #AF965D22",borderRadius:4,padding:"10px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
            marginBottom:8,borderBottom:"1px solid #AF965D33",paddingBottom:4}}>
            <div style={{fontSize:9,color:B.cardGold,letterSpacing:"0.15em",fontWeight:"bold"}}>EMBARQUES</div>
            {data.expectativa && (
              <div style={{fontSize:10,color:B.cardGold,fontFamily:"monospace",fontWeight:"bold"}}>
                EXPECTATIVA: {(parseFloat(data.expectativa)*1e6).toLocaleString("pt-BR")}
              </div>
            )}
          </div>
          {[
            ["Embarques da Semana",                      data.embarqueSemana,   false],
            ["Embarques Pendentes",                      data.embarquePendente, false],
            [`Embarques Acumulados ${data.my||""}`,      data.embarqueAcum2526, true],
            [`Embarques Acumulados ${data.myPrev||""}`,  data.embarqueAcum2425, false],
          ].map(([l,v,b])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"1px solid #ffffff08"}}>
              <span style={{fontSize:14,color:b?B.cardGold:"#b8c8b8",letterSpacing:"0.05em",fontWeight:b?"bold":"normal"}}>{l}</span>
              <span style={{fontSize:b?18:15,fontFamily:"monospace",fontWeight:b?"bold":"normal",color:"#ffffff"}}>{fmtS(v)}</span>
            </div>
          ))}
        </div>
      </div>
    </CardShellExport>
  );
}


// ── WASDE Parser — Mês Anterior ──────────────────────────────────────────────
// Extrai col4 de cada página (= projeção do mês anterior do ano vigente)
// Retorna: { soja:{soyUS:{label:val}, soyWorld:{label:val}}, milho:{...}, trigo:{...}, monthLabel:'ABR' }
function parseWASDE_XLS_PREV(workbook) {
  const XLSX2 = window.XLSX || (typeof XLSX !== 'undefined' ? XLSX : null);
  const aoa = name => {
    const sheet = workbook.Sheets[name];
    if (!sheet) return [];
    return XLSX2.utils.sheet_to_json(sheet, { header:1, defval:null });
  };
  const toN = v => {
    if (v == null || String(v).trim() === '' || String(v).trim() === 'NA') return null;
    const f = parseFloat(String(v).replace(/,/g,''));
    return isNaN(f) ? null : f;
  };
  const n = (rows, r, c) => toN(rows?.[r]?.[c]);
  const str = (rows, r, c) => String(rows?.[r]?.[c] || '').trim();

  const acToHa  = v => v == null ? null : Math.round(v * 0.404686 * 100) / 100;
  const buToMtS = v => v == null ? null : Math.round(v / 36.7437  * 100) / 100;
  const buToMtC = v => v == null ? null : Math.round(v / 39.368   * 100) / 100;
  const buToMtW = v => v == null ? null : Math.round(v / 36.744   * 100) / 100;

  const ptMon = {JAN:'JAN',FEB:'FEV',MAR:'MAR',APR:'ABR',MAY:'MAI',JUN:'JUN',
                 JUL:'JUL',AUG:'AGO',SEP:'SET',OCT:'OUT',NOV:'NOV',DEC:'DEZ'};
  const toMon = s => ptMon[(s||'').slice(0,3).toUpperCase()] || (s||'').slice(0,3);

  // Month label = col4 month of the previous file (e.g. 'Apr' → 'ABR')
  const p15 = aoa('Page 15');
  const monthLabel = toMon(str(p15, 9, 4)); // col4 month

  // US pages: col4 = projection current month of previous file
  const c4 = (rows, r, fn) => fn(n(rows, r, 4));

  // Soy US
  const soyUS = {
    'Área Plantada':  c4(p15, 12, acToHa),
    'Área Colhida':   c4(p15, 13, acToHa),
    'Produtividade':  c4(p15, 15, v => v),
    'PRODUÇÃO':       c4(p15, 18, buToMtS),
    'EXPORTAÇÃO':     c4(p15, 22, buToMtS),
    'Esmagamento':    c4(p15, 21, buToMtS),
    'IMPORTAÇÃO':     c4(p15, 19, buToMtS),
    'ESTOQUE FINAL':  c4(p15, 26, buToMtS),
  };

  // Soy World — Page 28 col4 = 2025/26 Apr world data
  // In April XLS, proj block: row pairs Apr/May. col3=Prod, col7=Exp, col8=EndStk
  // For April file: r43=World Apr, r55=Brazil Apr, r53=Argentina Apr, r61=China Apr, r63=EU Apr
  const p28 = aoa('Page 28');
  const ws4 = (r, c) => n(p28, r, c);
  const soyWorld = {
    'MUNDO - PRODUÇÃO':      ws4(43, 3), 'MUNDO - CONSUMO':       ws4(43, 6),
    'MUNDO - ESTOQUE FINAL': ws4(43, 8), 'BRASIL - PRODUÇÃO':     ws4(55, 3),
    'BRASIL - EXPORTAÇÃO':   ws4(55, 7), 'ARGENTINA - PROD.':     ws4(53, 3),
    'CHINA - IMPORT.':       ws4(61, 4), 'UE - IMPORTAÇÃO':       ws4(63, 4),
  };

  // Corn US
  const p12 = aoa('Page 12');
  const cornUS = {
    'Área Plantada':  c4(p12, 32, acToHa),
    'Área Colhida':   c4(p12, 33, acToHa),
    'Produtividade':  c4(p12, 35, v => v),
    'PRODUÇÃO':       c4(p12, 38, buToMtC),
    'EXPORTAÇÃO':     c4(p12, 45, buToMtC),
    'ESTOQUE FINAL':  c4(p12, 47, buToMtC),
  };

  // Corn World — Page 23 col4 = 2025/26 Apr
  // In April file, Page 23 has 2025/26 proj with Apr/May alternating
  // r11=World Apr, r23=Brazil Apr, r21=Argentina Apr, r29=Ukraine Apr, r39=China Apr (approx)
  const p23 = aoa('Page 23');
  const wc4 = (r, c) => n(p23, r, c);
  const cornWorld = {
    'MUNDO - PRODUÇÃO':    wc4(11, 3), 'MUNDO - CONSUMO':     wc4(11, 6),
    'MUNDO - ESTOQUE F.':  wc4(11, 8), 'CHINA - PRODUÇÃO':    wc4(39, 3),
    'CHINA - ESTOQUE F.':  wc4(39, 8), 'BRASIL - PRODUÇÃO':   wc4(23, 3),
    'BRASIL - EXPORTAÇÃO': wc4(23, 7), 'UCRÂNIA - EXPORT.':   wc4(29, 7),
    'ARGENTINA - PROD.':   wc4(21, 3), 'ARGENTINA - EXPORT.': wc4(21, 7),
  };

  // Wheat US
  const p11 = aoa('Page 11');
  const wheatUS = {
    'PRODUÇÃO':      c4(p11, 17, buToMtW),
    'EXPORTAÇÃO':    c4(p11, 24, buToMtW),
    'ESTOQUE FINAL': c4(p11, 26, buToMtW),
    'EUA - PRODUÇÃO':   c4(p11, 17, buToMtW),
    'EUA - EXPORTAÇÃO': c4(p11, 24, buToMtW),
  };

  // Wheat World — Page 19 col4 = 2025/26 Apr
  const p19 = aoa('Page 19');
  const ww4 = (r, c) => n(p19, r, c);
  const wheatWorld = {
    'MUNDO - PRODUÇÃO':    ww4(11, 3), 'MUNDO - CONSUMO':     ww4(11, 6),
    'MUNDO - ESTOQUE F.':  ww4(11, 8), 'EUA - PRODUÇÃO':      c4(p11, 17, buToMtW),
    'EUA - EXPORTAÇÃO':    c4(p11, 24, buToMtW),
    'BRASIL - IMPORTAÇÃO': ww4(37, 4), 'UCRÂNIA - EXPORT.':   ww4(31, 7),
    'ARGENTINA - EXPORT.': ww4(21, 7), 'RUSSIA - EXPORT.':    ww4(29, 7),
    'UE - EXPORTAÇÃO':     ww4(27, 7),
  };

  return {
    monthLabel,
    soja:  { soyUS, soyWorld },
    milho: { cornUS, cornWorld },
    trigo: { wheatUS, wheatWorld },
  };
}

// ── WASDE Parser XLS (SheetJS workbook) ──────────────────────────────────────
function parseWASDE_XLS(workbook) {
  const XLSX2 = window.XLSX || (typeof XLSX !== 'undefined' ? XLSX : null);
  const aoa = name => {
    const sheet = workbook.Sheets[name];
    if (!sheet) return [];
    return XLSX2.utils.sheet_to_json(sheet, { header: 1, defval: null });
  };
  const toN = v => {
    if (v == null || String(v).trim() === '' || String(v).trim() === 'NA') return null;
    const f = parseFloat(String(v).replace(/,/g, ''));
    return isNaN(f) ? null : f;
  };
  const n = (rows, r, c) => toN(rows?.[r]?.[c]);
  const str = (rows, r, c) => String(rows?.[r]?.[c] || '').trim();

  // Conversões EUA → métricas
  const acToHa  = v => v == null ? null : Math.round(v * 0.404686 * 100) / 100;
  const buToMtS = v => v == null ? null : Math.round(v / 36.7437  * 100) / 100;
  const buToMtC = v => v == null ? null : Math.round(v / 39.368   * 100) / 100;
  const buToMtW = v => v == null ? null : Math.round(v / 36.744   * 100) / 100;

  // ── Meta: meses e safras ──────────────────────────────────────────────────
  // Page 15 r8: ['SOYBEANS','2024/25','2025/26 Est.','2026/27 Proj.','2026/27 Proj.']
  // Page 15 r9: ['','','','Apr','May']
  const p15 = aoa('Page 15');
  const safra0 = str(p15,8,1).replace(/ Est\.| Proj\./g,'').trim(); // 2024/25
  const safra1 = str(p15,8,2).replace(/ Est\.| Proj\./g,'').trim(); // 2025/26
  const safra2 = str(p15,8,3).replace(/ Est\.| Proj\./g,'').trim(); // 2026/27
  const ptMon = {JAN:'JAN',FEB:'FEV',MAR:'MAR',APR:'ABR',MAY:'MAI',JUN:'JUN',
                 JUL:'JUL',AUG:'AGO',SEP:'SET',OCT:'OUT',NOV:'NOV',DEC:'DEZ'};
  const toMon = s => ptMon[(s||'').slice(0,3).toUpperCase()] || (s||'').slice(0,3);
  const prevMon = toMon(str(p15,9,3)); // ABR
  const curMon  = toMon(str(p15,9,4)); // MAI

  const cols = [
    { safra:safra0, month:curMon  }, // h0: 2024/25 MAI
    { safra:'',     month:''      }, // h1: mês anterior 2025/26 (preenchido pelo arquivo ant.)
    { safra:safra1, month:curMon  }, // h2: 2025/26 MAI (estimativa atual) ← fundo suave
    { safra:safra2, month:prevMon }, // p0: 2026/27 ABR (NA)
    { safra:safra2, month:curMon  }, // p1: 2026/27 MAI ★
  ];

  // Helper: 5 valores [2024/25, 2025/26, 2025/26dup, null, 2026/27May]
  // col1=2024/25, col2=2025/26, col3=NA, col4=2026/27May
  const r5 = (rows, r, fn) => {
    const v1 = fn(n(rows,r,1)), v2 = fn(n(rows,r,2)), v4 = fn(n(rows,r,4));
    return [v1, null, v2, null, v4]; // h1=prev(null até carregar), h2=estimativa atual
  };
  const id = v => v; // identity for produtividade (sem conversão)

  // ── SOY US (Page 15) ─────────────────────────────────────────────────────
  // r12=Planted, r13=Harvested, r15=Yield, r18=Prod, r22=Exports, r21=Crush, r19=Imp, r26=EndStk
  const soyUSRows = [
    { label:'Área Plantada',  values:r5(p15,12,acToHa),  hl:false },
    { label:'Área Colhida',   values:r5(p15,13,acToHa),  hl:false },
    { label:'Produtividade',  values:r5(p15,15,id),       hl:false },
    { label:'PRODUÇÃO',       values:r5(p15,18,buToMtS),  hl:true  },
    { label:'EXPORTAÇÃO',     values:r5(p15,22,buToMtS),  hl:true  },
    { label:'Esmagamento',    values:r5(p15,21,buToMtS),  hl:false },
    { label:'IMPORTAÇÃO',     values:r5(p15,19,buToMtS),  hl:false },
    { label:'ESTOQUE FINAL',  values:r5(p15,26,buToMtS),  hl:true  },
  ];

  // ── SOY WORLD (Page 28) ──────────────────────────────────────────────────
  // 2024/25: World=r9, Brazil=r15, Argentina=r14, China=r18, EU=r19
  // 2025/26: World=r25, Brazil=r31, Argentina=r30, China=r34, EU=r35
  // 2026/27 May: World=r42, Brazil=r54, Argentina=r52, China=r60, EU=r62
  // cols: c2=BegStk, c3=Prod, c4=Imp, c5=DomCrush, c6=DomTotal, c7=Exp, c8=EndStk
  const p28 = aoa('Page 28');
  const ws = (r1, r2, r3, c) => [n(p28,r1,c), null, n(p28,r2,c), null, n(p28,r3,c)];

  const soyWorldRows = [
    { label:'MUNDO - PRODUÇÃO',      values:ws( 9,25,42,3), hl:true  },
    { label:'MUNDO - CONSUMO',       values:ws( 9,25,42,6), hl:true  },
    { label:'MUNDO - ESTOQUE FINAL', values:ws( 9,25,42,8), hl:true  },
    { label:'BRASIL - PRODUÇÃO',     values:ws(15,31,54,3), hl:true  },
    { label:'BRASIL - EXPORTAÇÃO',   values:ws(15,31,54,7), hl:true  },
    { label:'ARGENTINA - PROD.',     values:ws(14,30,52,3), hl:false },
    { label:'CHINA - IMPORT.',       values:ws(18,34,60,4), hl:false },
    { label:'UE - IMPORTAÇÃO',       values:ws(19,35,62,4), hl:false },
  ];

  // ── CORN US (Page 12) ────────────────────────────────────────────────────
  // r32=Planted, r33=Harvested, r35=Yield, r38=Prod, r45=Exports, r47=EndStk
  const p12 = aoa('Page 12');
  const cornUSRows = [
    { label:'Área Plantada',  values:r5(p12,32,acToHa),  hl:false },
    { label:'Área Colhida',   values:r5(p12,33,acToHa),  hl:false },
    { label:'Produtividade',  values:r5(p12,35,id),       hl:false },
    { label:'PRODUÇÃO',       values:r5(p12,38,buToMtC),  hl:true  },
    { label:'EXPORTAÇÃO',     values:r5(p12,45,buToMtC),  hl:true  },
    { label:'ESTOQUE FINAL',  values:r5(p12,47,buToMtC),  hl:true  },
  ];

  // ── CORN WORLD (Page 22 + Page 23) ───────────────────────────────────────
  // p22 cols: c0=label, c1=BegStk, c2=Prod, c3=Imp, c4=DomFeed, c5=DomTotal, c6=Exp, c7=EndStk
  // p23 cols: c0=label, c1=Apr/May, c2=BegStk, c3=Prod, c4=Imp, c5=DomFeed, c6=DomTotal, c7=Exp, c8=EndStk
  // 2024/25: World=r10, Brazil=r16, Argentina=r15, Ukraine=r19, China=r29
  // 2025/26: World=r34, Brazil=r40, Argentina=r39, Ukraine=r43, China=r53
  // 2026/27 May: World=r11, Brazil=r23, Argentina=r21, Ukraine=r29, China=r48
  const p22 = aoa('Page 22');
  const p23 = aoa('Page 23');
  const wc = (r1,r2,r3, c22,c23) =>
    [n(p22,r1,c22), null, n(p22,r2,c22), null, n(p23,r3,c23)];

  const cornWorldRows = [
    { label:'MUNDO - PRODUÇÃO',    values:wc(10,34,11, 2,3), hl:true  },
    { label:'MUNDO - CONSUMO',     values:wc(10,34,11, 5,6), hl:true  },
    { label:'MUNDO - ESTOQUE F.',  values:wc(10,34,11, 7,8), hl:true  },
    { label:'CHINA - PRODUÇÃO',    values:wc(29,53,48, 2,3), hl:false },
    { label:'CHINA - ESTOQUE F.',  values:wc(29,53,48, 7,8), hl:false },
    { label:'BRASIL - PRODUÇÃO',   values:wc(16,40,23, 2,3), hl:true  },
    { label:'BRASIL - EXPORTAÇÃO', values:wc(16,40,23, 6,7), hl:true  },
    { label:'UCRÂNIA - EXPORT.',   values:wc(19,43,29, 6,7), hl:false },
    { label:'ARGENTINA - PROD.',   values:wc(15,39,21, 2,3), hl:false },
    { label:'ARGENTINA - EXPORT.', values:wc(15,39,21, 6,7), hl:false },
  ];

  // ── WHEAT US (Page 11) ───────────────────────────────────────────────────
  // cols: c4=2024/25, c6=2025/26 Est. (layout diferente das outras páginas)
  // r11=Planted, r12=Harvested, r14=Yield, r17=Prod, r24=Exports, r26=EndStk
  const p11 = aoa('Page 11');
  const wUS = (r, fn) => {
    const v1 = fn(n(p11,r,4)), v2 = fn(n(p11,r,6));
    return [v1, null, v2, null, null]; // h1=prev(null), h2=estimativa atual
  };

  // ── WHEAT WORLD (Page 18 + Page 19) ──────────────────────────────────────
  // p18 cols: c0=label, c1=BegStk, c2=Prod, c3=Imp, c4=DomFeed, c5=DomTotal, c6=Exp, c7=EndStk
  // p19 cols: c0=label, c1=Apr/May, c2=BegStk, c3=Prod, c4=Imp, c5=DomFeed, c6=DomTotal, c7=Exp, c8=EndStk
  // 2024/25: World=r9, Argentina=r14, EU=r17, Russia=r18, Ukraine=r19, Brazil=r22
  // 2025/26: World=r34, Argentina=r39, EU=r42, Russia=r43, Ukraine=r44, Brazil(n/a, use p19)
  // 2026/27 May: World=r11, Argentina=r21, EU=r27, Russia=r29, Ukraine=r31, Brazil=r37
  const p18 = aoa('Page 18');
  const p19 = aoa('Page 19');
  const ww = (r1,r2,r3, c18,c19) =>
    [n(p18,r1,c18), null, n(p18,r2,c18), null, n(p19,r3,c19)];

  const wheatWorldRows = [
    { label:'MUNDO - PRODUÇÃO',    values:ww( 9,34,11, 2,3), hl:true  },
    { label:'MUNDO - CONSUMO',     values:ww( 9,34,11, 5,6), hl:true  },
    { label:'MUNDO - ESTOQUE F.',  values:ww( 9,34,11, 7,8), hl:true  },
    { label:'EUA - PRODUÇÃO',      values:wUS(17, buToMtW),   hl:false },
    { label:'EUA - EXPORTAÇÃO',    values:wUS(24, buToMtW),   hl:false },
    { label:'BRASIL - IMPORTAÇÃO', values:ww(22,47,37, 3,4), hl:false },
    { label:'UCRÂNIA - EXPORT.',   values:ww(19,44,31, 6,7),  hl:false },
    { label:'ARGENTINA - EXPORT.', values:ww(14,39,21, 6,7),  hl:false },
    { label:'RUSSIA - EXPORT.',    values:ww(18,43,29, 6,7),  hl:false },
    { label:'UE - EXPORTAÇÃO',     values:ww(17,42,27, 6,7),  hl:false },
  ];

  return {
    cols,
    soja:  { cols, commodity:'SOJA',  sections:[
      { key:'soyUS',    title:'ESTADOS UNIDOS', rows:soyUSRows    },
      { key:'soyWorld', title:'MUNDO',          rows:soyWorldRows },
    ]},
    milho: { cols, commodity:'MILHO', sections:[
      { key:'cornUS',    title:'MILHO EUA',   rows:cornUSRows    },
      { key:'cornWorld', title:'MILHO MUNDO', rows:cornWorldRows },
    ]},
    trigo: { cols, commodity:'TRIGO', sections:[
      { key:'wheatUS',   title:'TRIGO EUA', rows:[
        { label:'PRODUÇÃO',      values:wUS(17,buToMtW), hl:true },
        { label:'EXPORTAÇÃO',    values:wUS(24,buToMtW), hl:true },
        { label:'ESTOQUE FINAL', values:wUS(26,buToMtW), hl:true },
      ]},
      { key:'wheatWorld', title:'TRIGO MUNDO', rows:wheatWorldRows },
    ]},
  };
}


// ── WASDE Parser ─────────────────────────────────────────────────────────────
function parseWASDE(xmlText) {
  const doc  = new DOMParser().parseFromString(xmlText, 'text/xml');
  const root = doc.documentElement;

  const ptMon = {JAN:'JAN',FEB:'FEV',MAR:'MAR',APR:'ABR',MAY:'MAI',JUN:'JUN',
                 JUL:'JUL',AUG:'AGO',SEP:'SET',OCT:'OUT',NOV:'NOV',DEC:'DEZ'};
  const toNum = s => { const v = parseFloat(String(s||'').replace(/,/g,'')); return isNaN(v)?null:v; };
  const clean = s => String(s||'').replace(/[\r\n]+/g,' ').trim();

  // Gets value of first attribute whose name starts with prefix
  function ap(el, prefix) {
    for (const k of el.getAttributeNames()) if (k.startsWith(prefix)) return el.getAttribute(k);
    return null;
  }

  // Find Report page by sub_report_title containing all terms
  function findPage(terms) {
    for (const page of root.children) {
      const r = page.querySelector('Report');
      if (!r) continue;
      const t = (r.getAttribute('sub_report_title')||'').toLowerCase();
      if (terms.every(x => t.includes(x.toLowerCase()))) return r;
    }
    return null;
  }

  // Iterate direct attribute_group children (via _Collection wrapper)
  function* iterAttrGroups(node) {
    for (const child of node.children) {
      if (child.tagName.includes('attribute_group') && child.tagName.includes('_Collection')) {
        for (const ag of child.children) {
          if (ag.tagName.includes('attribute_group')) yield ag;
        }
      }
    }
  }

  // Iterate direct month_group children (via _Collection wrapper)
  function* iterMonthGroups(node) {
    for (const child of node.children) {
      if (child.tagName.includes('month_group') && child.tagName.includes('_Collection')) {
        for (const mg of child.children) {
          if (mg.tagName.includes('month_group') && !mg.tagName.includes('_Collection')) yield mg;
        }
      }
    }
  }

  // Iterate all region_group elements inside node (any nesting depth, skip collections)
  function* iterRegionGroups(node) {
    for (const el of node.querySelectorAll('*')) {
      if (el.tagName.includes('region_group') && !el.tagName.includes('_Collection') && ap(el,'region')) yield el;
    }
  }

  // Extract flat world data: { regionName: { attrName: value } }
  function extractFlat(matrix) {
    const result = new Map();
    for (const rg of iterRegionGroups(matrix)) {
      const region = clean(ap(rg,'region'));
      const attrs = new Map();
      for (const ag of iterAttrGroups(rg)) {
        const name = clean(ap(ag,'attribute'));
        if (!name) continue;
        const cell = ag.querySelector('Cell');  // finds via .// semantics in querySelector
        if (cell) { const v = ap(cell,'cell_value'); if (v && v!=='filler') attrs.set(name, toNum(v)); }
      }
      if (attrs.size) result.set(region, attrs);
    }
    return result;
  }

  // Extract projection world data: { regionName: { month: { attrName: value } } }
  function extractProj(matrix) {
    const result = new Map();
    for (const rg of iterRegionGroups(matrix)) {
      const region = clean(ap(rg,'region'));
      const byMonth = new Map();
      for (const mg of iterMonthGroups(rg)) {
        const month = clean(ap(mg,'forecast_month'));
        if (!month) continue;
        const attrs = new Map();
        for (const ag of iterAttrGroups(mg)) {
          const name = clean(ap(ag,'attribute'));
          if (!name) continue;
          const cell = ag.querySelector('Cell');
          if (cell) { const v = ap(cell,'cell_value'); if (v && v!=='filler') attrs.set(name, toNum(v)); }
        }
        if (attrs.size) byMonth.set(month, attrs);
      }
      if (byMonth.size) result.set(region, byMonth);
    }
    return result;
  }

  // Merge flat23 + flat24 + proj26 into { region: { attr: [v23,v24,vPrev,vCur] } }
  function mergeWorld(flat23, flat24, proj26) {
    const out = new Map();
    const regions = new Set([...flat23.keys(), ...flat24.keys(), ...proj26.keys()]);
    for (const region of regions) {
      const d23 = flat23.get(region) || new Map();
      const d24 = flat24.get(region) || new Map();
      const d26 = proj26.get(region);
      const attrs = new Set([...d23.keys(), ...d24.keys(),
        ...(d26 ? [...d26.values()].flatMap(m=>[...m.keys()]) : [])]);
      const am = new Map();
      for (const attr of attrs) {
        const months = d26 ? [...d26.entries()] : [];
        const vP = months[0] ? months[0][1].get(attr)??null : null;
        const vC = months[1] ? months[1][1].get(attr)??null : vP;
        const v24 = d24.get(attr)??null;
        // 5 values: [v23, v24_prev, v24_cur, v25_prev, v25_cur]
        // v24_prev == v24_cur porque o WASDE atual traz apenas a estimativa corrente para 2024/25
        am.set(attr, [d23.get(attr)??null, v24, v24, vP, vC]);
      }
      out.set(region, am);
    }
    return out;
  }

  // Look up region+attr in merged world map
  function wv(wm, frag, attr) {
    const f = frag.trim().toLowerCase().replace(/\s+\d+\/$/, '');
    for (const [key, attrs] of wm) {
      const k = key.trim().toLowerCase().replace(/\s+\d+\/$/, '');
      if (k===f || k.endsWith(f) || k.includes(f)) return attrs.get(attr) || [null,null,null,null,null];
    }
    return [null,null,null,null,null];
  }

  // Extract US page (sr11/sr12/sr15): attribute child element with year_groups
  function extractUS(report) {
    const map = new Map();
    for (const el of report.querySelectorAll('*')) {
      if (!el.tagName.includes('attribute_group') || el.tagName.includes('_Collection')) continue;
      // Find child whose tagName matches /^attribute\d+$/
      for (const child of el.children) {
        if (/^attribute\d+$/.test(child.tagName) && ap(child,'attribute')) {
          const name = clean(ap(child,'attribute'));
          const vals = [];
          // year_groups inside this attribute element
          for (const yg of child.querySelectorAll('*')) {
            if (!yg.tagName.includes('year_group') || yg.tagName.includes('_Collection')) continue;
            // Check for month_group children
            const mgs = [...yg.children].filter(c =>
              c.tagName.includes('month_group') && !c.tagName.includes('_Collection'));
            const mgFromColl = [...yg.children]
              .filter(c => c.tagName.includes('month_group') && c.tagName.includes('_Collection'))
              .flatMap(c => [...c.children].filter(m => m.tagName.includes('month_group') && !m.tagName.includes('_Collection')));
            const allMg = [...mgs, ...mgFromColl];
            if (allMg.length > 0) {
              for (const mg of allMg) {
                const cell = mg.querySelector('Cell');
                vals.push(cell ? toNum(ap(cell,'cell_value')) : null);
              }
            } else {
              const cell = yg.querySelector('Cell');
              vals.push(cell ? toNum(ap(cell,'cell_value')) : null);
            }
          }
          if (vals.length >= 4) {
            // 5 values: [v23, v24, v24_dup, v25_prev, v25_cur]
            // v24 duplicado: WASDE atual tem apenas um valor para 2024/25
            map.set(name, [vals[0], vals[1], vals[1], vals[2], vals[3]]);
            break;
          }
        }
      }
    }
    return map;
  }

  // Detect months/safras from report
  function extractMeta(report) {
    const years=[], months=[];
    for (const el of report.querySelectorAll('*')) {
      const y = ap(el,'market_year'); if (y) years.push(y.trim());
      const m = ap(el,'forecast_month'); if (m&&m.trim()) months.push(m.trim());
    }
    const uy = [...new Set(years)];
    const s = i => (uy[i]||'').replace(/ Est\.| Proj\./g,'').trim();
    const um = [...new Set(months.filter(Boolean))].filter(m => m.length<=5); // only short form (Mar/Apr)
    const pm = ptMon[(um[0]||'').slice(0,3).toUpperCase()] || (um[0]||'').slice(0,3);
    const cm = ptMon[(um[1]||um[0]||'').slice(0,3).toUpperCase()] || (um[1]||um[0]||'').slice(0,3);
    // 5 colunas de dados: [2023/24, 2024/25 MAR, 2024/25 ABR, 2025/26 MAR, 2025/26 ABR★]
    return { cols:[
      {safra:s(0), month:pm},   // 2023/24 referência histórica
      {safra:s(1), month:pm},   // 2024/25 estimativa mês anterior
      {safra:s(1), month:cm},   // 2024/25 estimativa mês atual
      {safra:s(2), month:pm},   // 2025/26 projeção mês anterior
      {safra:s(2), month:cm},   // 2025/26 projeção mês atual (destacada)
    ] };
  }

  // ── SOY US ──────────────────────────────────────────────────────────────────
  const soyUSP = findPage(['u.s. soybeans','products','supply and use']);
  const meta   = soyUSP ? extractMeta(soyUSP) : {cols:[{safra:'',month:''},{safra:'',month:''},{safra:'',month:''},{safra:'',month:''},{safra:'',month:''}]};
  const cols   = meta.cols;
  const usoy   = soyUSP ? extractUS(soyUSP) : new Map();
  const uv     = a => usoy.get(a)||[null,null,null,null,null];

  const acToHa  = v => v == null ? null : Math.round(v * 0.404686 * 100) / 100;
  const buToMtS = v => v == null ? null : Math.round(v / 36.7437  * 100) / 100;
  const buToMtC = v => v == null ? null : Math.round(v / 39.368   * 100) / 100;
  const buToMtW = v => v == null ? null : Math.round(v / 36.744   * 100) / 100;
  const conv    = (vals, fn) => (vals||[]).map(fn);

  const soyUSRows = [
    {label:'Área Plantada',  values:conv(uv('Area Planted'),            acToHa),  hl:false},
    {label:'Área Colhida',   values:conv(uv('Area Harvested'),          acToHa),  hl:false},
    {label:'Produtividade',  values:uv('Yield per Harvested Acre'),                hl:false},
    {label:'PRODUÇÃO',       values:conv(uv('Production'),              buToMtS), hl:true },
    {label:'EXPORTAÇÃO',     values:conv(uv('Exports'),                 buToMtS), hl:true },
    {label:'Esmagamento',    values:conv(uv('Crushings'),               buToMtS), hl:false},
    {label:'IMPORTAÇÃO',     values:conv(uv('Imports'),                 buToMtS), hl:false},
    {label:'ESTOQUE FINAL',  values:conv(uv('Ending Stocks'),           buToMtS), hl:true },
  ];

  // ── SOY WORLD ───────────────────────────────────────────────────────────────
  const soyWP = findPage(['world soybean supply and use']);
  let soyWM = new Map();
  if (soyWP) {
    const flat23 = extractFlat(soyWP.querySelector('matrix4'));
    const flat24 = extractFlat(soyWP.querySelector('matrix5'));
    const proj26 = extractProj(soyWP.querySelector('matrix3'));
    soyWM = mergeWorld(flat23, flat24, proj26);
  }

  const soyWorldRows = [
    {label:'MUNDO - PRODUÇÃO',      values:wv(soyWM,'World','Production'),     hl:true },
    {label:'MUNDO - CONSUMO',       values:wv(soyWM,'World','Domestic Total'),  hl:true },
    {label:'MUNDO - ESTOQUE FINAL', values:wv(soyWM,'World','Ending Stocks'),   hl:true },
    {label:'BRASIL - PRODUÇÃO',     values:wv(soyWM,'Brazil','Production'),     hl:true },
    {label:'BRASIL - EXPORTAÇÃO',   values:wv(soyWM,'Brazil','Exports'),        hl:true },
    {label:'ARGENTINA - PROD.',     values:wv(soyWM,'Argentina','Production'),  hl:false},
    {label:'CHINA - IMPORT.',       values:wv(soyWM,'China','Imports'),         hl:false},
    {label:'UE - IMPORTAÇÃO',       values:wv(soyWM,'European Union','Imports'),hl:false},
  ];

  // ── CORN US ─────────────────────────────────────────────────────────────────
  const cornUSP = findPage(['u.s. feed grain','corn supply and use']);
  const ucorn   = cornUSP ? extractUS(cornUSP) : new Map();
  const cv      = a => ucorn.get(a)||[null,null,null,null,null];

  const cornUSRows = [
    {label:'Área Plantada', values:conv(cv('Area Planted'),            acToHa),  hl:false},
    {label:'Área Colhida',  values:conv(cv('Area Harvested'),          acToHa),  hl:false},
    {label:'Produtividade', values:cv('Yield per Harvested Acre'),                hl:false},
    {label:'PRODUÇÃO',      values:conv(cv('Production'),              buToMtC), hl:true },
    {label:'EXPORTAÇÃO',    values:conv(cv('Exports'),                 buToMtC), hl:true },
    {label:'ESTOQUE FINAL', values:conv(cv('Ending Stocks'),           buToMtC), hl:true },
  ];

  // ── CORN WORLD ───────────────────────────────────────────────────────────────
  const cornWP  = findPage(['world corn supply and use']);
  const cornWPP = findPage(["world corn supply and use","cont"]);
  let cornWM = new Map();
  if (cornWP) {
    const flat23 = extractFlat(cornWP.querySelector('matrix1'));
    const flat24 = extractFlat(cornWP.querySelector('matrix2'));
    const proj26 = cornWPP ? extractProj(cornWPP.querySelector('matrix1')) : new Map();
    cornWM = mergeWorld(flat23, flat24, proj26);
  }

  const cornWorldRows = [
    {label:'MUNDO - PRODUÇÃO',    values:wv(cornWM,'World','Production'),    hl:true },
    {label:'MUNDO - CONSUMO',     values:wv(cornWM,'World','Domestic Total'), hl:true },
    {label:'MUNDO - ESTOQUE F.',  values:wv(cornWM,'World','Ending Stocks'),  hl:true },
    {label:'CHINA - PRODUÇÃO',    values:wv(cornWM,'China','Production'),     hl:false},
    {label:'CHINA - ESTOQUE F.',  values:wv(cornWM,'China','Ending Stocks'),  hl:false},
    {label:'BRASIL - PRODUÇÃO',   values:wv(cornWM,'Brazil','Production'),    hl:true },
    {label:'BRASIL - EXPORTAÇÃO', values:wv(cornWM,'Brazil','Exports'),       hl:true },
    {label:'UCRÂNIA - EXPORT.',   values:wv(cornWM,'Ukraine','Exports'),      hl:false},
    {label:'ARGENTINA - PROD.',   values:wv(cornWM,'Argentina','Production'), hl:false},
    {label:'ARGENTINA - EXPORT.', values:wv(cornWM,'Argentina','Exports'),    hl:false},
  ];

  // ── WHEAT US ─────────────────────────────────────────────────────────────────
  const wheatUSP = findPage(['u.s. wheat supply and use']);
  const uwheat   = wheatUSP ? extractUS(wheatUSP) : new Map();
  const wuv      = a => uwheat.get(a)||[null,null,null,null,null];

  // ── WHEAT WORLD ──────────────────────────────────────────────────────────────
  const wheatWP  = findPage(['world wheat supply and use']);
  const wheatWPP = findPage(["world wheat supply and use","cont"]);
  let wheatWM = new Map();
  if (wheatWP) {
    const flat23 = extractFlat(wheatWP.querySelector('matrix1'));
    const flat24 = extractFlat(wheatWP.querySelector('matrix2'));
    const proj26 = wheatWPP ? extractProj(wheatWPP.querySelector('matrix1')) : new Map();
    wheatWM = mergeWorld(flat23, flat24, proj26);
  }

  const wheatWorldRows = [
    {label:'MUNDO - PRODUÇÃO',    values:wv(wheatWM,'World','Production'),         hl:true },
    {label:'MUNDO - CONSUMO',     values:wv(wheatWM,'World','Domestic Total 2/'),  hl:true },
    {label:'MUNDO - ESTOQUE F.',  values:wv(wheatWM,'World','Ending Stocks'),      hl:true },
    {label:'EUA - PRODUÇÃO',      values:conv(wuv('Production'),  buToMtW),        hl:false},
    {label:'EUA - EXPORTAÇÃO',    values:conv(wuv('Exports'),     buToMtW),        hl:false},
    {label:'BRASIL - IMPORTAÇÃO', values:wv(wheatWM,'Brazil','Imports'),           hl:false},
    {label:'UCRÂNIA - EXPORT.',   values:wv(wheatWM,'Ukraine','Exports'),          hl:false},
    {label:'ARGENTINA - EXPORT.', values:wv(wheatWM,'Argentina','Exports'),        hl:false},
    {label:'RUSSIA - EXPORT.',    values:wv(wheatWM,'Russia','Exports'),           hl:false},
    {label:'UE - EXPORTAÇÃO',     values:wv(wheatWM,'European Union','Exports'),   hl:false},
  ];

  return {
    cols,
    soja:  {cols, commodity:'SOJA',  sections:[
      {key:'soyUS',    title:'ESTADOS UNIDOS', rows:soyUSRows   },
      {key:'soyWorld', title:'MUNDO',          rows:soyWorldRows},
    ]},
    milho: {cols, commodity:'MILHO', sections:[
      {key:'cornUS',    title:'MILHO EUA',   rows:cornUSRows   },
      {key:'cornWorld', title:'MILHO MUNDO', rows:cornWorldRows},
    ]},
    trigo: {cols, commodity:'TRIGO', sections:[
      {key:'wheatUS',   title:'TRIGO EUA',   rows:[
        {label:'PRODUÇÃO',      values:conv(wuv('Production'),    buToMtW), hl:true },
        {label:'EXPORTAÇÃO',    values:conv(wuv('Exports'),       buToMtW), hl:true },
        {label:'ESTOQUE FINAL', values:conv(wuv('Ending Stocks'), buToMtW), hl:true },
      ]},
      {key:'wheatWorld', title:'TRIGO MUNDO', rows:wheatWorldRows},
    ]},
  };
}
// ── Constantes de layout ─────────────────────────────────────────────────────
// 7 colunas: [2023/24] [2024/25 MAR] [2024/25 ABR] [EXPEC₂₄] | [2025/26 MAR] [2025/26 ABR★] | [EXPEC₂₅]
// ── Layout CSS Grid — alinhamento garantido ──────────────────────────────────
// Uma única string de template, compartilhada por TODOS os componentes.
// Colunas: label | h0 | h1 | h2(fundo suave) | div | p0 | p1(fundo forte) | div | ex
const GRID_COLS = '206px 66px 66px 70px 8px 78px 96px 8px 60px';
const GC = { label:1, h0:2, h1:3, h2:4, div1:5, p0:6, p1:7, div2:8, ex:9 };
const MID_BG = 'rgba(175,150,93,0.07)';
const CUR_BG = 'rgba(175,150,93,0.13)';

function WasdeColHeader({ cols, B }) {
  const baseCell = (col, extra) => ({
    gridColumn: col, display:'flex', alignItems:'flex-end', justifyContent:'flex-end',
    textAlign:'right', paddingRight: col===GC.p1 ? 10 : 8,
    paddingTop:7, paddingBottom:5, ...(extra||{}),
  });
  const safraStyle = { fontSize:8, color:`${B.cardGold}55`, fontFamily:'Arial,sans-serif', lineHeight:1.3 };
  const cell = (col, safra, month, color, size, extra) => (
    <div style={baseCell(col, { flexDirection:'column', alignItems:'flex-end', justifyContent:'flex-end', ...extra })}>
      <div style={safraStyle}>{safra}</div>
      <div style={{ fontSize:size||11, fontWeight:700, color, fontFamily:'Arial,sans-serif' }}>{month}</div>
    </div>
  );
  return (
    <div style={{ display:'grid', gridTemplateColumns:GRID_COLS,
      background:'#001a17', borderBottom:`1px solid ${B.cardGold}44` }}>
      <div style={{ gridColumn:GC.label }} />
      {cell(GC.h0, cols[0]?.safra, cols[0]?.month, `${B.cardGold}44`)}
      {cell(GC.h1, cols[1]?.safra, cols[1]?.month, `${B.cardGold}66`)}
      {cell(GC.h2, cols[2]?.safra, cols[2]?.month, `${B.cardGold}99`, 11, { background:MID_BG })}
      <div style={{ gridColumn:GC.div1, background:MID_BG }} />
      {cell(GC.p0, cols[3]?.safra, cols[3]?.month, `${B.cardGold}bb`)}
      {cell(GC.p1, cols[4]?.safra, cols[4]?.month, B.cardGold, 14, { background:CUR_BG })}
      <div style={{ gridColumn:GC.div2 }} />
      <div style={{ gridColumn:GC.ex, display:'flex', flexDirection:'column',
        alignItems:'flex-end', justifyContent:'flex-end',
        paddingRight:8, paddingTop:7, paddingBottom:5 }}>
        <div style={{ fontSize:9, lineHeight:1.3 }}>&nbsp;</div>
        <div style={{ fontSize:11, fontWeight:700, color:'#6fcf97',
          fontFamily:'Arial,sans-serif', letterSpacing:'0.06em' }}>EXPEC</div>
      </div>
    </div>
  );
}

function WasdeRow({ label, values, hl, expVal, editing, onExpec, B, rowIdx }) {
  const fmt = v => v == null
    ? '—'
    : Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
  const isEven = rowIdx % 2 === 0;
  const rowBg = hl ? `${B.cardGold}12` : isEven ? 'rgba(255,255,255,0.018)' : 'transparent';
  const numBase = { fontFamily:"'Courier New',monospace", textAlign:'right',
    paddingRight:8, display:'flex', alignItems:'center', justifyContent:'flex-end' };
  return (
    <div style={{ display:'grid', gridTemplateColumns:GRID_COLS, alignItems:'stretch',
      background:rowBg, minHeight:hl?38:32,
      borderBottom:`1px solid ${hl?B.cardGold+'1a':'rgba(255,255,255,0.03)'}` }}>
      {/* Label */}
      <div style={{ gridColumn:GC.label, paddingLeft:16,
        fontSize:hl?12:11, fontFamily:'Arial,sans-serif', fontWeight:hl?700:400,
        color:hl?B.cardGold:'#b8ccb8', letterSpacing:hl?'0.06em':'0.01em',
        textTransform:hl?'uppercase':'none',
        display:'flex', alignItems:'center',
        borderLeft:`3px solid ${hl?B.cardGold:'transparent'}`,
      }}>{label}</div>
      {/* h0 */}
      <div style={{ gridColumn:GC.h0, ...numBase, fontSize:11, color:hl?'#999':'#666', fontWeight:hl?500:400 }}>{fmt(values[0])}</div>
      {/* h1 */}
      <div style={{ gridColumn:GC.h1, ...numBase, fontSize:11, color:hl?'#aaa':'#777', fontWeight:hl?500:400 }}>{fmt(values[1])}</div>
      {/* h2 */}
      <div style={{ gridColumn:GC.h2, ...numBase, fontSize:hl?12:11,
        color:hl?'#c8a840':'#7e6e38', fontWeight:hl?600:400, background:MID_BG }}>{fmt(values[2])}</div>
      {/* divider */}
      <div style={{ gridColumn:GC.div1, background:MID_BG,
        borderLeft:`1px solid ${B.cardGold}22`, borderRight:`1px solid ${B.cardGold}22` }} />
      {/* p0 */}
      <div style={{ gridColumn:GC.p0, ...numBase, fontSize:hl?12:11,
        color:hl?'#d4a830':'#9e8060', fontWeight:hl?600:400 }}>{fmt(values[3])}</div>
      {/* p1 */}
      <div style={{ gridColumn:GC.p1, ...numBase, paddingRight:10,
        fontSize:hl?14:13, color:hl?'#ffffff':'#ddd4bc', fontWeight:hl?700:600,
        background:CUR_BG }}>{fmt(values[4])}</div>
      {/* divider */}
      <div style={{ gridColumn:GC.div2, borderLeft:'1px solid rgba(111,207,151,0.15)' }} />
      {/* EXPEC */}
      <div style={{ gridColumn:GC.ex, ...numBase }}>
        {editing ? (
          <input type="text"
            defaultValue={expVal != null ? String(expVal).replace('.', ',') : ''}
            onBlur={e => { const n=parseFloat(e.target.value.replace(',','.')); onExpec&&onExpec(label,isNaN(n)?null:n); }}
            style={{ width:54, textAlign:'right', fontSize:12, background:'#6fcf9715',
              border:'1px solid #6fcf9755', borderRadius:2, color:'#6fcf97',
              fontFamily:"'Courier New',monospace", padding:'2px 4px', outline:'none' }}
            placeholder="—" />
        ) : (
          <div style={{ fontFamily:"'Courier New',monospace", fontSize:hl?14:12,
            color:expVal!=null?'#6fcf97':'rgba(111,207,151,0.18)', fontWeight:hl?700:400 }}>
            {expVal!=null?fmt(expVal):'—'}
          </div>
        )}
      </div>
    </div>
  );
}

function WasdeSection({ title, rows, cols, expec, onExpec, brand, editing }) {
  const B = brand || BRANDS.granara;
  const s = (col, color, size, extra) => (
    <div style={{ gridColumn:col, textAlign:'right', paddingRight:8, fontSize:size||8,
      color, fontFamily:'Arial,sans-serif',
      display:'flex', alignItems:'center', justifyContent:'flex-end', ...(extra||{}) }} />
  );
  return (
    <div style={{ marginBottom:0 }}>
      <div style={{ display:'grid', gridTemplateColumns:GRID_COLS, alignItems:'stretch',
        background:`linear-gradient(90deg,${B.cardMid},${B.cardBg}cc)`,
        borderTop:`2px solid ${B.cardGold}22`, borderBottom:`1px solid ${B.cardGold}33` }}>
        {/* Label */}
        <div style={{ gridColumn:GC.label,
          fontSize:11, fontWeight:700, color:B.cardGold,
          letterSpacing:'0.16em', fontFamily:"'Cinzel',serif",
          padding:'7px 0 7px 13px', display:'flex', alignItems:'center',
          borderLeft:`3px solid ${B.cardGold}`,
        }}>{title}</div>
        <div style={{ gridColumn:GC.h0, ...{textAlign:'right',paddingRight:8,fontSize:8,color:`${B.cardGold}44`,fontFamily:'Arial,sans-serif',display:'flex',alignItems:'center',justifyContent:'flex-end'} }}>{cols[0]?.month}</div>
        <div style={{ gridColumn:GC.h1, ...{textAlign:'right',paddingRight:8,fontSize:8,color:`${B.cardGold}55`,fontFamily:'Arial,sans-serif',display:'flex',alignItems:'center',justifyContent:'flex-end'} }}>{cols[1]?.month}</div>
        <div style={{ gridColumn:GC.h2, ...{textAlign:'right',paddingRight:8,fontSize:9,color:`${B.cardGold}77`,fontFamily:'Arial,sans-serif',display:'flex',alignItems:'center',justifyContent:'flex-end'}, background:MID_BG }}>{cols[2]?.month}</div>
        <div style={{ gridColumn:GC.div1, background:MID_BG }} />
        <div style={{ gridColumn:GC.p0, ...{textAlign:'right',paddingRight:8,fontSize:9,color:`${B.cardGold}99`,fontFamily:'Arial,sans-serif',display:'flex',alignItems:'center',justifyContent:'flex-end'} }}>{cols[3]?.month}</div>
        <div style={{ gridColumn:GC.p1, ...{textAlign:'right',paddingRight:10,fontSize:10,fontWeight:700,color:B.cardGold,fontFamily:'Arial,sans-serif',display:'flex',alignItems:'center',justifyContent:'flex-end'}, background:CUR_BG }}>{cols[4]?.month}</div>
        <div style={{ gridColumn:GC.div2 }} />
        <div style={{ gridColumn:GC.ex, ...{textAlign:'right',paddingRight:8,fontSize:9,color:'rgba(111,207,151,0.6)',fontFamily:'Arial,sans-serif',display:'flex',alignItems:'center',justifyContent:'flex-end'} }}>EXPEC</div>
      </div>
      {rows.map(({ label, values, hl }, i) => (
        <WasdeRow key={label} label={label} values={values} hl={hl}
          expVal={expec?.[label]} editing={editing}
          onExpec={onExpec} B={B} rowIdx={i} />
      ))}
    </div>
  );
}

function WasdeShell({ children, brand, logo, logoFooter, title, reportLabel, cols }) {
  const B = brand || BRANDS.granara;
  return (
    <div style={{
      background: B.cardBg,
      border: `2px solid ${B.cardGold}`,
      borderRadius: 6,
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
      display: 'inline-block',
      minWidth: 658 + 4, // Grid total: 206+66+66+70+8+78+96+8+60 = 658
    }}>
      {/* Header */}
      <div style={{
        background: B.headerGrad,
        borderBottom: `2px solid ${B.cardGold}66`,
        padding: '11px 20px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <img src={logo || B.logoHeader} alt={B.name}
          style={{ height: B.logoHeaderH || 44, objectFit: 'contain',
            filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.4))' }} />
        <div style={{ fontSize: 10, color: `${B.cardGold}88`, letterSpacing: '0.18em', fontFamily: "'Cinzel',serif" }}>
          FONTE: USDA · WASDE
        </div>
      </div>

      {/* Commodity strip */}
      <div style={{
        ...B.commodityStyle,
        padding: '13px 20px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '0.2em', color: '#EFE8D8', fontFamily: "'Cinzel',serif" }}>
            {title}
          </div>
          <div style={{ fontSize: 9, color: `${B.cardGold}aa`, letterSpacing: '0.14em', marginTop: 3, fontFamily: "'Cinzel',serif" }}>
            RELATÓRIO MENSAL USDA · OFERTA E DEMANDA
          </div>
        </div>
        {reportLabel && (
          <div style={{
            fontSize: 13, color: B.cardGold, fontWeight: 700,
            letterSpacing: '0.08em', fontFamily: "'Cinzel',serif",
            background: `${B.cardGold}18`, border: `1px solid ${B.cardGold}55`,
            borderRadius: 3, padding: '5px 12px',
          }}>{reportLabel}</div>
        )}
      </div>

      {/* Cabeçalho global de colunas com safra completa */}
      {cols && <WasdeColHeader cols={cols} B={B} />}

      {/* Seções */}
      <div>{children}</div>

      {/* Footer */}
      <div style={{
        borderTop: `1px solid ${B.cardGold}22`,
        background: `${B.cardMid}22`,
        padding: '7px 20px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ fontSize: 9, color: `${B.cardGold}44`, fontFamily: 'monospace', fontStyle: 'italic' }}>
          Em milhões de toneladas · *Área em milhões de ha · *Produtividade bu/ha
        </div>
        <img src={logoFooter || B.logoFooter} alt={B.name}
          style={{ height: B.logoFooterH || 36, objectFit: 'contain' }} />
      </div>
    </div>
  );
}

// ── WASDE Card (full commodity) ───────────────────────────────────────────────
function WasdeCard({ data, expec, onExpec, brand, logo, logoFooter, reportLabel, editing }) {
  const B = brand || BRANDS.granara;
  if (!data) return null;
  return (
    <WasdeShell brand={B} logo={logo} logoFooter={logoFooter}
      title={data.title} reportLabel={reportLabel} cols={data.cols}>
      {data.sections.map(sec => (
        <WasdeSection key={sec.key} title={sec.title} rows={sec.rows}
          cols={data.cols} expec={expec?.[sec.key] || {}}
          onExpec={(label, val) => onExpec && onExpec(sec.key, label, val)}
          brand={B} editing={editing} />
      ))}
    </WasdeShell>
  );
}

// ── WASDE Tab ─────────────────────────────────────────────────────────────────
function WasdeTab({ brand }) {
  const B = brand || BRANDS.granara;
  const logo       = B.logoHeader;
  const logoFooter = B.logoFooter;

  const [parsed,     setParsed]    = useState(null);
  const [prevData,   setPrevData]  = useState(null);
  const [status,     setStatus]    = useState('');
  const [statusPrev, setStatusPrev]= useState('');
  const [editing,    setEditing]   = useState(false);
  const [expec,      setExpec]     = useState({
    soyUS:{}, soyWorld:{}, cornUS:{}, cornWorld:{}, wheatWorld:{}
  });
  const [dl, setDl] = useState({});
  const fileRef     = useRef(null);
  const fileRefPrev = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus('Processando...');
    const isXML = file.name.toLowerCase().endsWith('.xml');
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        let p;
        if (isXML) {
          p = parseWASDE(ev.target.result);
        } else {
          const data = new Uint8Array(ev.target.result);
          // Legacy XLS path — kept for backward compat but XML is preferred
          const XLSX2 = window.XLSX || (typeof XLSX !== 'undefined' ? XLSX : null);
          if (!XLSX2) throw new Error('XLSX não disponível para .xls');
          const wb = XLSX2.read(data, {type:'array'});
          p = parseWASDE_XLS(wb);
        }
        // Mescla dados do mês anterior (se disponível) em values[2]
        if (prevData) {
          ['soja','milho','trigo'].forEach(comm => {
            if (p[comm]) {
              // Atualiza header da coluna h2 com mês do arquivo anterior
              p[comm].cols[1] = { safra: p[comm].cols[2].safra, month: prevData.monthLabel };
              p[comm].sections?.forEach(sec => {
                sec.rows.forEach(row => {
                  const v = prevData[comm]?.[sec.key]?.[row.label];
                  if (v != null) row.values[1] = v;
                });
              });
            }
          });
        }
        setParsed(p);
        setStatus(`✓ WASDE carregado`);
      } catch(err) {
        setStatus(`✗ Erro: ${err.message}`);
        console.error(err);
      }
    };
    if (isXML) {
      reader.readAsText(file, 'UTF-8');
    } else {
      reader.readAsArrayBuffer(file);
    }
  };

  // Carrega arquivo do mês anterior — extrai col4 de cada página
  const handleFilePrev = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusPrev('Processando...');
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = new Uint8Array(ev.target.result);
        const XLSX2 = window.XLSX || (typeof XLSX !== 'undefined' ? XLSX : null);
        if (!XLSX2) throw new Error('XLSX não disponível');
        const wb = XLSX2.read(data, {type:'array'});
        const pd = parseWASDE_XLS_PREV(wb);
        setPrevData(pd);
        setStatusPrev(`✓ ${pd.monthLabel} carregado`);
        // Se arquivo principal já está carregado, re-aplica imediatamente
        setParsed(prev => prev ? applyPrevData(prev, pd) : prev);
      } catch(err) {
        setStatusPrev(`✗ Erro: ${err.message}`);
        console.error(err);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Re-aplica prevData quando carregado após o arquivo principal
  const applyPrevData = (p, pd) => {
    if (!p || !pd) return p;
    const clone = JSON.parse(JSON.stringify(p));
    ['soja','milho','trigo'].forEach(comm => {
      if (clone[comm]) {
        clone[comm].cols[1] = { safra: clone[comm].cols[2].safra, month: pd.monthLabel };
        clone[comm].sections?.forEach(sec => {
          sec.rows.forEach(row => {
            const v = pd[comm]?.[sec.key]?.[row.label];
            if (v != null) row.values[1] = v;
          });
        });
      }
    });
    return clone;
  };

  const setE = (sec, label, val) =>
    setExpec(prev => ({...prev, [sec]:{...prev[sec], [label]:val}}));

  async function handleDL(id, filename) {
    setEditing(false);
    setTimeout(async () => {
      setDl(p=>({...p,[id]:true}));
      try { await downloadCardPNG(id, filename); }
      catch(e) { alert('Erro ao gerar PNG: '+e.message); }
      finally { setDl(p=>({...p,[id]:false})); }
    }, 100);
  }

  const reportLabel = parsed ? `WASDE · ${parsed.cols?.[4]?.month||''} ${parsed.cols?.[4]?.safra?.split('/')[1]||''}` : '';

  const Section = ({id, title, filename, cardData}) => (
    <div style={{marginBottom:40}}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
        <div style={{fontSize:12, color:G.gold, fontFamily:"'Cinzel',serif", letterSpacing:'0.18em'}}>{title}</div>
        <div style={{display:'flex', gap:8}}>
          <button onClick={()=>setEditing(e=>!e)} style={{
            background:'transparent', border:`1px solid ${G.goldDark}`, borderRadius:2,
            color:editing?G.gold:G.cream+'88',
            fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:'0.1em',
            padding:'6px 12px', cursor:'pointer',
          }}>{editing ? '✓ FECHAR EDIÇÃO' : '✎ EDITAR EXPEC'}</button>
          <button onClick={()=>handleDL(id,filename)} disabled={dl[id]} style={{
            background:dl[id]?'transparent':G.gold,
            border:`1px solid ${G.goldDark}`, borderRadius:2,
            color:dl[id]?G.gold:G.darkGreen,
            fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:'0.12em',
            padding:'6px 14px', cursor:dl[id]?'wait':'pointer', fontWeight:'bold',
          }}>{dl[id]?'⏳ GERANDO...':'⬇ BAIXAR PNG'}</button>
        </div>
      </div>
      <div id={id} style={{display:'inline-block'}}>
        <WasdeCard data={{...cardData, title:cardData?.commodity}}
          expec={expec} onExpec={setE}
          brand={B} logo={logo} logoFooter={logoFooter}
          reportLabel={reportLabel} editing={editing}/>
      </div>
    </div>
  );

  return (
    <div>
      {/* Upload bar */}
      <div style={{display:'flex', gap:14, alignItems:'center', marginBottom:24, flexWrap:'wrap'}}>
        <div>
          <div style={{fontSize:9, color:G.gold, fontFamily:"'Cinzel',serif", letterSpacing:'0.1em', marginBottom:4}}>
            ARQUIVO WASDE (.XML · .XLS)
          </div>
          <div style={{display:'flex', gap:10, alignItems:'center'}}>
            <button onClick={()=>fileRef.current?.click()} style={{
              background:G.gold, border:'none', borderRadius:2, color:G.darkGreen,
              fontFamily:"'Cinzel',serif", fontSize:10, letterSpacing:'0.12em',
              padding:'8px 18px', cursor:'pointer', fontWeight:'bold',
            }}>⬆ CARREGAR WASDE</button>
            <input ref={fileRef} type="file" accept=".xml,.xls,.xlsx" onChange={handleFile} style={{display:'none'}}/>
            {status && (
              <div style={{fontSize:10, fontFamily:'monospace',
                color:status.startsWith('✓')?'#6fcf97':status.startsWith('✗')?'#eb5757':G.cream+'88'}}>
                {status}
              </div>
            )}
          </div>
        </div>
        {/* Segundo arquivo: mês anterior */}
        <div>
          <div style={{fontSize:9, color:G.gold, fontFamily:"'Cinzel',serif", letterSpacing:'0.1em', marginBottom:4}}>
            MÊS ANTERIOR (OPCIONAL)
          </div>
          <div style={{display:'flex', gap:10, alignItems:'center'}}>
            <button onClick={()=>fileRefPrev.current?.click()} style={{
              background:'transparent', border:`1px solid ${G.gold}`, borderRadius:2,
              color:G.gold, fontFamily:"'Cinzel',serif", fontSize:10, letterSpacing:'0.12em',
              padding:'7px 14px', cursor:'pointer', fontWeight:'bold',
            }}>⬆ CARREGAR MÊS ANT.</button>
            <input ref={fileRefPrev} type="file" accept=".xls,.xlsx" onChange={handleFilePrev} style={{display:'none'}}/>
            {statusPrev && (
              <div style={{fontSize:10, fontFamily:'monospace',
                color:statusPrev.startsWith('✓')?'#6fcf97':statusPrev.startsWith('✗')?'#eb5757':G.cream+'88'}}>
                {statusPrev}
              </div>
            )}
          </div>
        </div>
        {parsed && (
          <div style={{
            background:`${G.midGreen}44`, border:`1px solid ${G.goldDark}`,
            borderRadius:4, padding:'8px 14px', display:'flex', gap:16, alignItems:'center',
          }}>
            <div style={{fontSize:9, color:G.gold, fontFamily:"'Cinzel',serif", letterSpacing:'0.1em'}}>COLUNAS:</div>
            {parsed.cols.map((c,i)=>(
              <div key={i} style={{fontSize:10, fontFamily:'monospace', color:G.cream}}>
                <span style={{color:G.goldDark}}>{c.safra}</span>{' '}
                <span style={{color:G.gold, fontWeight:'bold'}}>{c.month}</span>
              </div>
            ))}
            <div style={{fontSize:10, fontFamily:'monospace', color:'#6fcf97'}}>EXPEC</div>
          </div>
        )}
      </div>

      {parsed ? (
        <>
          <Section id="wasde-soja"  title="SOJA · OFERTA E DEMANDA"  filename="wasde-soja.png"
            cardData={{...parsed.soja,  commodity:'SOJA'}}  />
          <Section id="wasde-milho" title="MILHO · OFERTA E DEMANDA" filename="wasde-milho.png"
            cardData={{...parsed.milho, commodity:'MILHO'}} />
          <Section id="wasde-trigo" title="TRIGO · OFERTA E DEMANDA" filename="wasde-trigo.png"
            cardData={{...parsed.trigo, commodity:'TRIGO'}} />
        </>
      ) : (
        <div style={{
          textAlign:'center', padding:'60px 20px',
          color:`${G.cream}33`, fontFamily:"'Cinzel',serif",
          fontSize:13, letterSpacing:'0.15em',
        }}>
          CARREGUE O ARQUIVO WASDE PARA VISUALIZAR OS CARDS
        </div>
      )}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab]       = useState("export");
  const [brandId, setBrandId] = useState("granara");
  const brand = BRANDS[brandId];
  const T = brand;
  const cardLogo = brand.logoHeader;
  const cardLogoFooter = brand.logoFooter;
  const [reportDate, setRD] = useState("");
  const [cropDate,   setCD] = useState("");
  const [loading,  setLd]   = useState({ams:false, crop:false, sales:false});
  const [status,   setSt]   = useState({ams:"", crop:"", sales:""});

  const [exportData, setED] = useState({
    corn:{semanaAtual:"",semanaAnterior:"",anoAnterior:"",acumulado2526:"",acumulado2425:"",expectativa:"",semanas:""},
    soy: {semanaAtual:"",semanaAnterior:"",anoAnterior:"",acumulado2526:"",acumulado2425:"",expectativa:"",semanas:""},
  });
  const [cropData, setCD2] = useState({corn:{}, soy:{}});

  const upExp  = (c,f,v) => setED(p=>({...p,[c]:{...p[c],[f]:v}}));
  const upCrop = (c,s,f,v) => setCD2(p=>({...p,[c]:{...p[c],[s]:{...(p[c][s]||{}),[f]:v}}}));

  const fetchAMS = useCallback(async () => {
    setLd(p=>({...p,ams:true})); setSt(p=>({...p,ams:"Buscando..."}));
    try {
      const res  = await fetch("/api/proxy-ams");
      if(!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      const data = parseAMS(text);
      if(!data.corn.semanaAtual) throw new Error("Não foi possível extrair dados de milho");
      setED(p=>({
        corn:{...p.corn,...data.corn},
        soy: {...p.soy, ...data.soy},
      }));
      if(data.weekEnding) setRD(data.weekEnding);
      setSt(p=>({...p,ams:`✓ Atualizado · ${data.weekEnding||data.reportDate}`}));
    } catch(e) {
      setSt(p=>({...p,ams:`✗ Erro: ${e.message}`}));
    } finally {
      setLd(p=>({...p,ams:false}));
    }
  },[]);

  const [cropManualUrl, setCropManualUrl] = useState("");
  const [showCropUrl,   setShowCropUrl]   = useState(false);
  const [salesData,    setSalesData]   = useState({corn:{}, soy:{}});
  const [salesDate,    setSalesDate]   = useState("");

  const fetchCrop = useCallback(async (manualUrl) => {
    setLd(p=>({...p,crop:true})); setSt(p=>({...p,crop:"Buscando..."}));
    try {
      const url = manualUrl
        ? `/api/proxy-crop?url=${encodeURIComponent(manualUrl)}`
        : "/api/proxy-crop";
      const res  = await fetch(url);
      const text = await res.text();
      if(!res.ok) {
        // Show manual URL input on 404
        setShowCropUrl(true);
        throw new Error(text.split("\n")[0]);
      }
      setShowCropUrl(false);
      const data = parseCropProgress(text);
      setCD2({corn:data.corn, soy:data.soy});
      if(data.date) setCD(data.date);
      const avisoNA = data.anoPassadoNA ? " · ano passado não divulgado pelo USDA (NA)" : "";
      setSt(p=>({...p,crop:`✓ Atualizado · ${data.date}${avisoNA}`}));
    } catch(e) {
      setSt(p=>({...p,crop:`✗ ${e.message}`}));
    } finally {
      setLd(p=>({...p,crop:false}));
    }
  },[]);


  const fetchSales = useCallback(async () => {
    setLd(p=>({...p,sales:true})); setSt(p=>({...p,sales:"Buscando..."}));
    try {
      const res  = await fetch("/api/proxy-sales");
      const text = await res.text();
      if (!res.ok) throw new Error(text.split("\n")[0]);
      const data = parseSales(text);
      setSalesData({corn:data.corn, soy:data.soy});
      if (data.date) setSalesDate(data.date);
      setSt(p=>({...p,sales:`✓ Atualizado · ${data.date}`}));
    } catch(e) {
      setSt(p=>({...p,sales:`✗ ${e.message}`}));
    } finally {
      setLd(p=>({...p,sales:false}));
    }
  },[]);

  const today = new Date().toLocaleDateString("pt-BR");

  const BtnFetch = ({onClick,loading,status,label}) => (
    <div>
      <button onClick={onClick} disabled={loading} style={{
        background:loading?"transparent":G.gold, border:`1px solid ${G.gold}`,
        borderRadius:2, color:loading?G.gold:G.darkGreen,
        fontFamily:"'Cinzel',serif", fontSize:10, letterSpacing:"0.12em",
        padding:"8px 16px", cursor:loading?"wait":"pointer", fontWeight:"bold",
        transition:"all 0.2s",
      }}>
        {loading ? "⏳ Buscando..." : `⬇ ${label}`}
      </button>
      {status && (
        <div style={{fontSize:10,marginTop:4,fontFamily:"monospace",
          color:status.startsWith("✓")?G.gold:status.startsWith("✗")?"#eb5757":G.cream+"88"}}>
          {status}
        </div>
      )}
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:`linear-gradient(170deg,${G.darkGreen},${G.midGreen} 60%,${G.darkGreen})`,color:G.cream}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        input::placeholder{color:#333}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:${G.darkGreen}}
        ::-webkit-scrollbar-thumb{background:${G.goldDark};border-radius:2px}
      `}</style>

      {/* Header */}
      <div style={{borderBottom:`1px solid ${G.goldDark}88`,
        background:`linear-gradient(90deg,${G.darkGreen},${G.slateGreen}44,${G.darkGreen})`,
        padding:"14px 26px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <img src={LOGO} style={{height:48,objectFit:"contain"}} alt="Granara"/>
          <div>
            <div style={{fontSize:8,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.2em"}}>1889 · O AGRO MAIS INTELIGENTE E SEGURO</div>
            <div style={{fontSize:20,fontFamily:"'Cinzel',serif",fontWeight:700,letterSpacing:"0.15em",color:G.cream}}>PAINEL DE SEGUNDA-FEIRA</div>
            <div style={{fontSize:9,color:G.goldDark,letterSpacing:"0.08em"}}>FONTE: USDA · {today}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
          {/* Brand Toggle */}
          <div style={{
            display:"flex", background:"rgba(0,0,0,0.3)",
            border:`1px solid ${G.goldDark}`, borderRadius:3, overflow:"hidden", marginRight:4,
          }}>
            {["granara","getreide"].map(b => (
              <button key={b} onClick={()=>setBrandId(b)} style={{
                background: brandId===b ? G.gold : "transparent",
                border:"none", cursor:"pointer",
                color: brandId===b ? G.darkGreen : G.cream+"88",
                fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:"0.1em",
                padding:"5px 12px", fontWeight: brandId===b ? "bold" : "normal",
                transition:"all 0.2s",
              }}>{b.toUpperCase()}</button>
            ))}
          </div>
          <a href="https://www.ams.usda.gov/mnreports/wa_gr101.txt" target="_blank" rel="noreferrer"
            style={{fontSize:9,color:G.gold,textDecoration:"none",border:`1px solid ${G.goldDark}`,
              borderRadius:2,padding:"5px 10px",fontFamily:"'Cinzel',serif",letterSpacing:"0.1em"}}>
            ↗ AMS USDA
          </a>
          <a href="https://esmis.nal.usda.gov/publication/crop-progress" target="_blank" rel="noreferrer"
            style={{fontSize:9,color:G.gold,textDecoration:"none",border:`1px solid ${G.goldDark}`,
              borderRadius:2,padding:"5px 10px",fontFamily:"'Cinzel',serif",letterSpacing:"0.1em"}}>
            ↗ CROP PROGRESS
          </a>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",borderBottom:`1px solid ${G.goldDark}44`,padding:"0 26px"}}>
        {[["export","📦  INSPEÇÕES · SEGUNDA"],["quinta","📊  VENDAS E EMBARQUES · QUINTA"],["crop","🌿  PROGRESSO DAS LAVOURAS"],["wasde","📋  OFERTA E DEMANDA · WASDE"],["share","🖼  EXPORTAR CARDS"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setTab(id)} style={{
            background:"none",border:"none",cursor:"pointer",
            fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:"0.12em",
            color:tab===id?G.gold:G.cream+"44",
            borderBottom:tab===id?`2px solid ${G.gold}`:"2px solid transparent",
            padding:"11px 16px",transition:"all 0.2s",
          }}>{lbl}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{padding:"20px 26px 60px",maxWidth:1300,margin:"0 auto"}}>

        {tab==="export" && (
          <div>
            <div style={{display:"flex",gap:14,alignItems:"flex-end",marginBottom:18,flexWrap:"wrap"}}>
              <BtnFetch onClick={fetchAMS} loading={loading.ams} status={status.ams} label="CARREGAR DADOS AMS" />
              <div style={{display:"flex",flexDirection:"column",gap:3}}>
                <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em"}}>DATA DO RELATÓRIO</div>
                <input value={reportDate} onChange={e=>setRD(e.target.value)} placeholder="Ex: MAR 26, 2026"
                  style={{background:"rgba(0,0,0,0.3)",border:`1px solid ${G.goldDark}`,borderRadius:2,
                    padding:"7px 12px",color:"#ffffff",fontFamily:"monospace",fontSize:12}}/>
              </div>
            </div>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <ExportCard label="MILHO" icon={ICON_CORN} data={exportData.corn} onUpdate={(f,v)=>upExp("corn",f,v)} reportDate={reportDate}/>
              <ExportCard label="SOJA"  icon={ICON_SOY}  data={exportData.soy}  onUpdate={(f,v)=>upExp("soy",f,v)}  reportDate={reportDate}/>
            </div>
          </div>
        )}


        {tab==="quinta" && (
          <div>
            <div style={{display:"flex",gap:14,alignItems:"flex-end",marginBottom:18,flexWrap:"wrap"}}>
              <BtnFetch onClick={fetchSales} loading={loading.sales} status={status.sales} label="CARREGAR VENDAS FAS" />
              <div style={{display:"flex",flexDirection:"column",gap:3}}>
                <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em"}}>DATA DO RELATÓRIO</div>
                <input value={salesDate} onChange={e=>setSalesDate(e.target.value)} placeholder="Ex: 04/09/2026"
                  style={{background:"rgba(0,0,0,0.3)",border:`1px solid ${G.goldDark}`,borderRadius:2,
                    padding:"7px 12px",color:"#ffffff",fontFamily:"monospace",fontSize:12}}/>
              </div>
            </div>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <SalesCardExport label="MILHO" icon={ICON_CORN} data={salesData.corn} salesDate={salesDate}
                logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
              <SalesCardExport label="SOJA"  icon={ICON_SOY}  data={salesData.soy}  salesDate={salesDate}
                logo={cardLogo} logoFooter={cardLogoFooter} brand={T} />
            </div>
          </div>
        )}

        {tab==="share" && (
          <ExportTab exportData={exportData} cropData={cropData} reportDate={reportDate} cropDate={cropDate} salesData={salesData} salesDate={salesDate} brand={brand} />
        )}

        {tab==="wasde" && (
          <WasdeTab brand={brand} />
        )}

        {tab==="crop" && (
          <div>
            <div style={{display:"flex",gap:14,alignItems:"flex-end",marginBottom:18,flexWrap:"wrap"}}>
              <BtnFetch onClick={()=>fetchCrop()} loading={loading.crop} status={status.crop} label="CARREGAR CROP PROGRESS" />
              <div style={{display:"flex",flexDirection:"column",gap:3}}>
                <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em"}}>DATA DO RELATÓRIO</div>
                <input value={cropDate} onChange={e=>setCD(e.target.value)} placeholder="Ex: April 20, 2026"
                  style={{background:"rgba(0,0,0,0.3)",border:`1px solid ${G.goldDark}`,borderRadius:2,
                    padding:"7px 12px",color:"#ffffff",fontFamily:"monospace",fontSize:12}}/>
              </div>
            </div>
            {showCropUrl && (
              <div style={{display:"flex",gap:8,alignItems:"flex-end",marginBottom:14,
                background:`${G.midGreen}88`,border:`1px solid ${G.goldDark}`,borderRadius:4,padding:"10px 14px"}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:9,color:G.gold,fontFamily:"'Cinzel',serif",letterSpacing:"0.1em",marginBottom:4}}>
                    COLE O LINK DO .TXT DO ESMIS
                  </div>
                  <input value={cropManualUrl} onChange={e=>setCropManualUrl(e.target.value)}
                    placeholder="https://esmis.nal.usda.gov/sites/default/release-files/.../prog1626.txt"
                    style={{width:"100%",background:"rgba(0,0,0,0.3)",border:`1px solid ${G.gold}`,borderRadius:2,
                      padding:"7px 12px",color:"#ffffff",fontFamily:"monospace",fontSize:11,boxSizing:"border-box"}}/>
                </div>
                <button onClick={()=>fetchCrop(cropManualUrl)} disabled={!cropManualUrl||loading.crop}
                  style={{background:G.gold,border:"none",borderRadius:2,color:G.darkGreen,
                    fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:"0.1em",
                    padding:"8px 14px",cursor:"pointer",fontWeight:"bold",whiteSpace:"nowrap"}}>
                  ⬇ BUSCAR
                </button>
              </div>
            )}
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <CropCard label="MILHO" icon={ICON_CORN} isSoy={false} data={cropData.corn} onUpdate={(s,f,v)=>upCrop("corn",s,f,v)} cropDate={cropDate}/>
              <CropCard label="SOJA"  icon={ICON_SOY}  isSoy={true}  data={cropData.soy}  onUpdate={(s,f,v)=>upCrop("soy",s,f,v)}  cropDate={cropDate}/>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import{r as x,j as e,C as J,O as Z,u as X,L as N,T as F,R as B,a as Q,H as Y,b as K}from"./r3f-Cxgot8AL.js";import{g as $}from"./three-Ub6j6mEZ.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function s(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=s(r);fetch(r.href,o)}})();/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=(...t)=>t.filter((n,s,i)=>!!n&&n.trim()!==""&&i.indexOf(n)===s).join(" ").trim();/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,s,i)=>i?i.toUpperCase():s.toLowerCase());/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=t=>{const n=te(t);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var M={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=t=>{for(const n in t)if(n.startsWith("aria-")||n==="role"||n==="title")return!0;return!1},se=x.createContext({}),ie=()=>x.useContext(se),re=x.forwardRef(({color:t,size:n,strokeWidth:s,absoluteStrokeWidth:i,className:r="",children:o,iconNode:c,...a},l)=>{const{size:d=24,strokeWidth:m=2,absoluteStrokeWidth:g=!1,color:u="currentColor",className:h=""}=ie()??{},y=i??g?Number(s??m)*24/Number(n??d):s??m;return x.createElement("svg",{ref:l,...M,width:n??d??M.width,height:n??d??M.height,stroke:t??u,strokeWidth:y,className:O("lucide",h,r),...!o&&!ne(a)&&{"aria-hidden":"true"},...a},[...c.map(([p,f])=>x.createElement(p,f)),...Array.isArray(o)?o:[o]])});/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=(t,n)=>{const s=x.forwardRef(({className:i,...r},o)=>x.createElement(re,{ref:o,iconNode:n,className:O(`lucide-${ee(E(t))}`,`lucide-${t}`,i),...r}));return s.displayName=E(t),s};/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["path",{d:"M10 16h.01",key:"1bzywj"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"18tbho"}],["path",{d:"M21.946 12.013H2.054",key:"zqlbp7"}],["path",{d:"M6 16h.01",key:"1pmjb7"}]],oe=v("hard-drive",ae);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],ce=v("layout-dashboard",le);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],pe=v("microscope",de);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],he=v("rocket",me);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7",key:"zcdpyk"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1",key:"1yorad"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7",key:"eua70x"}],["path",{d:"M7 21h10",key:"1b0cd5"}]],ue=v("scale",xe);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],ye=v("target",ge);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],I=v("trending-up",fe);/**
 * @license lucide-react v1.8.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],P=v("zap",be);function je({currentPage:t,onNavigate:n}){const s=[{id:"dashboard",label:"Dashboard",Icon:ce},{id:"surgery",label:"Model Surgery",Icon:pe},{id:"pareto",label:"Pareto Explorer",Icon:I},{id:"telemetry",label:"Hardware Telemetry",Icon:P},{id:"export",label:"Export & Deploy",Icon:he}];return e.jsxs("div",{className:"sidebar",children:[e.jsxs("div",{className:"delby-branding",style:{borderBottom:"1px solid #30363d",paddingBottom:"20px",marginBottom:"20px",marginTop:0,paddingTop:0},children:[e.jsx("div",{className:"delby-logo",children:"DELBY AI"}),e.jsx("div",{className:"delby-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),e.jsxs("div",{style:{marginBottom:"20px"},children:[e.jsx("h2",{style:{fontSize:"18px",fontWeight:"600",marginBottom:"10px",color:"#e6edf3"},children:"DepthJetson-Foundry"}),e.jsx("p",{style:{fontSize:"12px",color:"#8b949e",lineHeight:"1.5"},children:"Interactive TensorRT optimization workbench for Depth-Anything-V2 on Jetson Orin"})]}),e.jsx("nav",{children:e.jsx("ul",{className:"nav-menu",style:{marginBottom:"20px"},children:s.map(i=>{const r=i.Icon;return e.jsxs("li",{className:`nav-item ${t===i.id?"active":""}`,onClick:()=>n(i.id),style:{display:"flex",alignItems:"center",gap:"10px"},children:[e.jsx(r,{size:18,strokeWidth:2}),i.label]},i.id)})})}),e.jsx("div",{className:"card",style:{marginTop:"auto"},children:e.jsxs("div",{style:{fontSize:"12px",color:"#8b949e"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"About This Tool"}),e.jsx("p",{style:{marginTop:"10px",lineHeight:"1.5"},children:"Transform Depth-Anything-V2 models into production-ready Jetson Orin inference engines with interactive optimization."}),e.jsxs("div",{style:{marginTop:"15px",paddingTop:"15px",borderTop:"1px solid #30363d"},children:[e.jsxs("div",{style:{marginBottom:"5px"},children:[e.jsx("strong",{children:"Model:"})," Depth-Anything-V2"]}),e.jsxs("div",{style:{marginBottom:"5px"},children:[e.jsx("strong",{children:"Hardware:"})," Jetson Orin Nano"]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Framework:"})," TensorRT 8.x"]})]})]})})]})}const S={small:{name:"Depth-Anything-V2-Small",backbone:"ViT-S/14",params:24.8,baselineMAE:.032,baselineRMSE:.128,baselineDelta1:.954,layers:[{name:"patch_embed",type:"conv",params:.3,operations:12.8},{name:"encoder_block_1",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_2",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_3",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_4",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_5",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_6",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_7",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_8",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_9",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_10",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_11",type:"attention",params:2.1,operations:45.2},{name:"encoder_block_12",type:"attention",params:2.1,operations:45.2},{name:"decoder",type:"conv",params:3.8,operations:156.4}]},base:{name:"Depth-Anything-V2-Base",backbone:"ViT-B/14",params:97.5,baselineMAE:.029,baselineRMSE:.115,baselineDelta1:.967,layers:[{name:"patch_embed",type:"conv",params:.6,operations:25.6},{name:"encoder_block_1",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_2",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_3",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_4",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_5",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_6",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_7",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_8",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_9",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_10",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_11",type:"attention",params:8.4,operations:180.8},{name:"encoder_block_12",type:"attention",params:8.4,operations:180.8},{name:"decoder",type:"conv",params:4.2,operations:312.8}]},large:{name:"Depth-Anything-V2-Large",backbone:"ViT-L/14",params:335.3,baselineMAE:.026,baselineRMSE:.106,baselineDelta1:.975,layers:[{name:"patch_embed",type:"conv",params:1.2,operations:51.2},{name:"encoder_block_1",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_2",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_3",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_4",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_5",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_6",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_7",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_8",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_9",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_10",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_11",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_12",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_13",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_14",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_15",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_16",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_17",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_18",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_19",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_20",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_21",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_22",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_23",type:"attention",params:28.1,operations:603.6},{name:"encoder_block_24",type:"attention",params:28.1,operations:603.6},{name:"decoder",type:"conv",params:5.8,operations:625.6}]}},k=[{width:320,height:240,label:"320×240 (QVGA)"},{width:640,height:480,label:"640×480 (VGA)"},{width:800,height:600,label:"800×600 (SVGA)"},{width:1024,height:768,label:"1024×768 (XGA)"},{width:1280,height:720,label:"1280×720 (HD)"},{width:1920,height:1080,label:"1920×1080 (FHD)"}],C=[1,2,4,8,16];function ve({config:t,onChange:n,onOptimize:s,isOptimizing:i}){const r=Object.keys(S),o=["FP32","FP16","INT8"],c=["maxn","15W","10W","7W"];return e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"Optimization Controls"}),e.jsxs("div",{style:{display:"grid",gap:"20px"},children:[e.jsxs("div",{className:"slider-group",children:[e.jsxs("div",{className:"slider-label",children:[e.jsx("span",{className:"slider-label-text",children:"Model Architecture"}),e.jsx("span",{className:"slider-value",children:t.modelName})]}),e.jsx("div",{className:"button-group",children:r.map(a=>e.jsx("button",{className:`button ${t.modelName===a?"button-primary":"button-secondary"}`,onClick:()=>n({...t,modelName:a}),children:a},a))}),e.jsxs("div",{style:{fontSize:"11px",color:"#8b949e",marginTop:"5px"},children:["Parameters: ",S[t.modelName].params.toFixed(1),"M"]})]}),e.jsxs("div",{className:"slider-group",children:[e.jsxs("div",{className:"slider-label",children:[e.jsx("span",{className:"slider-label-text",children:"Precision Mode"}),e.jsx("span",{className:"slider-value",children:t.precision})]}),e.jsx("div",{className:"button-group",children:o.map(a=>e.jsx("button",{className:`button ${t.precision===a?"button-primary":"button-secondary"}`,onClick:()=>n({...t,precision:a}),children:a},a))}),e.jsxs("div",{style:{fontSize:"11px",color:"#8b949e",marginTop:"5px"},children:[t.precision==="FP32"&&"Full precision - best accuracy, slowest",t.precision==="FP16"&&"Half precision - 2.5× faster, minimal accuracy loss",t.precision==="INT8"&&"8-bit quantized - 5× faster, requires calibration"]})]}),e.jsxs("div",{className:"slider-group",children:[e.jsxs("div",{className:"slider-label",children:[e.jsx("span",{className:"slider-label-text",children:"Input Resolution"}),e.jsxs("span",{className:"slider-value",children:[t.resolution.width,"×",t.resolution.height]})]}),e.jsx("input",{type:"range",min:"0",max:k.length-1,value:k.findIndex(a=>a.width===t.resolution.width&&a.height===t.resolution.height),onChange:a=>{const l=parseInt(a.target.value);n({...t,resolution:k[l]})}}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"10px",color:"#6e7681",marginTop:"5px"},children:[e.jsx("span",{children:"320×240"}),e.jsx("span",{children:"1920×1080"})]})]}),e.jsxs("div",{className:"slider-group",children:[e.jsxs("div",{className:"slider-label",children:[e.jsx("span",{className:"slider-label-text",children:"Batch Size"}),e.jsx("span",{className:"slider-value",children:t.batchSize})]}),e.jsx("input",{type:"range",min:"0",max:C.length-1,value:C.indexOf(t.batchSize),onChange:a=>{const l=parseInt(a.target.value);n({...t,batchSize:C[l]})}}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"10px",color:"#6e7681",marginTop:"5px"},children:[e.jsx("span",{children:"1"}),e.jsx("span",{children:"16"})]})]}),e.jsxs("div",{className:"slider-group",children:[e.jsxs("div",{className:"slider-label",children:[e.jsx("span",{className:"slider-label-text",children:"Power Mode"}),e.jsx("span",{className:"slider-value",children:t.powerMode})]}),e.jsx("div",{className:"button-group",children:c.map(a=>e.jsx("button",{className:`button ${t.powerMode===a?"button-primary":"button-secondary"}`,onClick:()=>n({...t,powerMode:a}),style:{flex:1},children:a},a))})]}),e.jsxs("div",{className:"slider-group",children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"10px",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:t.useDLA,onChange:a=>n({...t,useDLA:a.target.checked}),disabled:t.precision==="FP32",style:{width:"18px",height:"18px",cursor:"pointer"}}),e.jsxs("span",{style:{fontSize:"14px",color:t.precision==="FP32"?"#6e7681":"#e6edf3"},children:["Enable DLA Offloading",t.precision==="FP32"&&" (requires FP16/INT8)"]})]}),e.jsx("div",{style:{fontSize:"11px",color:"#8b949e",marginTop:"5px",marginLeft:"28px"},children:"Offload operations to Deep Learning Accelerator for improved efficiency"})]}),e.jsx("button",{className:"button button-primary",onClick:s,disabled:i,style:{width:"100%",marginTop:"10px",padding:"12px",fontSize:"15px",fontWeight:"600"},children:i?e.jsxs(e.Fragment,{children:[e.jsx("span",{style:{animation:"pulse 2s infinite"},children:"⚙️"}),"Optimizing..."]}):e.jsx(e.Fragment,{children:"🚀 Optimize Configuration"})})]})]})}function _e({performance:t,accuracy:n}){if(!t)return e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"Performance Metrics"}),e.jsx("p",{style:{color:"#8b949e",textAlign:"center",padding:"40px 20px"},children:"Configure and optimize a model to see performance metrics"})]});const s=o=>o>=30?"#3fb950":o>=15?"#d29922":"#f85149",i=o=>o<=1?"#3fb950":o<=3?"#d29922":"#f85149",r=s(t.fps);return i((n==null?void 0:n.degradation)||0),e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"Performance Metrics"}),e.jsxs("div",{className:"grid grid-3",style:{marginBottom:"20px"},children:[e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Latency (per image)"}),e.jsxs("div",{className:"metric-value",children:[t.latency.perImage.toFixed(2),e.jsx("span",{className:"metric-unit",children:"ms"})]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Throughput"}),e.jsxs("div",{className:"metric-value",style:{color:r},children:[t.fps.toFixed(1),e.jsx("span",{className:"metric-unit",children:"FPS"})]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Images/sec (batch)"}),e.jsxs("div",{className:"metric-value",children:[t.fpsPerImage.toFixed(1),e.jsx("span",{className:"metric-unit",children:"img/s"})]})]})]}),e.jsxs("div",{className:"grid grid-3",style:{marginBottom:"20px"},children:[e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Memory Usage"}),e.jsxs("div",{className:"metric-value",children:[t.memory.total.toFixed(0),e.jsx("span",{className:"metric-unit",children:"MB"})]}),e.jsxs("div",{style:{fontSize:"11px",color:"#8b949e",marginTop:"5px"},children:["Model: ",t.memory.model.toFixed(0),"MB | Act: ",t.memory.activation.toFixed(0),"MB"]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Power Draw"}),e.jsxs("div",{className:"metric-value",children:[t.power.toFixed(1),e.jsx("span",{className:"metric-unit",children:"W"})]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"GPU Utilization"}),e.jsxs("div",{className:"metric-value",children:[t.utilization.toFixed(0),e.jsx("span",{className:"metric-unit",children:"%"})]})]})]}),n&&e.jsx(e.Fragment,{children:e.jsxs("div",{style:{borderTop:"1px solid #30363d",paddingTop:"20px",marginTop:"10px"},children:[e.jsx("h4",{style:{fontSize:"15px",fontWeight:"600",marginBottom:"15px",color:"#e6edf3"},children:"Depth Estimation Accuracy"}),e.jsxs("div",{className:"grid grid-3",style:{marginBottom:"15px"},children:[e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"MAE (Error)"}),e.jsx("div",{className:"metric-value",style:{fontSize:"20px"},children:n.mae.toFixed(4)})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"RMSE"}),e.jsx("div",{className:"metric-value",style:{fontSize:"20px"},children:n.rmse.toFixed(4)})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"δ < 1.25 (higher better)"}),e.jsxs("div",{className:"metric-value",style:{fontSize:"20px"},children:[(n.delta1*100).toFixed(1),e.jsx("span",{className:"metric-unit",children:"%"})]})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[e.jsxs("span",{className:`badge ${n.degradation<=1?"badge-success":n.degradation<=3?"badge-warning":"badge-danger"}`,children:[n.degradation>0?"+":"",n.degradation.toFixed(2),"% degradation from FP32"]}),n.degradation<=1&&e.jsx("span",{style:{fontSize:"12px",color:"#3fb950"},children:"✓ Excellent accuracy retention"})]})]})}),t.throttling&&e.jsxs("div",{style:{marginTop:"15px",padding:"12px",background:"rgba(248, 81, 73, 0.1)",border:"1px solid rgba(248, 81, 73, 0.3)",borderRadius:"6px",fontSize:"13px",color:"#f85149"},children:["⚠️ ",e.jsx("strong",{children:"Thermal Throttling Detected"}),e.jsxs("div",{style:{marginTop:"5px",fontSize:"12px"},children:["Temperature: ",t.temperature.toFixed(1),"°C - Performance reduced by thermal limits"]})]}),e.jsx("div",{style:{marginTop:"20px",paddingTop:"15px",borderTop:"1px solid #30363d"},children:e.jsxs("div",{style:{fontSize:"12px",color:"#8b949e"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Optimization Details"}),e.jsxs("div",{style:{marginTop:"8px",display:"grid",gap:"5px"},children:[e.jsxs("div",{children:["Compute-bound latency: ",t.latency.compute.toFixed(2),"ms"]}),e.jsxs("div",{children:["Memory-bound latency: ",t.latency.memory.toFixed(2),"ms"]}),e.jsxs("div",{children:["Total FLOPs: ",t.flops.toFixed(1)," GFLOPs"]})]})]})})]})}function T({data:t,label:n,color:s,unit:i,maxValue:r}){const o=x.useRef(null);return x.useEffect(()=>{const c=o.current;if(!c||!t||t.length===0)return;const a=c.getContext("2d"),l=c.width,d=c.height;a.clearRect(0,0,l,d),a.strokeStyle="#30363d",a.lineWidth=1;for(let u=0;u<=4;u++){const h=d/4*u;a.beginPath(),a.moveTo(0,h),a.lineTo(l,h),a.stroke()}if(t.length<2)return;a.strokeStyle=s,a.lineWidth=2,a.beginPath();const m=l/(t.length-1);t.forEach((u,h)=>{const y=h*m,p=d-u/r*d;h===0?a.moveTo(y,p):a.lineTo(y,p)}),a.stroke(),a.lineTo(l,d),a.lineTo(0,d),a.closePath();const g=a.createLinearGradient(0,0,0,d);g.addColorStop(0,s+"40"),g.addColorStop(1,s+"00"),a.fillStyle=g,a.fill()},[t,s,r]),e.jsxs("div",{style:{marginBottom:"20px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"13px",color:"#8b949e",fontWeight:"500"},children:n}),e.jsxs("span",{style:{fontSize:"15px",color:s,fontWeight:"600"},children:[t&&t.length>0?t[t.length-1].toFixed(1):"0.0",i]})]}),e.jsx("canvas",{ref:o,width:400,height:80,style:{width:"100%",height:"80px",borderRadius:"4px",background:"#0a0e14"}}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"10px",color:"#6e7681",marginTop:"4px"},children:[e.jsxs("span",{children:["0",i]}),e.jsxs("span",{children:[r,i]})]})]})}function Ne({telemetryHistory:t,isRunning:n}){const s=t.map(a=>a.gpu.utilization),i=t.map(a=>a.memory.percent),r=t.map(a=>a.power),o=t.map(a=>a.temperature),c=t[t.length-1];return e.jsxs("div",{className:"card",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"},children:[e.jsx("h3",{className:"card-title",style:{marginBottom:0},children:"Hardware Telemetry"}),e.jsxs("div",{className:"status-indicator",style:{background:n?"rgba(63, 185, 80, 0.15)":"rgba(139, 148, 158, 0.15)"},children:[e.jsx("div",{className:"status-pulse",style:{background:n?"#3fb950":"#8b949e"}}),e.jsx("span",{style:{color:n?"#3fb950":"#8b949e"},children:n?"Inference Active":"Idle"})]})]}),c&&e.jsxs("div",{className:"grid grid-2",style:{marginBottom:"25px"},children:[e.jsxs("div",{style:{padding:"15px",background:"#161b22",borderRadius:"6px",border:"1px solid #30363d"},children:[e.jsx("div",{style:{fontSize:"11px",color:"#8b949e",marginBottom:"5px",textTransform:"uppercase",letterSpacing:"0.5px"},children:"GPU Frequency"}),e.jsxs("div",{style:{fontSize:"20px",fontWeight:"600",color:"#58a6ff"},children:[c.gpu.frequency.gpu," MHz"]})]}),e.jsxs("div",{style:{padding:"15px",background:"#161b22",borderRadius:"6px",border:"1px solid #30363d"},children:[e.jsx("div",{style:{fontSize:"11px",color:"#8b949e",marginBottom:"5px",textTransform:"uppercase",letterSpacing:"0.5px"},children:"Memory Frequency"}),e.jsxs("div",{style:{fontSize:"20px",fontWeight:"600",color:"#3fb950"},children:[c.gpu.frequency.emc," MHz"]})]})]}),e.jsx(T,{data:s,label:"GPU Utilization",color:"#58a6ff",unit:"%",maxValue:100}),e.jsx(T,{data:i,label:"Memory Usage",color:"#3fb950",unit:"%",maxValue:100}),e.jsx(T,{data:r,label:"Power Consumption",color:"#d29922",unit:"W",maxValue:20}),e.jsx(T,{data:o,label:"Temperature",color:"#f85149",unit:"°C",maxValue:100}),c&&c.throttling&&e.jsxs("div",{style:{marginTop:"15px",padding:"12px",background:"rgba(248, 81, 73, 0.1)",border:"1px solid rgba(248, 81, 73, 0.3)",borderRadius:"6px",fontSize:"13px",color:"#f85149",display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("span",{style:{fontSize:"16px"},children:"🔥"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Thermal Throttling Active"}),e.jsx("div",{style:{fontSize:"12px",marginTop:"3px"},children:"Temperature exceeded 87°C - GPU frequency reduced to prevent overheating"})]})]}),t.length===0&&e.jsxs("div",{style:{textAlign:"center",padding:"40px 20px",color:"#8b949e"},children:[e.jsx("div",{style:{fontSize:"48px",marginBottom:"10px"},children:"📡"}),e.jsx("p",{children:"No telemetry data yet"}),e.jsx("p",{style:{fontSize:"12px",marginTop:"5px"},children:"Run an optimization to see live hardware metrics"})]})]})}function L({config:t,onConfigChange:n,onOptimize:s,isOptimizing:i,performance:r,accuracy:o,telemetryHistory:c,isInferenceRunning:a}){return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"header",children:[e.jsx("h1",{children:"TensorRT Optimization Dashboard"}),e.jsx("p",{children:"Interactive model surgery for Depth-Anything-V2 on Jetson Orin"})]}),e.jsx("div",{style:{marginBottom:"30px"},children:e.jsx("div",{className:"card",style:{background:"linear-gradient(135deg, #1c2128 0%, #161b22 100%)",border:"1px solid #30363d"},children:e.jsxs("div",{children:[e.jsxs("h2",{style:{fontSize:"24px",fontWeight:"600",marginBottom:"12px",lineHeight:"1.3"},children:[e.jsx("span",{style:{background:"linear-gradient(135deg, var(--delby-blue), var(--delby-cyan))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:"Depth-Anything-V2"})," → Jetson Orin TensorRT"]}),e.jsxs("p",{style:{color:"#8b949e",marginBottom:"0",lineHeight:"1.6",fontSize:"15px"},children:["Find the configuration that hits your ",e.jsx("strong",{style:{color:"#58a6ff"},children:"latency target"})," without sacrificing"," ",e.jsx("strong",{style:{color:"#d29922"},children:"accuracy"}),". Interactive optimization workbench with real TensorRT performance models."]})]})})}),e.jsxs("div",{className:"grid grid-2",children:[e.jsxs("div",{children:[e.jsx(ve,{config:t,onChange:n,onOptimize:s,isOptimizing:i}),r&&e.jsxs("div",{className:"card",style:{marginTop:"20px"},children:[e.jsx("h3",{className:"card-title",children:"Configuration Summary"}),e.jsx("div",{style:{fontSize:"13px",color:"#8b949e",lineHeight:"1.8"},children:e.jsxs("div",{style:{display:"grid",gap:"8px"},children:[e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Model:"})," ",t.modelName," (",r.model.params.toFixed(1),"M params)"]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Precision:"})," ",t.precision]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Resolution:"})," ",t.resolution.width,"×",t.resolution.height]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Batch Size:"})," ",t.batchSize]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Power Mode:"})," ",t.powerMode]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"DLA:"})," ",t.useDLA?"Enabled":"Disabled"]})]})})]})]}),e.jsxs("div",{children:[e.jsx(_e,{performance:r,accuracy:o}),e.jsx(Ne,{telemetryHistory:c,isRunning:a})]})]}),e.jsxs("div",{className:"card",style:{marginTop:"20px"},children:[e.jsx("h3",{className:"card-title",children:"Workflow"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px",maxWidth:"700px"},children:[e.jsxs("div",{style:{display:"flex",gap:"15px",alignItems:"start"},children:[e.jsx("div",{style:{minWidth:"32px",height:"32px",borderRadius:"50%",background:"rgba(88, 166, 255, 0.15)",color:"#58a6ff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"600",fontSize:"14px"},children:"1"}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3",fontSize:"14px"},children:"Configure Model"}),e.jsx("p",{style:{color:"#8b949e",fontSize:"13px",marginTop:"4px",lineHeight:"1.5"},children:"Select model architecture, precision mode, resolution, and batch size"})]})]}),e.jsxs("div",{style:{display:"flex",gap:"15px",alignItems:"start"},children:[e.jsx("div",{style:{minWidth:"32px",height:"32px",borderRadius:"50%",background:"rgba(88, 166, 255, 0.15)",color:"#58a6ff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"600",fontSize:"14px"},children:"2"}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3",fontSize:"14px"},children:"Optimize & Profile"}),e.jsx("p",{style:{color:"#8b949e",fontSize:"13px",marginTop:"4px",lineHeight:"1.5"},children:"Run optimization to see performance metrics and hardware telemetry"})]})]}),e.jsxs("div",{style:{display:"flex",gap:"15px",alignItems:"start"},children:[e.jsx("div",{style:{minWidth:"32px",height:"32px",borderRadius:"50%",background:"rgba(88, 166, 255, 0.15)",color:"#58a6ff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"600",fontSize:"14px"},children:"3"}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3",fontSize:"14px"},children:"Explore Pareto Frontier"}),e.jsx("p",{style:{color:"#8b949e",fontSize:"13px",marginTop:"4px",lineHeight:"1.5"},children:"Visualize tradeoffs in 3D and find Pareto-optimal configurations"})]})]}),e.jsxs("div",{style:{display:"flex",gap:"15px",alignItems:"start"},children:[e.jsx("div",{style:{minWidth:"32px",height:"32px",borderRadius:"50%",background:"rgba(88, 166, 255, 0.15)",color:"#58a6ff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"600",fontSize:"14px"},children:"4"}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3",fontSize:"14px"},children:"Export & Deploy"}),e.jsx("p",{style:{color:"#8b949e",fontSize:"13px",marginTop:"4px",lineHeight:"1.5"},children:"Generate TensorRT build scripts and deployment code"})]})]})]})]})]})}function Se({position:t,color:n,size:s,data:i,selected:r,onSelect:o}){const c=x.useRef(),[a,l]=B.useState(!1);return Q(()=>{if(c.current){const d=r?2.5:a?2:1;c.current.scale.lerp(new $(d,d,d),.1)}}),e.jsxs("group",{position:t,children:[e.jsxs("mesh",{ref:c,onClick:d=>{d.stopPropagation(),o(i)},onPointerOver:d=>{d.stopPropagation(),l(!0),document.body.style.cursor="pointer"},onPointerOut:()=>{l(!1),document.body.style.cursor="default"},children:[e.jsx("sphereGeometry",{args:[s,16,16]}),e.jsx("meshStandardMaterial",{color:n,emissive:n,emissiveIntensity:r?.5:a?.3:.1,metalness:.8,roughness:.2})]}),(a||r)&&e.jsx(Y,{distanceFactor:10,position:[0,s*1.5,0],children:e.jsxs("div",{style:{background:"rgba(22, 27, 34, 0.95)",border:"1px solid #30363d",borderRadius:"6px",padding:"10px",fontSize:"11px",color:"#e6edf3",whiteSpace:"nowrap",pointerEvents:"none",backdropFilter:"blur(8px)"},children:[e.jsxs("div",{style:{fontWeight:600,marginBottom:"5px",color:"#58a6ff"},children:[i.config.modelName," | ",i.config.precision]}),e.jsxs("div",{children:["Resolution: ",i.config.resolution.width,"×",i.config.resolution.height]}),e.jsxs("div",{children:["Batch: ",i.config.batchSize]}),e.jsxs("div",{style:{marginTop:"5px",paddingTop:"5px",borderTop:"1px solid #30363d"},children:[e.jsxs("div",{children:["Latency: ",i.latency.toFixed(2),"ms"]}),e.jsxs("div",{children:["Memory: ",i.memory.toFixed(0),"MB"]}),e.jsxs("div",{children:["MAE: ",i.mae.toFixed(4)]})]})]})})]})}function ze({ranges:t}){const{xRange:n,yRange:s,zRange:i}=t,r="#6e7681",o="#30363d";return e.jsxs("group",{children:[e.jsx(N,{points:[[0,0,0],[n,0,0]],color:r,lineWidth:2}),e.jsx(F,{position:[n+2,0,0],fontSize:1.2,color:"#58a6ff",anchorX:"left",children:"Latency (ms)"}),e.jsx(N,{points:[[0,0,0],[0,s,0]],color:r,lineWidth:2}),e.jsx(F,{position:[0,s+2,0],fontSize:1.2,color:"#3fb950",anchorY:"bottom",children:"Memory (MB)"}),e.jsx(N,{points:[[0,0,0],[0,0,i]],color:r,lineWidth:2}),e.jsx(F,{position:[0,0,i+2],fontSize:1.2,color:"#d29922",anchorX:"left",children:"MAE"}),[0,.25,.5,.75,1].map((c,a)=>e.jsxs("group",{children:[e.jsx(N,{points:[[n*c,0,0],[n*c,s,0]],color:o,lineWidth:1,transparent:!0,opacity:.3}),e.jsx(N,{points:[[0,s*c,0],[n,s*c,0]],color:o,lineWidth:1,transparent:!0,opacity:.3})]},a))]})}function Te({frontierPoints:t,ranges:n}){const{xRange:s,yRange:i,zRange:r}=n;if(t.length<3)return null;const o=t.map(c=>{const a=c.latency/c.latency_max*s,l=c.memory/c.memory_max*i,d=c.mae/c.mae_max*r;return new $(a,l,d)});return e.jsx(N,{points:o,color:"#58a6ff",lineWidth:3,transparent:!0,opacity:.6,dashed:!0,dashScale:50,dashSize:1,gapSize:.5})}function we({autoRotate:t}){const{camera:n}=X();return x.useEffect(()=>{n.position.set(30,25,30),n.lookAt(10,10,5)},[n]),null}function ke({points:t,frontierPoints:n,selectedPoint:s,onSelectPoint:i,autoRotate:r}){const o=x.useMemo(()=>{const a=t.map(h=>h.latency),l=t.map(h=>h.memory),d=t.map(h=>h.mae),m=Math.max(...a),g=Math.max(...l),u=Math.max(...d);return{xRange:20,yRange:20,zRange:10,latency_max:m,memory_max:g,mae_max:u}},[t]),c=x.useMemo(()=>n.map(a=>({...a,latency_max:o.latency_max,memory_max:o.memory_max,mae_max:o.mae_max})),[n,o]);return e.jsxs(e.Fragment,{children:[e.jsx(we,{autoRotate:r}),e.jsx(Z,{enableDamping:!0,dampingFactor:.05,autoRotate:r,autoRotateSpeed:.5,minDistance:15,maxDistance:80}),e.jsx("ambientLight",{intensity:.5}),e.jsx("pointLight",{position:[30,30,30],intensity:1}),e.jsx("pointLight",{position:[-30,-30,30],intensity:.5}),e.jsx(ze,{ranges:o}),e.jsx(Te,{frontierPoints:c,ranges:o}),t.map(a=>{const l=n.some(p=>p.id===a.id),d=(s==null?void 0:s.id)===a.id,m=a.latency/o.latency_max*o.xRange,g=a.memory/o.memory_max*o.yRange,u=a.mae/o.mae_max*o.zRange,h=l?"#58a6ff":"#6e7681",y=l?.4:.25;return e.jsx(Se,{position:[m,g,u],color:h,size:y,data:a,selected:d,onSelect:i},a.id)})]})}function Ce({points:t,frontierPoints:n,selectedPoint:s,onSelectPoint:i,autoRotate:r=!0}){return e.jsx("div",{style:{width:"100%",height:"100%",background:"#0a0e14",borderRadius:"8px",overflow:"hidden"},children:e.jsxs(J,{camera:{position:[30,25,30],fov:50},gl:{antialias:!0,alpha:!0},children:[e.jsx("color",{attach:"background",args:["#0a0e14"]}),e.jsx("fog",{attach:"fog",args:["#0a0e14",40,100]}),e.jsx(ke,{points:t,frontierPoints:n,selectedPoint:s,onSelectPoint:i,autoRotate:r})]})})}const R={nano:{name:"Jetson Orin Nano",gpu:{cudaCores:1024,tensorCores:32,maxFreq:625,memory:8,bandwidth:68},dla:{available:!0,count:1,int8Performance:40},power:{modes:{maxn:{power:15,cpuFreq:1500,gpuFreq:625},"15W":{power:15,cpuFreq:1500,gpuFreq:625},"10W":{power:10,cpuFreq:1200,gpuFreq:510},"7W":{power:7,cpuFreq:900,gpuFreq:420}}},thermal:{maxTemp:97,throttleTemp:87}},nx:{name:"Jetson Orin NX",gpu:{cudaCores:1024,tensorCores:32,maxFreq:765,memory:16,bandwidth:102},dla:{available:!0,count:2,int8Performance:70},power:{modes:{maxn:{power:25,cpuFreq:2e3,gpuFreq:765},"25W":{power:25,cpuFreq:2e3,gpuFreq:765},"15W":{power:15,cpuFreq:1500,gpuFreq:625},"10W":{power:10,cpuFreq:1200,gpuFreq:510}}},thermal:{maxTemp:97,throttleTemp:87}}},D={FP32:{name:"FP32",bytesPerParam:4,relativeThroughput:1,accuracyLoss:0,calibrationRequired:!1,dlaSupport:!1},FP16:{name:"FP16",bytesPerParam:2,relativeThroughput:2.5,accuracyLoss:.005,calibrationRequired:!1,dlaSupport:!0},INT8:{name:"INT8",bytesPerParam:1,relativeThroughput:5,accuracyLoss:.02,calibrationRequired:!0,dlaSupport:!0}},w={engineFixedCost:50,activationMultiplier:1.3,calibrationCacheSize:10};function W(t,n,s){const i=t.layers.reduce((o,c)=>o+c.operations,0),r=n.width*n.height/50176;return i*r*s}function H(t,n,s,i){const r=D[n],o=t.params*r.bytesPerParam/1024,c=4*768*s.width*s.height*i/(1024*1024),a=w.engineFixedCost,l=n==="INT8"?w.calibrationCacheSize:0,d=o+c*w.activationMultiplier+a+l;return{model:o,activation:c*w.activationMultiplier,engine:a,calibration:l,total:d}}function Fe(t,n,s,i,r,o,c=!1){const a=R[r],l=D[n],d=a.power.modes[o],m=W(t,s,i),g=a.gpu.cudaCores*2*(a.gpu.maxFreq/1e3),u=l.name!=="FP32"?a.gpu.tensorCores/32*8:1,h=d.gpuFreq/a.gpu.maxFreq,y=g*h*l.relativeThroughput*u,p=m/y*1e3,f=H(t,n,s,i),b=a.gpu.bandwidth*h,_=f.total/1024/b*1e3;let j=1;c&&a.dla.available&&n!=="FP32"&&(j=.85);const G=Math.max(p,_)*j+.5,U=i===1?1:Math.pow(i,.92),A=G/U;return{total:A,compute:p,memory:_,perImage:A/i}}function Me(t){return 1e3/t.total}function Ie(t,n,s){const r=R[t].power.modes[n],o=r.power*.3,c=r.power*.7*(s/100);return o+c}function Pe(t,n=25,s=.8){const i=3.5/s,r=t*i;return n+r}function Re(t,n){const s=R[n];return t>=s.thermal.throttleTemp?{isThrottling:!0,performanceLoss:Math.min(.5,(t-s.thermal.throttleTemp)/10*.2),temperature:t}:{isThrottling:!1,performanceLoss:0,temperature:t}}function q(t){const{modelName:n,precision:s,resolution:i,batchSize:r,hardware:o,powerMode:c,useDLA:a}=t,l=S[n],d=H(l,s,i,r),m=Fe(l,s,i,r,o,c,a),g=Me(m),u=Math.min(95,m.compute/m.total*100),h=Ie(o,c,u),y=Pe(h),p=Re(y,o),f=g*(1-p.performanceLoss),b=m.total/(1-p.performanceLoss);return{model:l,precision:s,resolution:i,batchSize:r,memory:d,latency:{...m,total:b,perImage:b/r},fps:f,fpsPerImage:f*r,power:h,temperature:p.temperature,throttling:p.isThrottling,utilization:u,flops:W(l,i,r)}}function De(t,n,s=.95){const i=D[n];if(n==="FP32")return t;if(n==="FP16"){const r=(Math.random()-.5)*.003*t;return t*(1+i.accuracyLoss)+r}else if(n==="INT8"){const r=1.5+(1-s)*2,o=i.accuracyLoss*r,c=(Math.random()-.5)*.005*t;return t*(1+o)+c}return t}function Ae(t,n){const i=n.width*n.height;if(i>=921600)return 0;const r=i/921600,o=(1-Math.sqrt(r))*.15;return t*o}function V(t,n,s,i=.95){const r=t.baselineMAE,o=t.baselineRMSE,c=t.baselineDelta1,a=De(r,n,i),l=Ae(r,s),d=a+l,m=d/r,g=o*m,u=d/r,h=c*(2-u)/2,y=Math.min(.99,h+.03),p=Math.min(.995,y+.015),f=d,b=Math.pow(d,2)*1.5;return{mae:d,rmse:g,absRel:f,sqRel:b,delta1:h,delta2:y,delta3:p,baselineMAE:r,degradation:(d-r)/r*100}}function Ee(t,n){let s=!1,i=!1;return t.latency<n.latency&&(s=!0),t.latency>n.latency&&(i=!0),t.memory<n.memory&&(s=!0),t.memory>n.memory&&(i=!0),t.mae<n.mae&&(s=!0),t.mae>n.mae&&(i=!0),s&&!i}function Le(t){const n=[];for(const s of t){let i=!1;for(const r of t)if(s.id!==r.id&&Ee(r,s)){i=!0;break}i||n.push(s)}return n}function Be(t){const n=t.length;if(n<=2)return t.map(r=>({...r,crowdingDistance:1/0}));const s=new Array(n).fill(0),i=["latency","memory","mae"];for(const r of i){const o=[...t].sort((a,l)=>a[r]-l[r]);s[0]=1/0,s[n-1]=1/0;const c=o[n-1][r]-o[0][r];if(c!==0)for(let a=1;a<n-1;a++){const l=t.findIndex(d=>d.id===o[a].id);s[l]+=(o[a+1][r]-o[a-1][r])/c}}return t.map((r,o)=>({...r,crowdingDistance:s[o]}))}function $e(t="nano",n="15W"){const s=[];let i=0;const r=Object.keys(S),o=["FP32","FP16","INT8"];for(const c of r)for(const a of o)for(const l of k)for(const d of C)c==="large"&&l.width>=1920&&d>=8||s.push({id:i++,modelName:c,precision:a,resolution:l,batchSize:d,hardware:t,powerMode:n,useDLA:a!=="FP32"});return s}function Oe(t="nano",n="15W",s=.95){const r=$e(t,n).map(a=>{const l=q(a),d=V(S[a.modelName],a.precision,a.resolution,s);return{id:a.id,config:a,latency:l.latency.perImage,memory:l.memory.total,mae:d.mae,fps:l.fpsPerImage,power:l.power,accuracy:d,performance:l}}),o=Le(r),c=Be(o);return{allPoints:r,frontier:c,stats:{totalConfigs:r.length,frontierSize:o.length,paretoRatio:o.length/r.length*100}}}function We(t,n="balanced"){if(n==="latency")return t.reduce((s,i)=>i.latency<s.latency?i:s);if(n==="memory")return t.reduce((s,i)=>i.memory<s.memory?i:s);if(n==="accuracy")return t.reduce((s,i)=>i.mae<s.mae?i:s);if(n==="balanced"){const s=Math.max(...t.map(l=>l.latency))-Math.min(...t.map(l=>l.latency)),i=Math.max(...t.map(l=>l.memory))-Math.min(...t.map(l=>l.memory)),r=Math.max(...t.map(l=>l.mae))-Math.min(...t.map(l=>l.mae)),o=Math.min(...t.map(l=>l.latency)),c=Math.min(...t.map(l=>l.memory)),a=Math.min(...t.map(l=>l.mae));return t.map(l=>({...l,score:(l.latency-o)/s*.4+(l.memory-c)/i*.3+(l.mae-a)/r*.3})).reduce((l,d)=>d.score<l.score?d:l)}return t[0]}function He({config:t}){const[n,s]=x.useState(null),[i,r]=x.useState(!1),[o,c]=x.useState(null),[a,l]=x.useState(!0),[d,m]=x.useState({maxLatency:null,maxMemory:null,maxMAE:null,minFPS:null}),[g,u]=x.useState([]),h=()=>{r(!0),setTimeout(()=>{const p=Oe(t.hardware||"nano",t.powerMode||"15W",.95);s(p),u(p.allPoints),r(!1)},1500)};x.useEffect(()=>{if(n){let p=n.allPoints;d.maxLatency&&(p=p.filter(f=>f.latency<=d.maxLatency)),d.maxMemory&&(p=p.filter(f=>f.memory<=d.maxMemory)),d.maxMAE&&(p=p.filter(f=>f.mae<=d.maxMAE)),d.minFPS&&(p=p.filter(f=>f.fps>=d.minFPS)),u(p)}},[d,n]);const y=p=>{if(!n)return;const f=We(n.frontier,p);c(f),l(!1)};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"header",children:[e.jsx("h1",{children:"Pareto Frontier Explorer"}),e.jsx("p",{children:"Visualize the multi-objective optimization space in 3D"})]}),n?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"grid grid-2",style:{marginBottom:"20px"},children:[e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"Frontier Statistics"}),e.jsxs("div",{className:"grid grid-3",children:[e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Total Configs"}),e.jsx("div",{className:"metric-value",style:{fontSize:"32px"},children:n.stats.totalConfigs})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Pareto Points"}),e.jsx("div",{className:"metric-value",style:{fontSize:"32px",color:"#58a6ff"},children:n.stats.frontierSize})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Efficiency"}),e.jsxs("div",{className:"metric-value",style:{fontSize:"32px",color:"#3fb950"},children:[n.stats.paretoRatio.toFixed(1),e.jsx("span",{className:"metric-unit",children:"%"})]})]})]}),e.jsxs("div",{style:{marginTop:"20px"},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:"10px",marginBottom:"10px"},children:e.jsxs("label",{style:{fontSize:"14px",color:"#8b949e",display:"flex",alignItems:"center",gap:"8px",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:a,onChange:p=>l(p.target.checked),style:{width:"16px",height:"16px"}}),"Auto-rotate camera"]})}),e.jsx("div",{style:{fontSize:"13px",color:"#8b949e",marginBottom:"10px"},children:e.jsx("strong",{style:{color:"#e6edf3"},children:"Quick Find Optimal:"})}),e.jsxs("div",{className:"button-group",children:[e.jsxs("button",{className:"button button-secondary",onClick:()=>y("latency"),style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(P,{size:16})," Fastest"]}),e.jsxs("button",{className:"button button-secondary",onClick:()=>y("memory"),style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(oe,{size:16})," Smallest"]}),e.jsxs("button",{className:"button button-secondary",onClick:()=>y("accuracy"),style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(ye,{size:16})," Most Accurate"]}),e.jsxs("button",{className:"button button-secondary",onClick:()=>y("balanced"),style:{display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(ue,{size:16})," Balanced"]})]})]})]}),e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"Apply Constraints"}),e.jsxs("div",{style:{display:"grid",gap:"15px"},children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"between",marginBottom:"5px",fontSize:"13px"},children:[e.jsx("span",{style:{color:"#8b949e"},children:"Max Latency"}),e.jsxs("span",{style:{color:"#58a6ff"},children:[d.maxLatency||"None"," ms"]})]}),e.jsx("input",{type:"range",min:"5",max:"200",value:d.maxLatency||200,onChange:p=>m({...d,maxLatency:parseFloat(p.target.value)})}),e.jsx("button",{className:"button button-secondary",style:{marginTop:"5px",fontSize:"11px",padding:"4px 10px"},onClick:()=>m({...d,maxLatency:null}),children:"Clear"})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"5px",fontSize:"13px"},children:[e.jsx("span",{style:{color:"#8b949e"},children:"Max Memory"}),e.jsxs("span",{style:{color:"#3fb950"},children:[d.maxMemory||"None"," MB"]})]}),e.jsx("input",{type:"range",min:"100",max:"4000",value:d.maxMemory||4e3,onChange:p=>m({...d,maxMemory:parseFloat(p.target.value)})}),e.jsx("button",{className:"button button-secondary",style:{marginTop:"5px",fontSize:"11px",padding:"4px 10px"},onClick:()=>m({...d,maxMemory:null}),children:"Clear"})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"5px",fontSize:"13px"},children:[e.jsx("span",{style:{color:"#8b949e"},children:"Max MAE"}),e.jsx("span",{style:{color:"#d29922"},children:d.maxMAE||"None"})]}),e.jsx("input",{type:"range",min:"0.025",max:"0.10",step:"0.001",value:d.maxMAE||.1,onChange:p=>m({...d,maxMAE:parseFloat(p.target.value)})}),e.jsx("button",{className:"button button-secondary",style:{marginTop:"5px",fontSize:"11px",padding:"4px 10px"},onClick:()=>m({...d,maxMAE:null}),children:"Clear"})]})]}),e.jsxs("div",{style:{marginTop:"15px",padding:"12px",background:"#161b22",borderRadius:"6px",fontSize:"12px",color:"#8b949e"},children:["Showing ",g.length," / ",n.stats.totalConfigs," configurations"]})]})]}),e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"3D Pareto Frontier Visualization"}),e.jsxs("div",{style:{fontSize:"12px",color:"#8b949e",marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#58a6ff"},children:"Blue points"})," are Pareto-optimal (non-dominated) •"," ",e.jsx("strong",{style:{color:"#6e7681"},children:"Gray points"})," are dominated configurations •"," ","Click any point to see details"]}),e.jsx("div",{className:"canvas-container",children:e.jsx(Ce,{points:g,frontierPoints:n.frontier,selectedPoint:o,onSelectPoint:c,autoRotate:a})})]}),o&&e.jsxs("div",{className:"card",style:{background:"linear-gradient(135deg, #1c2128 0%, #161b22 100%)"},children:[e.jsx("h3",{className:"card-title",children:"Selected Configuration"}),e.jsxs("div",{className:"grid grid-2",children:[e.jsx("div",{children:e.jsx("div",{style:{fontSize:"13px",color:"#8b949e",lineHeight:"1.8"},children:e.jsxs("div",{style:{marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#e6edf3",fontSize:"15px"},children:"Configuration"}),e.jsxs("div",{style:{marginTop:"8px",display:"grid",gap:"5px"},children:[e.jsxs("div",{children:[e.jsx("strong",{children:"Model:"})," ",o.config.modelName]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Precision:"})," ",o.config.precision]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Resolution:"})," ",o.config.resolution.width,"×",o.config.resolution.height]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Batch Size:"})," ",o.config.batchSize]})]})]})})}),e.jsx("div",{children:e.jsxs("div",{className:"grid grid-3",children:[e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Latency"}),e.jsxs("div",{className:"metric-value",style:{fontSize:"24px"},children:[o.latency.toFixed(1),e.jsx("span",{className:"metric-unit",children:"ms"})]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Memory"}),e.jsxs("div",{className:"metric-value",style:{fontSize:"24px"},children:[o.memory.toFixed(0),e.jsx("span",{className:"metric-unit",children:"MB"})]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"MAE"}),e.jsx("div",{className:"metric-value",style:{fontSize:"24px"},children:o.mae.toFixed(4)})]})]})})]})]})]}):e.jsxs("div",{className:"card",style:{textAlign:"center",padding:"60px 20px"},children:[e.jsx("div",{style:{marginBottom:"20px",display:"flex",justifyContent:"center"},children:e.jsx(I,{size:64,strokeWidth:1.5,color:"#58a6ff"})}),e.jsx("h2",{style:{fontSize:"24px",fontWeight:"600",marginBottom:"15px",color:"#e6edf3"},children:"Compute Pareto Frontier"}),e.jsx("p",{style:{color:"#8b949e",marginBottom:"25px",maxWidth:"600px",margin:"0 auto 25px"},children:"Generate and visualize the complete configuration space for Depth-Anything-V2 models. This will evaluate hundreds of configurations across model sizes, precisions, resolutions, and batch sizes."}),e.jsx("button",{className:"button button-primary",onClick:h,disabled:i,style:{padding:"15px 30px",fontSize:"16px",fontWeight:"600",display:"flex",alignItems:"center",gap:"10px"},children:i?e.jsxs(e.Fragment,{children:[e.jsx(P,{size:20,style:{animation:"pulse 2s infinite"}}),"Computing... This may take a moment"]}):e.jsxs(e.Fragment,{children:[e.jsx(I,{size:20}),"Compute Pareto Frontier"]})})]})]})}function qe(t,n){const{modelName:s,precision:i,resolution:r,batchSize:o,useDLA:c}=t;return`#!/bin/bash
# TensorRT Engine Build Script
# Generated by Delby DepthJetson-Foundry
# Configuration: ${s} | ${i} | ${r.width}x${r.height} | Batch ${o}

set -e

MODEL_NAME="${s}"
PRECISION="${i}"
WIDTH=${r.width}
HEIGHT=${r.height}
BATCH_SIZE=${o}
USE_DLA=${c?"true":"false"}

echo "Building TensorRT engine for Depth-Anything-V2..."
echo "Model: $MODEL_NAME"
echo "Precision: $PRECISION"
echo "Resolution: ${WIDTH}x${HEIGHT}"
echo "Batch Size: $BATCH_SIZE"
echo "DLA Offload: $USE_DLA"

# Convert ONNX to TensorRT engine
trtexec \\
  --onnx=depth_anything_v2_\${MODEL_NAME}.onnx \\
  --saveEngine=depth_anything_v2_\${MODEL_NAME}_\${PRECISION}_\${WIDTH}x\${HEIGHT}_b\${BATCH_SIZE}.engine \\
  --explicitBatch \\
  --minShapes=input:1x3x\${HEIGHT}x\${WIDTH} \\
  --optShapes=input:\${BATCH_SIZE}x3x\${HEIGHT}x\${WIDTH} \\
  --maxShapes=input:\${BATCH_SIZE}x3x\${HEIGHT}x\${WIDTH} \\${i==="FP16"?`
  --fp16 \\`:""}${i==="INT8"?`
  --int8 \\
  --calib=calibration_cache.bin \\`:""}${c?`
  --useDLACore=0 \\
  --allowGPUFallback \\`:""}
  --workspace=4096 \\
  --verbose

echo "Engine built successfully!"
echo "Expected Performance:"
echo "  - Latency: ${n.performance.latency.perImage.toFixed(2)}ms per image"
echo "  - Throughput: ${n.performance.fps.toFixed(1)} FPS"
echo "  - Memory: ${n.performance.memory.total.toFixed(0)}MB"
echo "  - Depth MAE: ${n.accuracy.mae.toFixed(4)}"
`}function Ve(t){const{resolution:n}=t;return`#!/usr/bin/env python3
"""
INT8 Calibration Script for Depth-Anything-V2
Generated by Delby DepthJetson-Foundry
"""

import tensorrt as trt
import pycuda.driver as cuda
import pycuda.autoinit
import numpy as np
from PIL import Image
import os
import glob

class DepthCalibrator(trt.IInt8EntropyCalibrator2):
    def __init__(self, calibration_images, batch_size=1, cache_file='calibration_cache.bin'):
        trt.IInt8EntropyCalibrator2.__init__(self)

        self.cache_file = cache_file
        self.batch_size = batch_size
        self.current_index = 0

        # Load calibration images
        self.images = self._load_images(calibration_images)
        self.batch_allocation = cuda.mem_alloc(self.images[0].nbytes * batch_size)

    def _load_images(self, image_paths):
        """Load and preprocess calibration images"""
        images = []
        for path in image_paths[:512]:  # Use 512 images for calibration
            img = Image.open(path).convert('RGB')
            img = img.resize((${n.width}, ${n.height}))

            # Normalize to [0, 1]
            img_array = np.array(img).astype(np.float32) / 255.0

            # ImageNet normalization
            mean = np.array([0.485, 0.456, 0.406]).reshape(1, 1, 3)
            std = np.array([0.229, 0.224, 0.225]).reshape(1, 1, 3)
            img_array = (img_array - mean) / std

            # CHW format
            img_array = img_array.transpose(2, 0, 1)
            images.append(np.ascontiguousarray(img_array))

        return images

    def get_batch_size(self):
        return self.batch_size

    def get_batch(self, names):
        if self.current_index + self.batch_size > len(self.images):
            return None

        batch = self.images[self.current_index:self.current_index + self.batch_size]
        batch = np.concatenate(batch)

        cuda.memcpy_htod(self.batch_allocation, batch)
        self.current_index += self.batch_size

        return [int(self.batch_allocation)]

    def read_calibration_cache(self):
        if os.path.exists(self.cache_file):
            with open(self.cache_file, 'rb') as f:
                return f.read()
        return None

    def write_calibration_cache(self, cache):
        with open(self.cache_file, 'wb') as f:
            f.write(cache)

# Usage
if __name__ == '__main__':
    calibration_images = glob.glob('calibration_dataset/**/*.jpg', recursive=True)
    print(f"Found {len(calibration_images)} calibration images")

    calibrator = DepthCalibrator(calibration_images, batch_size=${t.batchSize})
    print("Calibration setup complete!")
    print("Run TensorRT engine build with --int8 and this calibrator")
`}function Ge(t,n){return`#!/usr/bin/env python3
"""
TensorRT Inference Script for Depth-Anything-V2
Generated by Delby DepthJetson-Foundry
"""

import tensorrt as trt
import pycuda.driver as cuda
import pycuda.autoinit
import numpy as np
from PIL import Image
import cv2
import time

class DepthEstimator:
    def __init__(self, engine_path):
        self.logger = trt.Logger(trt.Logger.WARNING)
        self.runtime = trt.Runtime(self.logger)

        # Load engine
        with open(engine_path, 'rb') as f:
            self.engine = self.runtime.deserialize_cuda_engine(f.read())

        self.context = self.engine.create_execution_context()

        # Allocate buffers
        self.inputs, self.outputs, self.bindings, self.stream = self._allocate_buffers()

    def _allocate_buffers(self):
        inputs = []
        outputs = []
        bindings = []
        stream = cuda.Stream()

        for binding in self.engine:
            size = trt.volume(self.engine.get_binding_shape(binding))
            dtype = trt.nptype(self.engine.get_binding_dtype(binding))

            host_mem = cuda.pagelocked_empty(size, dtype)
            device_mem = cuda.mem_alloc(host_mem.nbytes)
            bindings.append(int(device_mem))

            if self.engine.binding_is_input(binding):
                inputs.append({'host': host_mem, 'device': device_mem})
            else:
                outputs.append({'host': host_mem, 'device': device_mem})

        return inputs, outputs, bindings, stream

    def preprocess(self, image_path):
        """Preprocess input image"""
        img = Image.open(image_path).convert('RGB')
        img = img.resize((${t.resolution.width}, ${t.resolution.height}))

        # Normalize
        img_array = np.array(img).astype(np.float32) / 255.0
        mean = np.array([0.485, 0.456, 0.406]).reshape(1, 1, 3)
        std = np.array([0.229, 0.224, 0.225]).reshape(1, 1, 3)
        img_array = (img_array - mean) / std

        # CHW format
        img_array = img_array.transpose(2, 0, 1)
        return np.ascontiguousarray(img_array)

    def infer(self, image_array):
        """Run inference"""
        # Copy input to device
        np.copyto(self.inputs[0]['host'], image_array.ravel())
        cuda.memcpy_htod_async(self.inputs[0]['device'], self.inputs[0]['host'], self.stream)

        # Run inference
        self.context.execute_async_v2(bindings=self.bindings, stream_handle=self.stream.handle)

        # Copy output to host
        cuda.memcpy_dtoh_async(self.outputs[0]['host'], self.outputs[0]['device'], self.stream)
        self.stream.synchronize()

        # Reshape output
        depth_map = self.outputs[0]['host'].reshape(${t.resolution.height}, ${t.resolution.width})
        return depth_map

    def visualize_depth(self, depth_map, output_path):
        """Visualize depth map"""
        depth_normalized = ((depth_map - depth_map.min()) / (depth_map.max() - depth_map.min()) * 255).astype(np.uint8)
        depth_colored = cv2.applyColorMap(depth_normalized, cv2.COLORMAP_INFERNO)
        cv2.imwrite(output_path, depth_colored)

# Usage
if __name__ == '__main__':
    engine_path = 'depth_anything_v2_${t.modelName}_${t.precision}_${t.resolution.width}x${t.resolution.height}_b${t.batchSize}.engine'

    estimator = DepthEstimator(engine_path)
    print("Model loaded successfully!")
    print("Expected performance: ${n.fps.toFixed(1)} FPS")

    # Run inference on test image
    start = time.time()
    image = estimator.preprocess('test_image.jpg')
    depth = estimator.infer(image)
    end = time.time()

    print(f"Inference time: {(end - start) * 1000:.2f}ms")

    estimator.visualize_depth(depth, 'depth_output.jpg')
    print("Depth map saved to depth_output.jpg")
`}function Ue(t,n,s){var r;return`# Depth-Anything-V2 TensorRT Deployment

## Configuration

- **Model**: ${t.modelName}
- **Precision**: ${t.precision}
- **Input Resolution**: ${t.resolution.width}×${t.resolution.height}
- **Batch Size**: ${t.batchSize}
- **Hardware**: Jetson Orin Nano
- **DLA Offload**: ${t.useDLA?"Enabled":"Disabled"}

## Performance Metrics

- **Latency**: ${n.latency.perImage.toFixed(2)}ms per image
- **Throughput**: ${n.fps.toFixed(1)} FPS
- **Memory**: ${n.memory.total.toFixed(0)}MB
- **Power**: ${n.power.toFixed(1)}W

## Accuracy Metrics

- **Depth MAE**: ${s.mae.toFixed(4)}
- **RMSE**: ${s.rmse.toFixed(4)}
- **δ < 1.25**: ${(s.delta1*100).toFixed(2)}%
- **Accuracy Degradation**: ${s.degradation.toFixed(2)}% from FP32 baseline

## Files Generated

1. \`build_engine.sh\` - TensorRT engine build script
2. \`calibrate_int8.py\` - INT8 calibration script (if applicable)
3. \`inference.py\` - Inference script with pre/post-processing
4. \`deployment_config.json\` - Full configuration details

## Quick Start

### 1. Build TensorRT Engine

\`\`\`bash
chmod +x build_engine.sh
./build_engine.sh
\`\`\`

${t.precision==="INT8"?`### 2. Calibrate INT8 (if not already done)

\`\`\`bash
# Download ImageNet subset for calibration
python download_calibration_data.py

# Run calibration
python calibrate_int8.py
\`\`\`

`:""}### ${t.precision==="INT8"?"3":"2"}. Run Inference

\`\`\`bash
python inference.py --image test_image.jpg --output depth_output.jpg
\`\`\`

## Production Deployment

For production deployment on Jetson Orin:

1. Set power mode for optimal performance:
   \`\`\`bash
   sudo nvpmodel -m 0  # MAXN mode
   sudo jetson_clocks
   \`\`\`

2. Monitor performance:
   \`\`\`bash
   tegrastats
   \`\`\`

3. Integrate with your perception pipeline:
   - Use the \`DepthEstimator\` class from \`inference.py\`
   - Implement frame queueing for continuous inference
   - Monitor temperature and throttling

## Optimization Notes

- This configuration was optimized using Delby DepthJetson-Foundry
- Selected from ${((r=n.paretoStats)==null?void 0:r.totalConfigs)||"multiple"} evaluated configurations
- Pareto-optimal for latency, memory, and accuracy tradeoffs

## Support

Generated by **Delby AI** - Sensor Data Platform for Autonomous Vehicles
Visit: https://delby.ai
`}function Je(t,n,s){return{"build_engine.sh":qe(t,{performance:n,accuracy:s}),"calibrate_int8.py":t.precision==="INT8"?Ve(t):null,"inference.py":Ge(t,n),"README.md":Ue(t,n,s),"deployment_config.json":JSON.stringify({config:t,performance:{latency:n.latency,fps:n.fps,memory:n.memory,power:n.power},accuracy:s},null,2)}}function Ze({config:t,performance:n,accuracy:s}){const[i,r]=x.useState(null),[o,c]=x.useState(null),a=()=>{if(!n||!s){alert("Please optimize a configuration first before exporting");return}const m=Je(t,n,s);r(m),c("README.md")},l=(m,g)=>{const u=new Blob([g],{type:"text/plain"}),h=URL.createObjectURL(u),y=document.createElement("a");y.href=h,y.download=m,document.body.appendChild(y),y.click(),document.body.removeChild(y),URL.revokeObjectURL(h)},d=()=>{i&&Object.entries(i).forEach(([m,g])=>{g&&setTimeout(()=>l(m,g),100)})};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"header",children:[e.jsx("h1",{children:"Export & Deploy"}),e.jsx("p",{children:"Generate production-ready TensorRT deployment code"})]}),!n||!s?e.jsxs("div",{className:"card",style:{textAlign:"center",padding:"60px 20px"},children:[e.jsx("div",{style:{fontSize:"64px",marginBottom:"20px"},children:"🚀"}),e.jsx("h2",{style:{fontSize:"24px",fontWeight:"600",marginBottom:"15px",color:"#e6edf3"},children:"No Configuration to Export"}),e.jsx("p",{style:{color:"#8b949e",marginBottom:"25px"},children:"Please optimize a configuration on the Dashboard first, then return here to export deployment artifacts."})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"card",style:{background:"linear-gradient(135deg, #1c2128 0%, #161b22 100%)"},children:[e.jsx("h3",{className:"card-title",children:"Current Configuration"}),e.jsxs("div",{className:"grid grid-2",children:[e.jsx("div",{children:e.jsxs("div",{style:{fontSize:"13px",color:"#8b949e",lineHeight:"2"},children:[e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Model:"})," ",t.modelName]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Precision:"})," ",t.precision]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Resolution:"})," ",t.resolution.width,"×",t.resolution.height]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Batch Size:"})," ",t.batchSize]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Power Mode:"})," ",t.powerMode]}),e.jsxs("div",{children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"DLA:"})," ",t.useDLA?"Enabled":"Disabled"]})]})}),e.jsx("div",{children:e.jsxs("div",{className:"grid grid-3",children:[e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"Latency"}),e.jsxs("div",{className:"metric-value",style:{fontSize:"20px"},children:[n.latency.perImage.toFixed(1),e.jsx("span",{className:"metric-unit",children:"ms"})]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"FPS"}),e.jsx("div",{className:"metric-value",style:{fontSize:"20px"},children:n.fps.toFixed(1)})]}),e.jsxs("div",{className:"metric",children:[e.jsx("div",{className:"metric-label",children:"MAE"}),e.jsx("div",{className:"metric-value",style:{fontSize:"20px"},children:s.mae.toFixed(4)})]})]})})]})]}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"},children:[e.jsx("h3",{className:"card-title",style:{marginBottom:0},children:"Export Deployment Artifacts"}),e.jsxs("div",{className:"button-group",children:[e.jsx("button",{className:"button button-primary",onClick:a,children:"📦 Generate Files"}),i&&e.jsx("button",{className:"button button-secondary",onClick:d,children:"⬇️ Download All"})]})]}),i?e.jsxs("div",{className:"grid grid-2",children:[e.jsxs("div",{children:[e.jsx("div",{style:{marginBottom:"15px"},children:e.jsx("strong",{style:{fontSize:"14px",color:"#e6edf3"},children:"Generated Files"})}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:Object.entries(i).map(([m,g])=>g?e.jsxs("div",{onClick:()=>c(m),style:{padding:"12px",background:o===m?"#1c2128":"#161b22",border:`1px solid ${o===m?"#58a6ff":"#30363d"}`,borderRadius:"6px",cursor:"pointer",transition:"all 0.2s",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:"13px",color:"#e6edf3",fontWeight:"500"},children:m}),e.jsx("button",{className:"button button-secondary",onClick:u=>{u.stopPropagation(),l(m,g)},style:{fontSize:"11px",padding:"4px 10px"},children:"⬇️"})]},m):null)})]}),e.jsx("div",{children:o&&i[o]&&e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"},children:[e.jsx("strong",{style:{fontSize:"14px",color:"#e6edf3"},children:o}),e.jsx("button",{className:"button button-secondary",onClick:()=>{navigator.clipboard.writeText(i[o]),alert("Copied to clipboard!")},style:{fontSize:"11px",padding:"4px 10px"},children:"📋 Copy"})]}),e.jsx("div",{className:"code-block",style:{maxHeight:"500px",overflow:"auto"},children:i[o]})]})})]}):e.jsx("div",{style:{textAlign:"center",padding:"40px 20px",color:"#8b949e"},children:e.jsx("p",{children:'Click "Generate Files" to create deployment artifacts for this configuration'})})]}),e.jsxs("div",{className:"card",children:[e.jsx("h3",{className:"card-title",children:"Deployment Instructions"}),e.jsxs("div",{style:{fontSize:"14px",color:"#8b949e",lineHeight:"1.8"},children:[e.jsxs("ol",{style:{paddingLeft:"20px"},children:[e.jsxs("li",{style:{marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Transfer files to Jetson Orin"}),e.jsx("div",{className:"code-block",style:{marginTop:"8px",fontSize:"12px"},children:"scp *.sh *.py jetson@192.168.1.100:~/depth-deployment/"})]}),e.jsxs("li",{style:{marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Download ONNX model"}),e.jsx("div",{className:"code-block",style:{marginTop:"8px",fontSize:"12px"},children:`# On Jetson:
wget https://huggingface.co/depth-anything/Depth-Anything-V2/resolve/main/depth_anything_v2_${t.modelName}.onnx`})]}),t.precision==="INT8"&&e.jsxs("li",{style:{marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Prepare calibration dataset"}),e.jsx("div",{className:"code-block",style:{marginTop:"8px",fontSize:"12px"},children:`# Download ImageNet subset for calibration
python download_calibration_data.py
python calibrate_int8.py`})]}),e.jsxs("li",{style:{marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Build TensorRT engine"}),e.jsx("div",{className:"code-block",style:{marginTop:"8px",fontSize:"12px"},children:`chmod +x build_engine.sh
./build_engine.sh`})]}),e.jsxs("li",{style:{marginBottom:"15px"},children:[e.jsx("strong",{style:{color:"#e6edf3"},children:"Run inference"}),e.jsx("div",{className:"code-block",style:{marginTop:"8px",fontSize:"12px"},children:"python inference.py --image test_image.jpg --output depth_output.jpg"})]})]}),e.jsxs("div",{style:{marginTop:"20px",padding:"15px",background:"#161b22",borderRadius:"6px",border:"1px solid #30363d"},children:[e.jsx("strong",{style:{color:"#58a6ff"},children:"💡 Tip:"})," For optimal performance, set power mode before inference:",e.jsx("div",{className:"code-block",style:{marginTop:"8px",fontSize:"12px"},children:`sudo nvpmodel -m 0  # MAXN mode
sudo jetson_clocks`})]})]})]})]})]})}class Xe{constructor(n){this.baseConfig=n,this.history=[],this.maxHistoryLength=100,this.timestamp=0}addNoise(n,s=2){const i=(Math.random()-.5)*2*(s/100)*n;return n+i}simulateGPUUtilization(n,s){if(!s)return this.addNoise(5,50);const i=this.addNoise(n,5);return Math.min(100,Math.max(0,i))}simulateMemoryUsage(n,s){const r=500+this.addNoise(n,3);return{used:Math.min(s,r),total:s,percent:r/s*100}}simulatePower(n,s){let i=this.addNoise(n,4);if(s>85){const r=(s-85)/10*.2;i*=1-Math.min(.3,r)}return Math.max(0,i)}simulateTemperature(n,s,i=1){const o=(n-s)/30*i,c=s+o+this.addNoise(0,.5);return Math.max(25,Math.min(97,c))}simulateFrequencies(n,s){const i=s?.85:1;return{gpu:Math.round(this.addNoise(n.gpu*i,2)),cpu:Math.round(this.addNoise(n.cpu*i,2)),emc:Math.round(this.addNoise(n.emc,1))}}generateSnapshot(n,s=!0){var l;const i=this.history.length>0?this.history[this.history.length-1].temperature:45,r=25+n.power*2.5,o=this.simulateTemperature(r,i,.5),c=o>87,a={timestamp:this.timestamp++,time:Date.now(),gpu:{utilization:this.simulateGPUUtilization(n.utilization,s),frequency:this.simulateFrequencies({gpu:((l=n.performance.hw)==null?void 0:l.gpu.maxFreq)||625,cpu:1500,emc:3200},c)},memory:this.simulateMemoryUsage(n.memory.total,8192),power:this.simulatePower(n.power,o),temperature:o,throttling:c,inference:{active:s,fps:s?this.addNoise(n.fps,3):0,latency:s?this.addNoise(n.latency.total,3):0,batchSize:n.batchSize}};return this.history.push(a),this.history.length>this.maxHistoryLength&&this.history.shift(),a}getHistory(n=50){return this.history.slice(-n)}reset(){this.history=[],this.timestamp=0}}function Qe(){const[t,n]=x.useState("dashboard"),[s,i]=x.useState({modelName:"small",precision:"FP16",resolution:{width:640,height:480,label:"640×480 (VGA)"},batchSize:1,hardware:"nano",powerMode:"15W",useDLA:!0}),[r,o]=x.useState(null),[c,a]=x.useState(null),[l,d]=x.useState(!1),[m,g]=x.useState([]),[u,h]=x.useState(!1),y=x.useRef(null),p=x.useRef(null);x.useEffect(()=>{y.current=new Xe(s)},[]),x.useEffect(()=>{if(r&&u){p.current&&clearInterval(p.current);const _=y.current.generateSnapshot(r,!0);g(j=>[...j.slice(-49),_]),p.current=setInterval(()=>{const j=y.current.generateSnapshot(r,!0);g(z=>[...z.slice(-49),j])},500),setTimeout(()=>{h(!1),p.current&&clearInterval(p.current)},1e4)}return()=>{p.current&&clearInterval(p.current)}},[r,u]);const f=()=>{d(!0),h(!1),setTimeout(()=>{const _=S[s.modelName],j=q(s),z=V(_,s.precision,s.resolution,.95);o(j),a(z),d(!1),setTimeout(()=>{h(!0)},500)},1500)},b=()=>{switch(t){case"dashboard":return e.jsx(L,{config:s,onConfigChange:i,onOptimize:f,isOptimizing:l,performance:r,accuracy:c,telemetryHistory:m,isInferenceRunning:u});case"pareto":return e.jsx(He,{config:s});case"export":return e.jsx(Ze,{config:s,performance:r,accuracy:c});default:return e.jsx(L,{config:s,onConfigChange:i,onOptimize:f,isOptimizing:l,performance:r,accuracy:c,telemetryHistory:m,isInferenceRunning:u})}};return e.jsxs("div",{className:"app",children:[e.jsx(je,{currentPage:t,onNavigate:n}),e.jsxs("main",{className:"main-content",children:[b(),e.jsxs("footer",{style:{marginTop:"50px",paddingTop:"30px",borderTop:"1px solid #30363d",textAlign:"center",color:"#6e7681",fontSize:"13px"},children:[e.jsx("div",{style:{marginBottom:"15px"},children:e.jsx("strong",{style:{fontSize:"18px",fontWeight:"700",background:"linear-gradient(135deg, #0066ff, #00d4ff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:"DELBY AI"})}),e.jsx("div",{style:{marginBottom:"8px"},children:"Sensor Data Platform for Autonomous Vehicles"}),e.jsx("div",{style:{fontSize:"11px"},children:"Interactive TensorRT Optimization Workbench for Jetson Orin • Depth-Anything-V2"}),e.jsx("div",{style:{marginTop:"15px",fontSize:"11px"},children:"Built with React, Three.js, and real TensorRT performance models"})]})]})]})}K.createRoot(document.getElementById("root")).render(e.jsx(B.StrictMode,{children:e.jsx(Qe,{})}));
//# sourceMappingURL=index-D9Kw2eDf.js.map

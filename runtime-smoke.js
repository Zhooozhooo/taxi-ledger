const fs=require('fs'),vm=require('vm');
class NodeStub{constructor(){this.innerHTML='';this.textContent='';this.value='';this.files=[];this.dataset={};this.className='';}addEventListener(){}append(){}remove(){}insertAdjacentHTML(){}click(){}closest(){return null}querySelector(){return new NodeStub()}reportValidity(){return true}}
const nodes=new Map();
const document={querySelector:s=>{if(!nodes.has(s))nodes.set(s,new NodeStub());return nodes.get(s)},addEventListener(){},createElement(){return new NodeStub()},body:new NodeStub()};
const mem=new Map();const localStorage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
const context={console,document,localStorage,navigator:{},location:{protocol:'file:'},window:{},Intl,Date,Math,JSON,Number,String,Array,Object,Set,Map,RegExp,URL:{createObjectURL:()=>'',revokeObjectURL(){}},Blob,TextEncoder,crypto:globalThis.crypto,setTimeout:fn=>0,clearTimeout(){},confirm:()=>true,prompt:()=>'',alert(){},FormData:class{},FileReader:class{}};
context.window=context;vm.createContext(context);
vm.runInContext(fs.readFileSync('app.js','utf8'),context,{filename:'app.js'});
const views=['home','calendar','shifts','movements','reconcile','vehicle','driver','tax','accountant','settings','diagnostics','labs'];
for(const v of views){context.setView(v);const html=nodes.get('#view').innerHTML;if(!html||html.length<100)throw new Error(`Empty view: ${v}`);console.log(v,html.length)}
const checks=context.diagnostics();
if(checks.some(x=>!x.ok))throw new Error('Diagnostics failed: '+checks.filter(x=>!x.ok).map(x=>x.name).join(', '));
console.log(`diagnostics ${checks.length}/${checks.length}`);
console.log('runtime smoke OK');

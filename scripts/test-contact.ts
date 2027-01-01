import {onRequestPost} from '../functions/api/contact'
let sent=0;globalThis.fetch=async()=>{sent++;return new Response('{}')}
const env={RESEND_API_KEY:'test',CONTACT_TO:'a@example.com'}
const good={name:'A',email:'b@example.com',subject:'Hi',message:'Hello'}
async function run(label:string,data:Record<string,string>,want:number,e:object=env,origin='https://x.test'){
 const body=new FormData();for(const k in data)body.set(k,data[k])
 const r=await onRequestPost({request:new Request('https://x.test/api/contact',{method:'POST',body,headers:{Origin:origin}}),env:e})
 if(r.status!==want)throw new Error(`FAIL ${label} ${r.status}`);console.log('ok',label)}
async function main(){await run('valid',good,200);await run('bad email',{...good,email:'x'},400);await run('not configured',good,503,{});await run('other origin',good,403,env,'https://evil.test');await run('honeypot',{...good,website:'x'},200);if(sent!==1)throw new Error('FAIL send count')}
main()

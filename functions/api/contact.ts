type Env={RESEND_API_KEY?:string,CONTACT_TO?:string,CONTACT_FROM?:string}
const reply=(status:number,ok:boolean)=>Response.json({ok},{status,headers:{'Cache-Control':'no-store'}})
export async function onRequestPost({request,env}:{request:Request,env:Env}){
 if(request.headers.get('Origin')!==new URL(request.url).origin)return reply(403,false)
 if(Number(request.headers.get('Content-Length')||0)>20000)return reply(413,false)
 let f:FormData;try{
  const raw=await request.arrayBuffer();if(raw.byteLength>20000)return reply(413,false) // measured, not trusted from the header
  f=await new Response(raw,{headers:{'Content-Type':request.headers.get('Content-Type')||''}}).formData()}catch{return reply(400,false)}
 const get=(k:string)=>String(f.get(k)??'').trim()
 if(get('website'))return reply(200,true) // honeypot: bots fill this hidden field
 const [name,email,type,subject,message]=['name','email','type','subject','message'].map(get)
 if(!name||!subject||!message||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||name.length>100||email.length>200||subject.length>150||message.length>5000)return reply(400,false)
 if(!env.RESEND_API_KEY||!env.CONTACT_TO)return reply(503,false)
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},
  body:JSON.stringify({from:env.CONTACT_FROM||'nexvion.labs <onboarding@resend.dev>',to:[env.CONTACT_TO],reply_to:email,subject:`[${type==='Collaboration'?'Collaboration':'Business'}] ${subject.replace(/[\r\n]+/g,' ')}`,text:`From: ${name} <${email}>\n\n${message}`})})
 return r.ok?reply(200,true):reply(502,false)}

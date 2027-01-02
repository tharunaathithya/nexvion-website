import {onRequestPost} from '../functions/api/contact'
type Env={ASSETS:{fetch:(r:Request)=>Promise<Response>},RESEND_API_KEY?:string,CONTACT_TO?:string,CONTACT_FROM?:string,LIMITER:{limit:(o:{key:string})=>Promise<{success:boolean}>}}
export default{async fetch(request:Request,env:Env){
 if(new URL(request.url).pathname==='/api/contact'){
  if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}})
  const {success}=await env.LIMITER.limit({key:request.headers.get('CF-Connecting-IP')||'unknown'})
  return success?onRequestPost({request,env}):new Response(null,{status:429})
 }
 return env.ASSETS.fetch(request)}}

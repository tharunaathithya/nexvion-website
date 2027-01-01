import {onRequestPost} from '../functions/api/contact'
type Env={ASSETS:{fetch:(r:Request)=>Promise<Response>},RESEND_API_KEY?:string,CONTACT_TO?:string,CONTACT_FROM?:string}
export default{async fetch(request:Request,env:Env){
 if(new URL(request.url).pathname==='/api/contact')return request.method==='POST'?onRequestPost({request,env}):new Response(null,{status:405})
 return env.ASSETS.fetch(request)}}

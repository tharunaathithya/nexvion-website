import {renderToString} from 'react-dom/server'
import {StaticRouter} from 'react-router-dom'
import App from './App'
import {projects} from './data'
const routes=['/','/about','/projects','/research','/products','/contact',...projects.map(p=>'/projects/'+p.slug),'/missing']
for(const r of routes){const h=renderToString(<StaticRouter location={r}><App/></StaticRouter>);if(!h.includes('<h1')||(r!=='/missing'&&h.includes('Page not found')))throw new Error('FAIL '+r);console.log('ok',r)}

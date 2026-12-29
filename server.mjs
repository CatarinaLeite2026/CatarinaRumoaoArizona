import express from 'express'
import helmet from 'helmet'
import {rateLimit} from 'express-rate-limit'
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto'
import {db} from './db.mjs'
const app=express(), hour=3600000
const limit=n=>rateLimit({windowMs:600000,limit:n,message:{error:'Muitas tentativas. Aguarde dez minutos.'}})
if(process.env.TRUST_PROXY==='1')app.set('trust proxy',1)
app.use(helmet({contentSecurityPolicy:{directives:{upgradeInsecureRequests:null}},strictTransportSecurity:!!process.env.PUBLIC_URL}))
app.use(express.static('public'))
app.use('/api',(req,res,next)=>{
 res.set('Cache-Control','no-store')
 if(!process.env.PUBLIC_URL && !['localhost','127.0.0.1'].includes(req.hostname))return res.sendStatus(403)
 if(req.method==='POST'&&(!req.is('application/json')||req.get('origin')!==(process.env.PUBLIC_URL||'http://'+req.get('host'))))return res.sendStatus(403)
 const key=req.headers.cookie?.match(/(?:^|; *)admin=([a-f0-9]{64})(?:;|$)/)?.[1]||''
 req.key=key
 req.owner=!!db.prepare('SELECT 1 FROM sessions WHERE key=? AND expires>?').get(key,Date.now())
 next()
},express.json({limit:'8kb'}))
app.post('/api/login',limit(8),(req,res)=>{
 const user=db.prepare('SELECT * FROM owner').get()
 if(!user)return res.status(403).json({error:'Crie a senha pelo terminal com npm run admin.'})
 if(typeof req.body?.password!=='string'||!timingSafeEqual(user.hash,scryptSync(req.body.password,user.salt,64)))return res.status(401).json({error:'Senha inválida.'})
 const key=randomBytes(32).toString('hex')
 db.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now())
 db.prepare('INSERT INTO sessions VALUES(?,?)').run(key,Date.now()+4*hour)
 res.cookie('admin',key,{httpOnly:true,sameSite:'strict',secure:!!process.env.PUBLIC_URL,maxAge:4*hour}).json({})
})
app.post('/api/logout',(req,res)=>{
 db.prepare('DELETE FROM sessions WHERE key=?').run(req.key)
 res.clearCookie('admin').json({})
})
function records(){
 db.prepare("UPDATE gifts SET state='expired' WHERE state='pending' AND created<=?").run(Date.now()-24*hour)
 return db.prepare('SELECT * FROM gifts ORDER BY id DESC').all().map(g=>({...g,nums:JSON.parse(g.nums)}))
}
app.get('/api/data',(req,res)=>{
 const all=records(),paid=all.filter(g=>g.state==='paid')
 res.json({admin:req.owner?all:null,paid:paid.filter(g=>g.visible).map(({name,cents,nums})=>({name,cents,nums})),
 count:paid.length,freeCount:paid.filter(g=>!g.nums.length).length,total:paid.reduce((s,g)=>s+g.cents,0),
 sold:paid.flatMap(g=>g.nums),held:all.filter(g=>g.state==='pending').flatMap(g=>g.nums)})
})
app.post('/api/gifts',limit(20),(req,res)=>{
 const {name,visible,nums,cents,action,id}=req.body||{}
 if(action!=='reserve'&&!req.owner)return res.status(401).json({error:'Entre novamente no painel.'})
 db.exec('BEGIN IMMEDIATE')
 try{
 const all=records()
 const check=(ok,message)=>{if(!ok)throw new RangeError(message)}
 const available=list=>check(!all.some(g=>g.id!==idForUpdate&&['pending','paid'].includes(g.state)&&g.nums.some(n=>list.includes(n))),'Uma das cotas já foi ocupada. Atualize sua seleção.')
 const idForUpdate=action==='confirm'?id:null
 if(action==='remove'||action==='confirm'){
 const row=all.find(g=>g.id===id)
 check(row,'Registro não encontrado.')
 if(action==='remove')db.prepare('DELETE FROM gifts WHERE id=?').run(id)
 else{
 available(row.nums)
 db.prepare("UPDATE gifts SET state='paid' WHERE id=?").run(id)
 }
 }else{
 check(['reserve','manual'].includes(action)&&typeof name==='string'&&name.trim().length>0&&name.length<=70,'Informe o nome do colaborador.')
 check(Array.isArray(nums)&&nums.length<=(req.owner?500:30)&&new Set(nums).size===nums.length&&nums.every(n=>Number.isInteger(n)&&n>=1&&n<=500),'Confira os números das cotas. Máximo de 30 por reserva.')
 check(Number.isSafeInteger(cents)&&cents>0&&cents<=99999999&&(!nums.length||cents===nums.length*1000),'Confira o valor da contribuição.')
 available(nums)
 db.prepare('INSERT INTO gifts(name,visible,cents,nums,created,state) VALUES(?,?,?,?,?,?)').run(name.trim(),Number(visible===true),cents,JSON.stringify(nums),Date.now(),action==='manual'?'paid':'pending')
 }
 db.exec('COMMIT')
 res.json({})
 }catch(e){
 db.exec('ROLLBACK')
 if(e instanceof RangeError)return res.status(400).json({error:e.message})
 throw e
 }
})
app.use((err,req,res,next)=>res.status(400).json({error:'Não foi possível processar a solicitação.'}))
app.listen(process.env.PORT||3000,process.env.HOST||'127.0.0.1',()=>console.log('Campanha em http://127.0.0.1:'+(process.env.PORT||3000)))


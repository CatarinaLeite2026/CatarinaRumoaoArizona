import Historia,{Theme} from './Historia'
import React,{useState as state,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import Hero from './Hero'
const pix='cattarin4.15@gmail.com', pages={inicio:'Campanha',cotas:'Cotas solidárias',vaquinha:'Vaquinha online',colaboradores:'Transparência',admin:'Administração'}
const money=c=>(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const pad=n=>String(n).padStart(3,'0'), numbers=a=>a.map(pad).join(', ')
const centsOf=v=>/^\d+([.,]\d{1,2})?$/.test(v)?Math.round(Number(v.replace(',','.'))*100):0
async function api(path,body){
 const r=await fetch('/api/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 const data=await r.json()
 if(!r.ok)throw Error(data.error||'Tente novamente.')
 return data
}
function Share(){
 const [label,set]=state('Compartilhar campanha')
 return <button onClick={async()=>{
 const url=location.origin+location.pathname
 try{if(navigator.share)return await navigator.share({url,title:document.title})
 await navigator.clipboard.writeText(url);set('Link copiado!')}catch(e){if(e.name!=='AbortError')prompt('Copie o link',url)}
 }}>Compartilhar campanha{label==='Link copiado!'?' · Link copiado!':''}</button>
}
function Pix({amount}){
 const [copied,set]=state(false)
 return <div className="pix"><small>Chave Pix por e-mail</small><strong>{pix}</strong>
 <button className="btn" onClick={async()=>{try{await navigator.clipboard.writeText(pix);set(true)}catch{prompt('Copie a chave',pix)}}}>{copied?'Chave copiada!':'Copiar chave Pix'}</button>
 <p>Confira o destinatário no aplicativo do seu banco e envie {money(amount)}. Encaminhe o comprovante para <a href={'mailto:'+pix+'?subject=Comprovante%20da%20campanha'}>{pix}</a> para que eu possa confirmar seu apoio.</p></div>
}
function Summary({d,free=false}){
 const slots=d.sold.length*1000,percent=Math.round(d.total/5000)
 return <aside className="card summary"><div className="label">{free?'Transparência · Vaquinha':'Acompanhamento da campanha'}</div>
 <p>{free?'Doações livres confirmadas':'Total de contribuições confirmadas'}</p>
 <strong className="big">{money(free?d.total-slots:d.total)}</strong>
 <progress value={d.total} max="500000" aria-label="Progresso da campanha"/>
 <div className="line"><span>{percent}% da meta geral</span><span>Meta de R$ 5.000,00</span></div>
 <hr/><div className="line"><div><b>{free?d.freeCount:d.count}</b>{free?'doações livres':'contribuições'}</div><div><b>{money(free?d.total:Math.max(0,500000-d.total))}</b>{free?'total da campanha':'para atingir a meta'}</div></div>
 <p className="line">Cotas solidárias<strong>{money(slots)}</strong></p><p className="line">Vaquinha online<strong>{money(d.total-slots)}</strong></p>
 <p>{d.sold.length} de 500 cotas apoiadas. Confirmação manual após a conferência do Pix.</p>
 <a href="#colaboradores" className="outline">Ver colaboradores</a></aside>
}
function Home({d}){
 return <><Hero/><div className="wrap">
 <Historia/>
<section className="split support"><div><div className="label">Faça parte dessa história</div><h2>Como você pode ajudar</h2><p>Escolha uma ou mais cotas de R$ 10 ou doe o valor que quiser via Pix. As cotas são simbólicas, sem sorteio ou prêmio.</p>
 <div className="row"><a className="btn" href="#cotas">Ver cotas</a><a className="outline" href="#vaquinha">Doar livremente</a></div><br/><Share/></div><Summary d={d}/></section></div></>
}
function NameFields({manual}){
 return <><label>Nome do colaborador<input name="name" required maxLength="70" autoComplete="name"/></label>
 <label className="check"><input type="checkbox" name="visible"/>{manual?'Tenho autorização para divulgar nome, valor e cotas.':'Autorizo publicar meu nome, valor e números das cotas na transparência.'}</label></>
}
function Donation({d,slots,send}){
 const [chosen,select]=state([]),[query,search]=state(''),[filter,setFilter]=state('Todas'),[amount,setAmount]=state('10'),[custom,other]=state(false),[receipt,done]=state(null)
 const cost=slots?chosen.length*1000:centsOf(amount)
 if(receipt)return <section className="card receipt"><div className="label">Aguardando pagamento</div><h2>{slots?'Cotas reservadas':'Doação registrada'}</h2>
 {slots&&<p>Números {numbers(receipt.nums)} · Reserva válida por 24 horas.</p>}
 <strong className="big">{money(receipt.cents)}</strong><Pix amount={receipt.cents}/><a href="#colaboradores" className="outline">Ver transparência</a></section>
 return <div className={slots?'':'split'}><div>
 {slots?<><div className="label">500 gestos de carinho</div><h2>Cotas solidárias</h2>
 <p>Escolha até 30 números por reserva. Cada cota representa R$ 10 de apoio, sem sorteio ou prêmio.</p>
 <Metrics items={[[500,'Total de cotas'],[d.sold.length,'Apoiadas'],[d.held.length,'Reservadas'],[500-d.sold.length-d.held.length,'Disponíveis']]}/>
 <section className="card"><div className="line tools"><h3>Cartela de apoio</h3><div className="row"><input type="search" inputMode="numeric" placeholder="Buscar número" aria-label="Buscar número" value={query} onChange={e=>search(e.target.value)}/><select value={filter} aria-label="Filtrar cotas" onChange={e=>setFilter(e.target.value)}>{['Todas','Disponível','Apoiada','Reservada','Selecionada'].map(x=><option key={x}>{x}</option>)}</select></div></div>
 <div className="row legend">{['Disponível','Apoiada','Reservada','Selecionada'].map(x=><span key={x}><i className={x}/>{x}</span>)}</div>
 <div className="board">{Array.from({length:500},(_,i)=>{
 const n=i+1,s=d.sold.includes(n)?'Apoiada':d.held.includes(n)?'Reservada':chosen.includes(n)?'Selecionada':'Disponível'
 if(!pad(n).includes(query.trim())||filter!=='Todas'&&filter!==s)return null
 return <button key={n} type="button" className={s} title={s} aria-label={pad(n)+' '+s} aria-pressed={chosen.includes(n)} disabled={['Apoiada','Reservada'].includes(s)} onClick={()=>select(chosen.includes(n)?chosen.filter(x=>x!==n):[...chosen,n].sort((a,b)=>a-b))}>{pad(n)}</button>
 })}</div></section></>:null}
 <form className="card" onSubmit={async e=>{
 e.preventDefault()
 const f=new FormData(e.currentTarget),gift={action:'reserve',nums:chosen,cents:cost,name:f.get('name'),visible:f.has('visible')}
 if(await send('gifts',gift)) {done(gift);window.scrollTo(0,0)}
 }}>
 <div className="label">{slots?'Resumo do seu apoio':'Contribua com o que puder'}</div>
 {slots?<><h3>{chosen.length} cota(s) selecionada(s)</h3><p>{numbers(chosen)||'Selecione os números na cartela acima.'}</p>
 {chosen.length>0&&<button type="button" onClick={()=>select([])}>Limpar seleção</button>}</>:<>
 <h2>Escolha seu valor</h2><div className="options">{['10','25','50','100','200','Outro valor'].map(x=><button type="button" key={x} className={(custom?x==='Outro valor':x===amount)?'btn':''} onClick={()=>{other(x==='Outro valor');setAmount(x==='Outro valor'?'':x)}}>{x==='Outro valor'?x:'R$ '+x}</button>)}</div>
 {custom&&<label>Outro valor em reais<input inputMode="decimal" required value={amount} placeholder="Ex. 15,50" onChange={e=>setAmount(e.target.value)}/></label>}</>}
 <hr/><div className="line">Total via Pix<b>{money(cost)}</b></div>
 {(!slots||chosen.length>0)&&<><NameFields/><button disabled={!cost||chosen.length>30} className="btn">{slots?'Reservar e continuar para o Pix':'Continuar para o Pix'}</button>
 <p>{chosen.length>30?'Selecione até 30 números.':slots?'A reserva dura 24 horas. Envie o comprovante após pagar.':'A transferência é feita no seu banco. A doação entra no total após a confirmação.'}</p></>}
 </form></div>{!slots&&<div><Summary d={d} free/><Share/></div>}</div>
}
function Metrics({items}){return <div className="metrics">{items.map(([v,t])=><div className="card" key={t}>{t}<b>{v}</b></div>)}</div>}

function List({d,admin=false,send}){
 const [q,search]=state(''),[type,filter]=state('Todas')
 const rows=(admin?d.admin:d.paid).filter(g=>(type==='Todas'||(type==='Cotas solidárias')===!!g.nums.length)&&(g.name.toLowerCase().includes(q.toLowerCase())||numbers(g.nums).includes(q)))
 return <>
 {!admin&&<><div className="label">Transparência · Colaboradores</div><h2>Quem está tornando <em>essa viagem possível</em></h2>
 <Metrics items={[[money(d.sold.length*1000),d.sold.length+' cotas apoiadas'],[money(d.total-d.sold.length*1000),d.freeCount+' doações livres'],[money(d.total),'Arrecadação confirmada']]}/>
 <p>Divulgo apenas contribuições autorizadas. Os apoios privados também entram nos totais. Obrigada a cada pessoa que participou!</p></>}
 <div className="tools line"><div className="row">{['Todas','Cotas solidárias','Vaquinha'].map(x=><button key={x} className={type===x?'btn':''} onClick={()=>filter(x)}>{x}</button>)}</div><input type="search" aria-label="Buscar colaborador" placeholder="Buscar por nome ou número" value={q} onChange={e=>search(e.target.value)}/></div>
 <div className="card"><h3>{admin?'Registros da campanha':'Apoios divulgados'}</h3>
 {!rows.length&&<p>Nenhum registro para mostrar.</p>}
 {rows.map((g,i)=><article key={g.id||i}><div className="line"><strong>{g.name}</strong><strong>{money(g.cents)}</strong></div>
 <div>{g.nums.length?g.nums.length+' cota(s) · '+numbers(g.nums):'Doação livre'}</div>
 {admin&&<><p>{({pending:'Pendente',paid:'Confirmado',expired:'Prazo encerrado'})[g.state]} · {new Date(g.created).toLocaleString('pt-BR')} · {g.visible?'Divulgação autorizada':'Privado'}</p>
 <div className="row">{g.state!=='paid'&&<button className="btn" onClick={()=>confirm('Você conferiu este Pix no extrato?')&&send('gifts',{action:'confirm',id:g.id})}>Confirmar Pix</button>}
 <button onClick={()=>confirm('Excluir este registro e liberar suas cotas?')&&send('gifts',{action:'remove',id:g.id})}>Excluir registro</button></div></>}</article>)}</div></>
}
function Admin({d,send}){
 if(!d.admin)return <form className="card receipt" onSubmit={e=>{e.preventDefault();send('login',{password:e.target.password.value})}}>
 <div className="label">Acesso exclusivo</div><h2>Administração</h2><label>Senha<input name="password" type="password" autoComplete="current-password" required/></label><button className="btn">Entrar</button></form>
 return <><div className="line"><h2>Administração</h2><button onClick={()=>send('logout',{})}>Sair</button></div>
 <p>Confira cada Pix no extrato antes de confirmar. Reservas vencidas liberam os números automaticamente.</p>
 <details className="card"><summary>Registrar Pix já recebido</summary><form onSubmit={async e=>{
 e.preventDefault();const form=e.currentTarget,f=new FormData(form),nums=f.get('nums').trim()?f.get('nums').trim().split(/[,\s]+/).map(Number):[]
 if(nums.length&&f.get('amount'))return alert('Preencha somente as cotas ou o valor livre.')
 if(await send('gifts',{action:'manual',nums,name:f.get('name'),cents:nums.length?nums.length*1000:centsOf(f.get('amount')),visible:f.has('visible')})){form.reset();form.parentElement.open=false}
 }}><NameFields/><label>Números das cotas separados por vírgula<input name="nums" placeholder="001, 020, 300"/></label><label>Ou valor da doação livre em reais<input name="amount" inputMode="decimal"/></label><button className="btn">Salvar contribuição confirmada</button></form></details>
 <List d={d} admin send={send}/></>
}
function App(){
 const [page,go]=state(location.hash.slice(1)||'inicio'),[d,set]=state(null),[error,warn]=state(''),[busy,wait]=state(false)
 async function refresh(){try{set(await api('data'))}catch{warn('Sem conexão com o servidor. Tente atualizar a página.')}}
 useEffect(()=>{
 const change=()=>{go(location.hash.slice(1)||'inicio');warn('');window.scrollTo(0,0);refresh()}
 change();window.addEventListener('hashchange',change)
 const timer=setInterval(refresh,15000)
 return ()=>{clearInterval(timer);window.removeEventListener('hashchange',change)}
 },[])
 async function send(path,body){
 if(busy)return false
 wait(true);warn('')
 try{await api(path,body);await refresh();return true}catch(e){warn(e.message);await refresh();return false}finally{wait(false)}
 }
 return <><header><div className="wrap bar">
 <a className="brand" href="#inicio"><i><svg><use href="#plane"/></svg></i><span>Catarina <b>rumo ao Arizona</b><small>Sorocaba · 2027</small></span></a>
 <nav>{Object.entries(pages).map(([k,v])=><a key={k} href={'#'+k} aria-current={page===k?'location':undefined}>{v}</a>)}</nav><Theme/>
 </div></header>
 <main key={page} aria-busy={busy}>{!d?<p className="wrap">Carregando campanha…</p>:page==='inicio'?<Home d={d}/>:<div className="wrap page">
 {page==='admin'?<Admin d={d} send={send}/>:page==='colaboradores'?<List d={d}/>:<Donation d={d} send={send} slots={page==='cotas'}/>}</div>}</main>
 <footer>Catarina rumo ao Arizona <svg><use href="#heart"/></svg> Sorocaba · Arizona 2027</footer>
 {error&&<button id="msg" role="alert" onClick={()=>warn('')}>{error} ×</button>}</>
}
createRoot(document.querySelector('#root')).render(<App/>)


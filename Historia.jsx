import React, {useState, useRef} from 'react'

export function Theme(){
 const [dark,setDark]=useState(()=>document.documentElement.dataset.theme==='dark')
 function toggle(){
   const theme=dark?'light':'dark'
   document.documentElement.dataset.theme=theme
   setDark(!dark)
   try{localStorage.setItem('tema',theme)}catch{}
 }
 return <button className="theme" onClick={toggle} aria-label={dark?'Ativar tema claro':'Ativar tema escuro'}>
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 {dark?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:<path d="M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z"/>}
 </svg>{dark?'Claro':'Escuro'}</button>
}

const stories=[
 {id:'desafio',label:'Desafio de Ideias',date:'SENAI-SP · 2025',title:'Entre as cinco melhores ideias de São Paulo',text:'Com a minha equipe, fiquei no Top 5 estadual do Ideias ON, o Desafio de Ideias do SENAI. Foi uma oportunidade de levar o que aprendi no curso de Mecatrônica para um projeto em grupo.',alt:'Nossa equipe em frente ao painel do Desafio de Ideias do SENAI'},
 {id:'oracle',label:'Oracle FACENS',date:'Hackathon · 2026',title:'3º lugar no Hackathon Oracle FACENS IA',text:'Na Facens, participei de um desafio de inteligência artificial em equipe. Nesta foto, estamos juntos na premiação, com os certificados de terceiro lugar.',alt:'Equipe reunida na premiação do Hackathon Oracle FACENS IA'},
 {id:'lala',label:'LALA',date:'Liderança · Julho de 2026',title:'Uma das 28 vozes da América Latina',text:'Entre mais de 2 mil candidatos, fui uma das 28 pessoas escolhidas para representar nossa região na edição de 2026 da Latin American Leadership Academy (LALA). Na foto, nossa turma reunida com bandeiras de diferentes estados.',alt:'Turma da LALA reunida com bandeiras de diferentes estados'},
 {id:'interact',label:'Interact',date:'Oratória e liderança · 2025–2027',title:'Interact Club Sorocaba Granja Olga',text:'Ajudei a fundar o clube e, como diretora de oratória, acompanhei outros jovens enquanto praticavam falar em público. Depois, assumi a tesouraria e passei a cuidar das finanças do clube.',alt:'Catarina ao centro com dois colegas do Interact Club, os três de camiseta azul e medalha de oratória'},
 {id:'harvard',label:'Harvard',date:'Overseas · Ciclo 2026–2027',title:'Harvard Model United Nations Brasil',text:'Em setembro de 2026, recebi a carta de aprovação para o ciclo Overseas 2026–2027. Fui selecionada como delegada para o HMUN Brazil 2027, uma simulação das Nações Unidas. Quero aprender a defender minhas ideias e a ouvir quem pensa diferente de mim.'}
]
function Carta(){
 return <a className="letter" href="/overseas.pdf" target="_blank" rel="noopener noreferrer" aria-label="Abrir carta de aprovação do Overseas em PDF, duas páginas, em nova aba">
 {[1,2].map(n=><img key={n} src={'/carta-'+n+'.png'} width="1200" height="1697" alt={'Página '+n+' da carta de aprovação'}/>)}
 <span>Abrir carta em PDF · 2 páginas</span>
 </a>
}
export default function Historia(){
 const [current,select]=useState(0)
 const [started,start]=useState(false)
 const video=useRef(null)
 const item=stories[current]
 return <>
 <section className="program" id="historia">
 <div><div className="label">Minha história</div>
 <h2>De Sorocaba à <em>Universidade do Arizona</em></h2>
 <p>Oi, eu sou a Catarina! Em Sorocaba, fiz o ensino médio no SESI e o curso técnico em Mecatrônica no SENAI. Entre projetos em equipe e apresentações, descobri o quanto gosto de falar em público.</p>
 <p>Agora vou encarar esse desafio em inglês. Conquistei uma das 20 vagas do SESI Mundo Afora 2027 para passar três semanas no Arizona. Criei esta vaquinha para ajudar com meus gastos pessoais durante a viagem.</p>
 </div>
 <figure id="programa">
 <div className={'player'+(started?' playing':'')}>
 <video ref={video} aria-label="Conheça o programa SESI Mundo Afora" poster="/turma.png" preload="metadata" controls={started} playsInline src="/sesi.mp4" onPlay={()=>start(true)}/>
 {!started&&<button className="watch" onClick={()=>{start(true);requestAnimationFrame(()=>video.current?.scrollIntoView({block:'center'}));video.current.play().catch(()=>video.current.focus())}}>
 <span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3L21 12 6 21Z"/></svg></span>Conheça o SESI Mundo Afora</button>}
 </div>
 <figcaption>Na foto de capa, nossa turma no dia em que recebemos a confirmação da seleção para o SESI Mundo Afora.</figcaption>
 </figure></section>
 <section className="achievements">
 <div className="label">Minha trajetória</div><h2>Experiências e <em>premiações</em></h2>
 <div className="picks" role="group" aria-label="Escolha uma experiência">{stories.map((s,i)=><button key={s.id} aria-pressed={i===current} onClick={()=>select(i)}>{s.label}</button>)}</div>
 <div className="album" aria-live="polite">
 <div className="slide" key={item.id}>
 {item.id==='harvard'?<Carta/>:<img className={'photo '+item.id} src={'/'+item.id+'.jpeg'} loading="lazy" alt={item.alt}/>}
 <div className="storytext"><div className="label">{item.date}</div><h3>{item.title}</h3><p>{item.text}</p></div>
 </div></div>
 <section className="awards"><h3>Medalhas nas olimpíadas de 2026</h3>
 <ul>{[
 ['Ouro','Olimpíada Brasileira de Geopolítica','#ffcf50','#a35d06'],
 ['Prata','Olimpíada Brasileira de Negócios e Empreendedorismo','#dce5f0','#617389'],
 ['Bronze','Olimpíada de Inglês','#efa272','#99441c']
 ].map(([name,event,metal,edge])=><li key={name}>
 <svg viewBox="0 0 64 80" aria-hidden="true">
 <path fill="#354e80" d="M5 3h19l14 28-14 7z"/>
 <path fill="#d55239" d="M40 3h19L40 38l-14-7z"/>
 <circle cx="32" cy="50" r="26" fill={metal} stroke={edge} strokeWidth="3"/>
 <circle cx="32" cy="50" r="21" fill="none" stroke={edge}/>
 <path fill={edge} d="M32 34l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/>
 </svg>
 <div><strong>{name}</strong>{event}</div></li>)}</ul>
 </section></section>
 </>
}




import React from 'react'
export default function Hero(){return <>

<section className="hero"><div className="wrap grid">
<div className="copy">
<div className="label"><svg><use href="#heart"/></svg>Campanha solidária · 2027</div>
<h1>Catarina<br/><em>rumo ao Arizona!<svg viewBox="0 0 410 23" preserveAspectRatio="none"><path fill="#edaa73" d="M0 20Q160 -12 369 8Q419 13 400 18Q205 7 0 23Z"/></svg></em></h1>
<p>De <strong>Sorocaba</strong> ao <strong>Arizona</strong>, conto com a sua ajuda para viver uma imersão na língua inglesa nos Estados Unidos.</p>
<div className="actions"><a className="btn" href="#vaquinha"><svg><use href="#heart"/></svg>Doar via Pix</a><a className="outline" href="#cotas">Ver cotas solidárias</a></div>
<button className="jump" onClick={()=>{const play=document.querySelector('.watch')||document.querySelector('#programa video');play.focus({preventScroll:true});play.scrollIntoView({block:'center'})}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="10"/><path fill="currentColor" d="M10 8l6 4-6 4Z"/></svg>Conheça o SESI Mundo Afora</button>
</div>
<div className="portrait">
<svg className="route" viewBox="0 0 220 144" aria-hidden="true"><path d="M2 141C79 135 127 64 89 60S80 144 183 32" stroke="currentColor" fill="none" stroke-width="2" stroke-dasharray="6 6"/><use href="#plane" x="166" y="1" width="47" height="47" transform="rotate(-38 189 24)"/></svg>
<img src="catarina.png" alt="Catarina, de Sorocaba" width="640" height="640"/>
<div className="ticket"><div><small>Cartão de embarque</small><strong>Sorocaba <svg><use href="#plane"/></svg> Arizona</strong><small>SESI Mundo Afora · 2027</small></div><i></i></div>
</div>
</div></section>
<div className="stats"><div className="wrap">
<div><svg viewBox="0 0 40 40"><path d="M2 15l18-8 18 8-18 8zM9 19v10q11 7 22 0V19m6-3v12"/></svg><div><b>20</b>estudantes selecionados em SP</div></div>
<div><svg viewBox="0 0 40 40"><rect x="5" y="8" width="30" height="27" rx="4"/><path d="M5 16h30M13 4v8m14-8v8M12 22h2m5 0h2m5 0h2M12 28h2m5 0h2"/></svg><div><b>3 semanas</b>de intercâmbio e aprendizado</div></div>
<div><svg viewBox="0 0 40 40"><path d="M9 4h15l8 8v24H9zM23 4v10h9m-17 7h11m-11 7h8"/></svg><div><b>978</b>submissões no estado de São Paulo</div></div>
</div></div></>}



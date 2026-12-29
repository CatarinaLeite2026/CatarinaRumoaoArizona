let tema
try{tema=localStorage.getItem('tema')}catch{}
document.documentElement.dataset.theme=tema|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')

import {db} from './db.mjs'
import {randomBytes,scryptSync} from 'node:crypto'
if(db.prepare('SELECT id FROM owner').get()&&!process.argv.includes('--reset')){
 console.log('Senha já cadastrada. Para trocar e encerrar todas as sessões, execute npm run admin -- --reset')
}else{
 const password=randomBytes(18).toString('base64url'),salt=randomBytes(16).toString('hex')
 db.exec('BEGIN IMMEDIATE')
 db.prepare('INSERT OR REPLACE INTO owner VALUES(1,?,?)').run(salt,scryptSync(password,salt,64))
 db.exec('DELETE FROM sessions; COMMIT')
 console.log('Guarde em um gerenciador. Sua senha de administração é',password)
}

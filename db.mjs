import {DatabaseSync} from 'node:sqlite'
import {mkdirSync} from 'node:fs'
import {join} from 'node:path'
const dir=process.env.DATA_DIR||'dados'
mkdirSync(dir,{recursive:true,mode:0o700})
export const db=new DatabaseSync(join(dir,'campanha.sqlite'))
db.exec(`
PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS owner(id INTEGER PRIMARY KEY CHECK(id=1), salt TEXT, hash BLOB);
CREATE TABLE IF NOT EXISTS sessions(key TEXT PRIMARY KEY, expires INTEGER);
CREATE TABLE IF NOT EXISTS gifts(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, visible INTEGER, cents INTEGER, nums TEXT, created INTEGER, state TEXT);
`)

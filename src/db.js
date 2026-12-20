const fs=require("fs"),path=require("path"),Database=require("better-sqlite3"),bcrypt=require("bcryptjs");
const dir=path.join(__dirname,"..","data");fs.mkdirSync(dir,{recursive:true});const db=new Database(path.join(dir,"track24.sqlite"));db.pragma("journal_mode=WAL");db.pragma("foreign_keys=ON");
db.exec(`CREATE TABLE IF NOT EXISTS admins(id INTEGER PRIMARY KEY,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS shipments(id INTEGER PRIMARY KEY,tracking_number TEXT UNIQUE COLLATE NOCASE NOT NULL,recipient TEXT NOT NULL,origin TEXT NOT NULL,destination TEXT NOT NULL,status TEXT NOT NULL,current_location TEXT DEFAULT '',estimated_delivery TEXT DEFAULT '',notes TEXT DEFAULT '',created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY,shipment_id INTEGER NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,status TEXT NOT NULL,location TEXT DEFAULT '',description TEXT DEFAULT '',event_time TEXT DEFAULT CURRENT_TIMESTAMP);`);
const email=(process.env.ADMIN_EMAIL||"admin@track24.com").toLowerCase(),password=process.env.ADMIN_PASSWORD||"ChangeThisPassword123!";
if(!db.prepare("SELECT id FROM admins WHERE email=?").get(email))db.prepare("INSERT INTO admins(email,password_hash) VALUES(?,?)").run(email,bcrypt.hashSync(password,12));
module.exports=db;

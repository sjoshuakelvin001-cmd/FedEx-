require("dotenv").config();
const path=require("path"),express=require("express"),helmet=require("helmet"),session=require("express-session"),SQLiteStore=require("connect-sqlite3")(session),rateLimit=require("express-rate-limit");
require("./src/db");
const auth=require("./src/routes/auth"),shipments=require("./src/routes/shipments"),{requireAdmin}=require("./src/middleware/auth");
if(!process.env.SESSION_SECRET||process.env.SESSION_SECRET.length<32||!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD){console.error("Configure SESSION_SECRET (32+ chars), ADMIN_EMAIL and ADMIN_PASSWORD in .env");process.exit(1);}
const app=express(),prod=process.env.NODE_ENV==="production";app.set("trust proxy",prod?1:false);
app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'"],imgSrc:["'self'","data:"],connectSrc:["'self'"],objectSrc:["'none'"],upgradeInsecureRequests:prod?[]:null}}}));
app.use(express.json({limit:"100kb"}));app.use(express.urlencoded({extended:false,limit:"100kb"}));
app.use(session({name:"track24.sid",store:new SQLiteStore({db:"sessions.sqlite",dir:path.join(__dirname,"data")}),secret:process.env.SESSION_SECRET,resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:"strict",secure:prod,maxAge:8*60*60*1000}}));
app.use("/api/auth/login",rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:"draft-7",legacyHeaders:false}));
app.use(express.static(path.join(__dirname,"public")));app.use("/api/auth",auth);app.use("/api/shipments",shipments);
app.get("/api/admin/me",requireAdmin,(q,s)=>s.json({admin:{email:q.session.admin.email}}));app.get("/api/health",(q,s)=>s.json({status:"ok",service:"Track24"}));
app.get("*",(q,s)=>s.sendFile(path.join(__dirname,"public","index.html")));
app.listen(Number(process.env.PORT||3000),()=>console.log("Track24 listening on port "+(process.env.PORT||3000)));

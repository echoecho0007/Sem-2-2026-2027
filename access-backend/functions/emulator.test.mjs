import assert from 'node:assert/strict';
import {getApp,deleteApp} from 'firebase-admin/app';
import {createServer} from 'node:http';
import {handleAccess} from './index.mjs';
import {getAuth} from 'firebase-admin/auth';

const projectId='demo-academic-hub';
const localHost=process.env.FIREBASE_AUTH_EMULATOR_HOST;
if(!/^127\.0\.0\.1:\d+$/.test(localHost??'')||process.env.ACADEMIC_HUB_MASTER_UID!=='emulated-harshit')
 throw Error('Use only the isolated Academic Hub Firebase emulator.');
const app=getApp();
assert.equal(process.env.GCLOUD_PROJECT,projectId);
const auth=getAuth(app);
// Exercise the production HTTP handler against real Auth and Firestore
// emulators. The tiny adapter avoids Functions emulator domain sockets.
const server=createServer(async(req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const chunks=[];for await(const chunk of req)chunks.push(chunk);
 const rawBody=Buffer.concat(chunks);
 const request={method:req.method,path:u.pathname,query:Object.fromEntries(u.searchParams),
  rawBody,body:rawBody.length?JSON.parse(rawBody):{},get:name=>req.headers[name.toLowerCase()]};
 const response={set:(name,value)=>res.setHeader(name,value),status:code=>{res.statusCode=code;return response},
  json:value=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(value))}};
 await handleAccess(request,response);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const api='http://127.0.0.1:'+server.address().port;
const seed=Date.now().toString(36);
const password='OfflineTest!'+seed;
async function account(uid,emailVerified=true){
 try{await auth.deleteUser(uid)}catch(error){if(error.code!=='auth/user-not-found')throw error}
 const email=uid+'@example.test';
 await auth.createUser({uid,email,password,emailVerified});
 const response=await fetch('http://'+localHost+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=emulator',{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,returnSecureToken:true})
 });
 assert.equal(response.status,200);
 return (await response.json()).idToken;
}
async function call(path,token,body){
 const response=await fetch(api+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body&&JSON.stringify(body)});
 return [response.status,await response.json()];
}
try{
 const admin=await account('emulated-harshit');
 const userId='emulated-student-'+seed,viewer=await account(userId);
 const denyId='emulated-denied-'+seed,denied=await account(denyId);
 const unverified=await account('emulated-unverified-'+seed,false);
 assert.equal((await call('/status',null))[0],401);
 assert.equal((await call('/status',unverified))[0],403);
 assert.equal((await call('/status',viewer))[1].status,'not-requested');
 assert.equal((await call('/content',viewer))[0],403);
 assert.equal((await call('/requests?status=pending',viewer))[0],403);
 assert.equal((await call('/decision',viewer,{uid:userId,decision:'approve'}))[0],403);
 const payload={name:'Harshit',platform:'Android',administrator:true,status:'approved'};
 const submitted=await Promise.all([call('/request',viewer,payload),call('/request',viewer,payload)]);
 assert.equal(submitted[0][1].status,'pending');
 assert.deepEqual(submitted[0][1],submitted[1][1]);
 assert.equal((await call('/status',viewer))[1].administrator,false);
 assert.equal((await call('/status',admin))[1].administrator,true);
 assert.equal((await call('/request-detail?uid='+userId,viewer))[0],403);
 assert.equal((await call('/request-detail?uid='+userId,admin))[1].name,'Harshit');
 assert.equal((await call('/decision',admin,{uid:userId,decision:'approve'}))[1].status,'approved');
 assert.equal((await call('/status',viewer))[1].status,'approved');
 assert.equal((await call('/decision',admin,{uid:userId,decision:'revoke'}))[1].status,'revoked');
 assert.equal((await call('/status',viewer))[1].status,'revoked');
 assert.equal((await call('/content',viewer))[0],403);
 assert.equal((await call('/decision',admin,{uid:userId,decision:'restore'}))[1].status,'approved');
 await call('/request',denied,{name:'Second account',platform:'iOS'});
 assert.equal((await call('/decision',admin,{uid:denyId,decision:'deny'}))[1].status,'denied');
 assert.equal((await call('/status',denied))[1].status,'denied');
 assert.equal((await call('/content',denied))[0],403);
 assert.equal((await call('/status',viewer))[1].status,'approved');
 console.log('Firebase emulator: verified sessions, duplicate requests, sole administrator, approval, denial, revocation and restoration passed.');
}finally{await deleteApp(app);server.closeAllConnections();server.close()}

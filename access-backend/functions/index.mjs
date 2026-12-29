import {createHash} from 'node:crypto';
import {initializeApp} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
import {getFirestore} from 'firebase-admin/firestore';
import {getMessaging} from 'firebase-admin/messaging';
import {getStorage} from 'firebase-admin/storage';
import {onRequest} from 'firebase-functions/v2/https';
import {onDocumentCreated} from 'firebase-functions/v2/firestore';
import {defineString} from 'firebase-functions/params';
import {AccessError,decisionChange,isMaster,requestChange,requireMaster,statuses} from './policy.mjs';

initializeApp();
const db=getFirestore();
const master=defineString('ACADEMIC_HUB_MASTER_UID');
const bucketName=defineString('ACADEMIC_HUB_CONTENT_BUCKET');
const bundleName=defineString('ACADEMIC_HUB_CONTENT_OBJECT');
const bundleDigest=defineString('ACADEMIC_HUB_CONTENT_SHA256');
const requests=db.collection('accessRequests');
const tokens=uid=>db.collection('accounts').doc(uid).collection('devices');
const noRequest={status:'not-requested'};
const uidPattern=/^[A-Za-z0-9:_-]{1,128}$/;

async function authenticate(req){
 const value=/^Bearer ([\w.-]{20,8192})$/.exec(req.get('Authorization')??'');
 if(!value)throw new AccessError(401,'Sign in to continue.');
 let user;
 try{user=await getAuth().verifyIdToken(value[1],true)}
 catch{throw new AccessError(401,'Sign in again to continue.')}
 if(!user.email_verified)throw new AccessError(403,'Verify your email before requesting access.');
 return user;
}
async function notice(record){
 const uid=record.status==='pending'?master.value():record.uid;
 const devices=await tokens(uid).orderBy('updatedAt','desc').limit(8).get();
 if(devices.empty)return;
 const pending=record.status==='pending';
 const result=await getMessaging().sendEachForMulticast({
  tokens:devices.docs.map(doc=>doc.get('token')),
  android:{priority:'high'},
  apns:{payload:{aps:{alert:pending?{title:'New access request',body:record.name+' has requested full access to Academic Hub.'}:
   {title:'Academic Hub access',body:'Your access status is '+record.status+'.'}}}},
  data:pending?{screen:'access-management',requestUid:record.uid,name:record.name}:{screen:'unlock',status:record.status}
 });
 await Promise.all(result.responses.map((item,i)=>['messaging/registration-token-not-registered','messaging/invalid-registration-token'].includes(item.error?.code)?devices.docs[i].ref.delete():null));
}
// Persist the notice in the same transaction as the decision. A duplicate
// request never creates another notice; the stable event ID is used for throttling.
export const notifyAccess=onDocumentCreated({document:'accessNotices/{event}',retry:false},async event=>{
 const value=event.data?.data();
 if(value){await notice(value);await event.data.ref.delete();}
});

export async function handleAccess(req,res){
 res.set('Cache-Control','no-store');
 try{
  if(!['GET','POST'].includes(req.method))throw new AccessError(405,'Method unavailable.');
  if((req.rawBody?.length??0)>4096)throw new AccessError(413,'Request is too large.');
  const user=await authenticate(req),uid=user.uid,now=Date.now(),adminUid=master.value();
  const own=requests.doc(uid);
  const route=(req.path??'').replace(/\/$/,'');
  if(req.method==='GET'&&route==='/status'){
   const record=(await own.get()).data()??noRequest;
   return res.json({...record,administrator:isMaster(user,adminUid),serverTime:now});
  }
  if(req.method==='POST'&&route==='/request'){
   if(isMaster(user,adminUid))throw new AccessError(403,'Administrator accounts already have access.');
   const result=await db.runTransaction(async tx=>{
    const prev=(await tx.get(own)).data();
    const next=requestChange(prev,req.body,uid,now);
    if(!next)return prev;
    tx.set(own,next);tx.create(db.collection('accessNotices').doc(),next);
    return next;
   });
   return res.json(result);
  }
  if(req.method==='GET'&&route==='/requests'){
   if(!isMaster(user,adminUid))throw new AccessError(403,'Administrator access required.');
   const state=req.query.status;
   if(!statuses.includes(state))throw new AccessError(400,'Choose a request status.');
   let query=requests.where('status','==',state).orderBy('submittedAt','desc').orderBy('__name__','desc').limit(50);
   if(req.query.cursor!==undefined){
    if(typeof req.query.cursor!=='string'||!uidPattern.test(req.query.cursor))throw new AccessError(400,'Invalid cursor.');
    const cursor=await requests.doc(req.query.cursor).get();
    if(!cursor.exists||cursor.get('status')!==state)throw new AccessError(400,'Outdated cursor.');
    query=query.startAfter(cursor);
   }
   const records=await query.get();
   return res.json({records:records.docs.map(doc=>doc.data()),next:records.size===50?records.docs.at(-1).id:null});
  }
  if(req.method==='GET'&&route==='/request-detail'){
   if(!isMaster(user,adminUid))throw new AccessError(403,'Administrator access required.');
   const id=req.query.uid;
   if(typeof id!=='string'||!uidPattern.test(id))throw new AccessError(400,'Invalid account.');
   const record=(await requests.doc(id).get()).data();
   if(!record)throw new AccessError(404,'Access request unavailable.');
   return res.json(record);
  }
  if(req.method==='POST'&&route==='/decision'){
   requireMaster(user,adminUid,now);
   const target=req.body?.uid,decision=req.body?.decision;
   if(typeof target!=='string'||!uidPattern.test(target)||target===adminUid)throw new AccessError(400,'Invalid account.');
   const ref=requests.doc(target);
   const result=await db.runTransaction(async tx=>{
    const next=decisionChange((await tx.get(ref)).data(),decision,now);
    tx.set(ref,next);
    tx.create(db.collection('accessAudit').doc(),{actor:uid,subject:target,decision,status:next.status,at:now});
    tx.create(db.collection('accessNotices').doc(),next);
    return next;
   });
   return res.json(result);
  }
  if(req.method==='POST'&&['/device','/device/remove'].includes(route)){
   const token=req.body?.token;
   if(typeof token!=='string'||token.length<30||token.length>512||!/^[-\w:]+$/.test(token))throw new AccessError(400,'Invalid device token.');
   const id=createHash('sha256').update(token).digest('hex');
   if(route==='/device/remove'){await tokens(uid).doc(id).delete();return res.json({registered:false});}
   await db.runTransaction(async tx=>{
    const recent=await tx.get(tokens(uid).orderBy('updatedAt','desc').limit(8));
    if(recent.docs.some(doc=>doc.id===id))return;
    if(recent.size===8)throw new AccessError(429,'Device limit reached.');
    tx.set(tokens(uid).doc(id),{token,updatedAt:now});
   });
   return res.json({registered:true});
  }
  if(req.method==='GET'&&route==='/content'){
   if((await own.get()).get('status')!=='approved')throw new AccessError(403,'Full access is required.');
   const sha256=bundleDigest.value();
   if(!/^[a-f0-9]{64}$/.test(sha256))throw new AccessError(503,'Content is unavailable.');
   const expires=now+5*60*1000;
   const [url]=await getStorage().bucket(bucketName.value()).file(bundleName.value()).getSignedUrl({version:'v4',action:'read',expires});
   return res.json({url,sha256,expires});
  }
  throw new AccessError(404,'Unknown access route.');
 }catch(error){
  if(error instanceof AccessError)return res.status(error.status).json({message:error.message});
  // Firebase errors can include account information. Log the code only.
  console.error('Access service',error?.code??error?.name);
  return res.status(503).json({message:'Access service temporarily unavailable.'});
 }
}

export const access=onRequest({cors:false,maxInstances:6,timeoutSeconds:25},handleAccess);

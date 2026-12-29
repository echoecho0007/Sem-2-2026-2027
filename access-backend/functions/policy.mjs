export const statuses=['pending','approved','denied','revoked'];
export const DAY=24*60*60*1000;

export class AccessError extends Error {
 constructor(status,message){super(message);this.status=status}
}
export function displayName(value){
 if(typeof value!=='string')throw new AccessError(400,'Enter a display name.');
 const name=value.normalize('NFKC').trim().replace(/\s+/g,' ');
 if(!name||[...name].length>70||/[\p{C}]/u.test(name))throw new AccessError(400,'Enter a valid display name of up to 70 characters.');
 return name;
}
export function isMaster(user,masterUid){
 return typeof masterUid==='string'&&masterUid.length>0&&user?.uid===masterUid&&user.email_verified===true;
}
export function requireMaster(user,masterUid,now){
 if(!isMaster(user,masterUid))throw new AccessError(403,'Administrator access required.');
 const authTime=Number(user.auth_time)*1000;
 if(!Number.isFinite(authTime)||authTime>now+60000||now-authTime>15*60000)
  throw new AccessError(401,'Sign in again to confirm this decision.');
}
export function requestChange(previous,body,uid,now){
 const name=displayName(body?.name),platform=body?.platform;
 if(!['Android','iOS'].includes(platform))throw new AccessError(400,'Platform is required.');
 if(previous?.status==='pending'||previous?.status==='approved')return null;
 if(previous?.status==='revoked')throw new AccessError(409,'Only the administrator can restore revoked access.');
 if(previous&&now-previous.submittedAt<DAY)throw new AccessError(429,'Wait one day before submitting another request.');
 return {uid,name,platform,status:'pending',submittedAt:now,updatedAt:now};
}
const transitions={
 approve:{from:'pending',to:'approved'},deny:{from:'pending',to:'denied'},
 revoke:{from:'approved',to:'revoked'},restore:{from:'revoked',to:'approved'}
};
export function decisionChange(previous,decision,now){
 if(!Object.hasOwn(transitions,decision))throw new AccessError(400,'Unknown decision.');
 const transition=transitions[decision];
 if(previous?.status!==transition.from)throw new AccessError(409,'The request has changed. Refresh and try again.');
 return {...previous,status:transition.to,updatedAt:now};
}

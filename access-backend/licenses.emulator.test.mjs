import assert from 'node:assert/strict';

const project = 'demo-academic-hub';
const documents = 'projects/' + project + '/databases/(default)/documents';
const base = 'http://' + process.env.FIRESTORE_EMULATOR_HOST + '/v1/' + documents;
const auth = 'http://' + process.env.FIREBASE_AUTH_EMULATOR_HOST + '/identitytoolkit.googleapis.com/v1/accounts:';
const masterUid = 'emulated-harshit';

async function post(url, payload, bearer) {
 const response = await fetch(url, {
  method:'POST',
  headers:{'Content-Type':'application/json', ...(bearer ? {Authorization:'Bearer '+bearer} : {})},
  body:JSON.stringify(payload)
 });
 return [response.status, await response.json()];
}

async function account(email, verified = true, uid) {
 const [signup, user] = await post(auth+'signUp?key=demo', {
  email, password:'test-password-2026', returnSecureToken:true, ...(uid ? {localId:uid} : {})
 }, uid ? 'owner' : undefined);
 assert.equal(signup, 200, JSON.stringify(user));
 if (!verified) return user;
 const [updated, result] = await post(auth+'update?key=demo', {localId:user.localId, emailVerified:true}, 'owner');
 assert.equal(updated, 200, JSON.stringify(result));
 const [signedIn, tokens] = await post(auth+'signInWithPassword?key=demo',{
  email, password:'test-password-2026', returnSecureToken:true
 });
 assert.equal(signedIn, 200, JSON.stringify(tokens));
 return tokens;
}

const fields = value => Object.fromEntries(Object.entries(value).map(([key, val]) => [key, {stringValue:val}]));
function write(path, value, mask) {
 return {
  update:{name:documents + '/' + path, fields:fields(value)},
  ...(mask ? {updateMask:{fieldPaths:mask}} : {})
 };
}

function commit(bearer, ...writes) { return post(base+':commit', {writes}, bearer); }
async function code(bearer, url) {
 return (await fetch(base + '/' + url, {headers:{Authorization:'Bearer '+bearer}})).status;
}
function patch(path, value) { return write(path, value, Object.keys(value)); }

const master = await account('admin@example.test', true, masterUid);
const recipient = await account('recipient@example.test');
const secondRecipient = await account('other@example.test');
const unverified = await account('unverified@example.test', false);
assert.equal(master.localId, masterUid);

const slot = '01', license = 'licenses/' + slot, grant = 'licenseGrants/' + recipient.localId;
const secret = 'a'.repeat(32), replacement = 'b'.repeat(32);
const available = {code:secret, name:'', email:'', owner:'', state:'available'};
const issued = {...available, name:'Recipient', email:'recipient@example.test', state:'issued'};
const digest = '1'.repeat(64);

async function expect(status, promise) {
 const [actual, result] = await promise;
 assert.equal(actual, status, JSON.stringify(result));
}

await expect(200, commit('owner', write('protectedContent/current', {sha256:digest}),
 write('protectedContent/'+digest+'/parts/0000', {data:'fixture'})));
await expect(403, commit(recipient.idToken, write(license, available)));
await expect(403, commit(master.idToken, write('licenses/41', available)));
await expect(200, commit(master.idToken, write(license, available)));
await expect(200, commit(master.idToken, write(license, issued)));
assert.equal(await code(master.idToken, 'licenses?pageSize=40'), 200);
assert.equal(await code(recipient.idToken, license), 403);
assert.equal(await code(recipient.idToken, 'licenses?pageSize=40'), 403);
assert.equal(await code(recipient.idToken, grant), 404);
assert.equal(await code(recipient.idToken, 'protectedContent/current'), 403);

function redemption(user, {slot:slotId = slot, name = 'Recipient', password = secret} = {}) {
 return commit(user.idToken,
  patch('licenses/'+slotId,{owner:user.localId,state:'active'}),
  write('licenseGrants/'+user.localId,{slot:slotId,name,code:password}));
}
await expect(403, redemption(secondRecipient));
await expect(403, redemption(unverified));
await expect(403, redemption(recipient, {name:'Different name'}));
await expect(403, redemption(recipient, {password:replacement}));
await expect(403, commit(recipient.idToken, patch(license,{state:'active',owner:recipient.localId})));
await expect(403, commit(recipient.idToken, write(grant,{slot,name:'Recipient',code:secret})));
const race = await Promise.all([redemption(recipient), redemption(recipient)]);
assert.deepEqual(race.map(([status])=>status).sort(), [200,403]);
assert.equal(await code(recipient.idToken, grant), 200);
assert.equal(await code(secondRecipient.idToken, grant), 403);
assert.equal(await code(recipient.idToken, 'protectedContent/current'), 200);
assert.equal(await code(recipient.idToken, 'protectedContent/'+digest+'/parts/0000'), 200);
assert.equal(await code(recipient.idToken, 'protectedContent/'+digest+'/parts?pageSize=2'), 403);
assert.equal(await code(secondRecipient.idToken, 'protectedContent/'+digest+'/parts/0000'), 403);

const otherSlot = '02', otherPath = 'licenses/'+otherSlot;
await expect(200, commit(master.idToken, write(otherPath,{...available,code:'c'.repeat(32)})));
await expect(200, commit(master.idToken, write(otherPath,{...issued,code:'c'.repeat(32)})));
await expect(403, redemption(recipient,{slot:otherSlot,password:'c'.repeat(32)}));
await expect(200, commit(master.idToken, patch(license,{state:'revoked'})));
assert.equal(await code(recipient.idToken, grant), 403);
assert.equal(await code(recipient.idToken, 'protectedContent/current'), 403);
await expect(200, commit(master.idToken, patch(license,{state:'active'})));
assert.equal(await code(recipient.idToken, grant), 200);
await expect(200, commit(master.idToken, patch(license,{state:'revoked'})));
await expect(403, commit(master.idToken, write(license, available)));
await expect(200, commit(master.idToken, write(license,{...available,code:replacement})));
await expect(200, commit(master.idToken, write(license,{...issued,code:replacement})));
await expect(403, commit(recipient.idToken, patch(license,{state:'active',owner:recipient.localId})));
await expect(403, redemption(recipient));
await expect(200, redemption(recipient, {password:replacement}));
await expect(403, redemption(recipient, {password:replacement}));

const unverifiedPath = 'licenses/03';
await expect(200, commit(master.idToken, write(unverifiedPath,available)));
await expect(200, commit(master.idToken, write(unverifiedPath,{...issued,email:'unverified@example.test'})));
await expect(403, redemption(unverified,{slot:'03'}));

console.log('License rules passed: administrator-only inventory, atomic redemption, verified recipient, replay prevention, revocation, restoration and protected content.');

function timestamped(write, ...fields) {
 return {...write,updateTransforms:fields.map(fieldPath=>({fieldPath,setToServerValue:'REQUEST_TIME'}))};
}
function application(user,name,email) {
 return {...timestamped(write('accessRequests/'+user.localId,{name,email,status:'pending',slot:''}),
  'requestedAt','changedAt'),currentDocument:{exists:false}};
}
function approve(user, name, email, id, secret) {
 return [
  timestamped(patch('accessRequests/'+user.localId,{status:'approved',slot:id}),'approvedAt','changedAt'),
  write('licenses/'+id,{code:secret,name,email,state:'approved',owner:user.localId})
 ];
}
const requestPath='accessRequests/'+secondRecipient.localId;
const ordinaryApplication=application(secondRecipient,'Other applicant','other@example.test');
await expect(403,commit(unverified.idToken,application(unverified,'Unverified','unverified@example.test')));
await expect(403,commit(secondRecipient.idToken,application(secondRecipient,'Other applicant','spoofed@example.test')));
await expect(403,commit(recipient.idToken,ordinaryApplication));
await expect(403,commit(recipient.idToken,application(recipient,'Recipient','recipient@example.test')));
await expect(200,commit(secondRecipient.idToken,ordinaryApplication));
assert.equal(await code(recipient.idToken,requestPath),403);
assert.equal(await code(secondRecipient.idToken,'accessRequests?pageSize=40'),403);
assert.equal(await code(master.idToken,'accessRequests?pageSize=40'),200);
assert.equal(await code(secondRecipient.idToken,'protectedContent/current'),403);
assert.notEqual((await commit(secondRecipient.idToken,ordinaryApplication))[0],200);
const slot04='04', requestSlot='licenses/'+slot04;
const pendingSlot={...available,code:'d'.repeat(32)};
await expect(200,commit(master.idToken,write(requestSlot,pendingSlot)));
const approval=approve(secondRecipient,'Other applicant','other@example.test',slot04,pendingSlot.code);
await expect(403,commit(secondRecipient.idToken,...approval));
await expect(403,commit(master.idToken,approval[0]));
await expect(403,commit(master.idToken,approval[1]));
await expect(403,commit(master.idToken,...approve(secondRecipient,'Wrong name','other@example.test',slot04,pendingSlot.code)));

const third=await account('third@example.test');
await expect(200,commit(third.idToken,application(third,'Third','third@example.test')));
const thirdApproval=approve(third,'Third','third@example.test',slot04,pendingSlot.code);
const decisions=await Promise.all([commit(master.idToken,...approval),commit(master.idToken,...thirdApproval)]);
assert.deepEqual(decisions.map(([status])=>status).sort(),[200,403]);
const firstWon=decisions[0][0]===200;
const grantee=firstWon?secondRecipient:third;
const blocked=firstWon?third:secondRecipient;
const granteeName=firstWon?'Other applicant':'Third';
const granteeEmail=firstWon?'other@example.test':'third@example.test';
const approvedPath='accessRequests/'+grantee.localId;
assert.equal(await code(grantee.idToken,'protectedContent/current'),200);
assert.equal(await code(blocked.idToken,'protectedContent/current'),403);
await expect(403,commit(master.idToken,patch(requestSlot,{state:'revoked'})));
await expect(403,commit(master.idToken,timestamped(patch(approvedPath,{status:'revoked',slot:''}),'changedAt')));
const revocation=timestamped(patch(approvedPath,{status:'revoked',slot:''}),'changedAt');
await expect(200,commit(master.idToken,revocation,write(requestSlot,{...available,code:replacement})));
assert.equal(await code(grantee.idToken,'protectedContent/current'),403);
await expect(200,commit(master.idToken,...approve(grantee,granteeName,granteeEmail,slot04,replacement)));
assert.equal(await code(grantee.idToken,'protectedContent/current'),200);

const rejectedPath='accessRequests/'+blocked.localId;
await expect(403,commit(blocked.idToken,timestamped(patch(rejectedPath,{status:'rejected'}),'changedAt')));
await expect(200,commit(master.idToken,timestamped(patch(rejectedPath,{status:'rejected'}),'changedAt')));
assert.equal(await code(blocked.idToken,'protectedContent/current'),403);

// The valid inventory namespace contains exactly 40 possible slots.
const writes=Array.from({length:36},(_,i)=>write('licenses/'+String(i+5).padStart(2,'0'),available));
await expect(200,commit(master.idToken,...writes));
await expect(403,commit(master.idToken,write('licenses/41',available)));
await expect(403,commit(master.idToken,write('licenses/00',available)));
console.log('Approval rules passed: verified identity, privacy, duplicate requests, concurrent allocation, revoke, restore and rejection.');

const pendingMail=await account('mail-flow@example.test',false);
await expect(200,post(auth+'sendOobCode?key=demo',{requestType:'VERIFY_EMAIL',idToken:pendingMail.idToken}));
await expect(200,post(auth+'sendOobCode?key=demo',{requestType:'PASSWORD_RESET',email:'mail-flow@example.test'}));
const outbox=await fetch('http://'+process.env.FIREBASE_AUTH_EMULATOR_HOST+'/emulator/v1/projects/'+project+'/oobCodes');
assert.equal(outbox.status,200);
const {oobCodes}=await outbox.json();
const verification=oobCodes.find(entry=>entry.email==='mail-flow@example.test'&&entry.requestType==='VERIFY_EMAIL');
const reset=oobCodes.find(entry=>entry.email==='mail-flow@example.test'&&entry.requestType==='PASSWORD_RESET');
assert(verification?.oobCode && reset?.oobCode);
await expect(200,post(auth+'update?key=demo',{oobCode:verification.oobCode}));
await expect(200,post(auth+'resetPassword?key=demo',{oobCode:reset.oobCode,newPassword:'replacement-password-2026'}));
await expect(200,post(auth+'signInWithPassword?key=demo',{
 email:'mail-flow@example.test',password:'replacement-password-2026',returnSecureToken:true
}));
console.log('Firebase authentication emulator passed: verification link, password reset, and sign-in.');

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

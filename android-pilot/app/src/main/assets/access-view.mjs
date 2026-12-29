const replies = new Map();
let nextID = 0;

globalThis.__academicAccessReply = (id, result) => {
 const reply = replies.get(id);
 if (!reply) return;
 replies.delete(id);
 clearTimeout(reply.timeout);
 if (result?.error) reply.reject(Error(result.error));
 else reply.resolve(result);
};

function call(operation, payload = {}) {
 return new Promise((resolve, reject) => {
  if (!globalThis.AcademicAccess?.send) {
   reject(Error('Online access is unavailable in this build.'));
   return;
  }
  const id = String(++nextID);
  const timeout = setTimeout(() => {
   replies.delete(id);
   reject(Error('The access service did not respond.'));
  }, operation === 'download' ? 300000 : 30000);
  replies.set(id, {resolve, reject, timeout});
  globalThis.AcademicAccess.send(id, operation, JSON.stringify(payload));
 });
}

function add(parent, tag, text) {
 const node = document.createElement(tag);
 if (text !== undefined) node.textContent = text;
 parent.append(node);
 return node;
}

function action(parent, label, fn) {
 const button = add(parent, 'button', label);
 button.type = 'button';
 button.onclick = fn;
 return button;
}

function field(parent, label, properties) {
 return Object.assign(add(add(parent, 'label', label), 'input'), properties);
}

export function accessPanel(container, {master = false, name = ''} = {}) {
 const root = add(container, 'section');
 root.className = 'access-panel';
 add(root, 'p', master ? 'Sign in as Harshit to manage licenses.'
  : 'Sign in with your verified email and enter the access code assigned to you.');
 const form = add(root, 'form');
 const email = field(form, 'Email', {type:'email', autocomplete:'username', required:true, maxLength:254});
 const password = field(form, 'Account password', {
  type:'password', autocomplete:'current-password', minLength:8, maxLength:128, required:true
 });
 add(form, 'button', 'Sign in').type = 'submit';
 const message = add(root, 'p');
 message.setAttribute('role', 'status');
 const view = add(root, 'div');
 const accountActions = add(root, 'div');
 let busy = false;

 async function run(fn) {
  if (busy) return;
  busy = true;
  root.setAttribute('aria-busy', 'true');
  try { await fn(); }
  catch (error) { message.textContent = error.message; }
  finally {
   root.removeAttribute('aria-busy');
   busy = false;
  }
 }

 form.onsubmit = event => {
  event.preventDefault();
  void run(async () => {
   const secret = password.value;
   password.value = '';
   await call('signIn', {email:email.value, password:secret});
   await refresh();
  });
 };
 if (!master) action(form, 'Create account', () => {
  if (!form.reportValidity()) return;
  void run(async () => {
   const secret = password.value;
   password.value = '';
   await call('signUp', {email:email.value, password:secret});
   message.textContent = 'A verification email was sent. Verify your email, then sign in.';
  });
 });
 action(accountActions, 'Check access', () => run(refresh));
 action(accountActions, 'Sign out', () => run(async () => {
  await call('signOut');
  view.replaceChildren();
  form.hidden = false;
  accountActions.hidden = true;
  message.textContent = 'Signed out.';
 }));
 accountActions.hidden = true;

 async function refresh() {
  const status = await call('status');
  if (!root.isConnected) return;
  view.replaceChildren();
  form.hidden = true;
  accountActions.hidden = false;
  if (master) {
   if (!status.administrator) {
    form.hidden = false;
    message.textContent = 'Sign in with Harshit’s verified administrator account.';
    return;
   }
   await drawLicenses();
   return;
  }
  if (status.status === 'approved') {
   message.textContent = 'Your account has full access.';
   if (globalThis.AcademicAccess?.contentInstalled?.() !== true &&
       !location.pathname.startsWith('/entitled/')) {
    action(view, 'Download full course content', () => run(download));
   }
   return;
  }
  message.textContent = status.status === 'unavailable'
   ? 'Verify your email before activating. If you previously activated, ask the administrator to check your license.'
   : 'Preview access';
  const redeem = add(view, 'form');
  const assigned = field(redeem, 'Assigned name', {value:name, required:true, maxLength:80, autocomplete:'name'});
  const code = field(redeem, 'Access code', {
   required:true, maxLength:38, autocomplete:'off', spellcheck:false, autocapitalize:'off'
  });
  add(redeem, 'button', 'Activate full access').type = 'submit';
  redeem.onsubmit = event => {
   event.preventDefault();
   void run(async () => {
    await call('redeem', {name:assigned.value.trim(), code:code.value.trim()});
    code.value = '';
    await refresh();
    await download();
   });
  };
 }

 async function download() {
  message.textContent = 'Downloading full course content…';
  await call('download');
 }

 async function drawLicenses() {
  const {licenses} = await call('licenses');
  if (!root.isConnected) return;
  view.replaceChildren();
  const available = licenses.filter(item => item.state === 'available').length;
  message.textContent = licenses.length ? available + ' of 40 licenses available.' : 'No licenses generated yet.';
  if (licenses.length < 40) action(view, 'Generate 40 license slots', () => run(async () => {
   await call('initialize');
   await drawLicenses();
  }));
  const groups = [
   ['Assigned licenses', item => item.state !== 'available'],
   ['Available licenses', item => item.state === 'available']
  ];
  for (const [label, filter] of groups) {
   const items = licenses.filter(filter);
   if (!items.length) continue;
   const group = add(view, 'details');
   group.open = label === 'Assigned licenses';
   add(group, 'summary', label + ' (' + items.length + ')');
   for (const item of items) drawLicense(group, item);
  }
 }

 async function change(operation, details) {
  await call(operation, details);
  await drawLicenses();
 }

 function drawLicense(group, item) {
  const row = add(group, 'details');
  const slot = 'AH-' + item.slot;
  const states = {issued:'Awaiting activation', active:'Active', revoked:'Revoked'};
  add(row, 'summary', item.state === 'available' ? slot : slot + ' · ' + item.name + ' · ' + states[item.state]);
  if (item.state === 'available') {
   const assignment = add(row, 'form');
   const recipient = field(assignment, 'Assigned name', {required:true, maxLength:80, autocomplete:'off'});
   const address = field(assignment, 'Recipient email', {type:'email', required:true, maxLength:254, autocomplete:'off'});
   add(assignment, 'button', 'Assign license').type = 'submit';
   assignment.onsubmit = event => {
    event.preventDefault();
    void run(() => change('assign', {slot:item.slot, name:recipient.value.trim(), email:address.value.trim()}));
   };
   return;
  }
  add(row, 'p', item.email);
  if (item.state === 'issued') {
   const code = add(row, 'code', slot + '-' + item.code);
   action(row, 'Copy access code', () => run(async () => {
    await navigator.clipboard.writeText(code.textContent);
    message.textContent = 'Access code copied.';
   }));
  }
  if (item.state === 'active') action(row, 'Revoke access', () => run(() => change('revoke', {slot:item.slot})));
  if (item.state === 'revoked') action(row, 'Restore access', () => run(() => change('restore', {slot:item.slot})));
  if (item.state === 'issued' || item.state === 'revoked') {
   action(row, 'Release and replace code', () => {
    if (globalThis.confirm('Make '+slot+' available and replace its access code?'))
     void run(() => change('reset', {slot:item.slot}));
   });
  }
 }

 if (globalThis.AcademicAccess?.configured?.()) void run(async () => {
  await refresh();
 });
 else message.textContent = 'Online access is unavailable in this build.';
}

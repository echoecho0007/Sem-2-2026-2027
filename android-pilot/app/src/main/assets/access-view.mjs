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
 const introduction = add(root, 'p', master ? 'Sign in as Harshit to manage licenses.'
  : 'Create an Academic Hub account or sign in. Use your assigned access code after verifying your email.');
 const form = add(root, 'form');
 const email = field(form, master ? 'Email' : 'Email address', {
  type:'email', autocomplete:'username', required:true, maxLength:254
 });
 const passwordLabel = add(form, 'label');
 const passwordText = add(passwordLabel, 'span', 'Account password');
 const password = Object.assign(add(passwordLabel, 'input'), {
  type:'password', autocomplete:'current-password', minLength:8, maxLength:128, required:true
 });
 const submit = add(form, 'button', 'Sign in');
 submit.type = 'submit';
 const switchMode = master ? null : action(form, 'Create an account', () => setMode(!creating));
 let creating = false;

 function setMode(create) {
  creating = create;
  password.value = '';
  password.autocomplete = create ? 'new-password' : 'current-password';
  passwordText.textContent = create ? 'Create a password (at least 8 characters)' : 'Account password';
  submit.textContent = create ? 'Create account' : 'Sign in';
  if (switchMode) switchMode.textContent = create ? 'Already have an account? Sign in' : 'Create an account';
  introduction.textContent = create
   ? 'Use the email address assigned to your access code. Choose a password for Academic Hub.'
   : 'Create an Academic Hub account or sign in. Use your assigned access code after verifying your email.';
  message.textContent = '';
 }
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
   const create = creating;
   const secret = password.value;
   password.value = '';
   const result = await call(create ? 'signUp' : 'signIn', {email:email.value.trim(), password:secret});
   if (create) {
    showVerification(result.emailSent
     ? 'Verification email sent to ' + email.value.trim() + '.'
     : 'Your account was created. Tap Resend verification email to get your link.');
    return;
   }
   await refresh();
  });
 };

 function showVerification(prompt) {
  if (!root.isConnected) return;
  form.hidden = true;
  accountActions.hidden = true;
  view.replaceChildren();
  message.textContent = prompt;
  add(view, 'p', 'Open the verification link, then return here and tap I’ve verified my email. Check Spam if the email is missing.');
  action(view, 'I’ve verified my email', () => run(refresh));
  action(view, 'Resend verification email', () => run(async () => {
   const result = await call('verification', {resend:true});
   if (result.verified) await refresh();
   else message.textContent = 'Verification email sent. Check your inbox and Spam folder.';
  }));
  action(view, 'Use a different account', () => run(signOut));
 }

 async function signOut() {
  await call('signOut');
  view.replaceChildren();
  form.hidden = false;
  accountActions.hidden = true;
  if (!master) setMode(false);
  message.textContent = 'Signed out.';
 }
 action(accountActions, 'Check access', () => run(refresh));
 action(accountActions, 'Sign out', () => run(signOut));
 accountActions.hidden = true;

 async function refresh() {
  if (!master) {
   const verification = await call('verification');
   if (!verification.verified) {
    showVerification('Verify your email to continue.');
    return;
   }
  }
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
   ? 'Your license is unavailable. Ask the administrator to check it.'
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

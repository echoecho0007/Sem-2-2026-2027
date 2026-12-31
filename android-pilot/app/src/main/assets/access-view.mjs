const replies = new Map();
let nextID = 0;
const pendingKey = 'academic:approval-pending';
let sessionHint = false;
let activation;

globalThis.__academicAccessReply = (id, result) => {
 const reply = replies.get(id);
 if (!reply) return;
 replies.delete(id);
 clearTimeout(reply.timeout);
 if (result?.error) reply.reject(Error(result.error));
 else reply.resolve(result);
};

globalThis.__academicAccessProgress = (id, stage, received, total) => {
 replies.get(id)?.progress?.(stage, received, total);
};

function call(operation, payload = {}, progress) {
 return new Promise((resolve, reject) => {
  if (!globalThis.AcademicAccess?.send) {
   reject(Error('Online access is unavailable in this build.'));
   return;
  }
  const id = String(++nextID);
  const timeout = setTimeout(() => {
   replies.delete(id);
   reject(Error('The access service did not respond. Try again.'));
  }, operation === 'download' ? 900000 : 45000);
  replies.set(id, {resolve, reject, timeout, progress});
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

function rememberPending(value) {
 if (value) localStorage.setItem(pendingKey, 'yes');
 else localStorage.removeItem(pendingKey);
}

function approvedDownload({update=false}={}) {
 if (activation || (!update && location.pathname.startsWith('/entitled/'))) return activation;
 const modal = add(document.body, 'dialog');
 modal.className = 'access-download';
 modal.setAttribute('aria-label', update?'Update offline content':'Academic Hub activation');
 const mark = add(modal, 'img');
 mark.src = new URL('prism.svg', import.meta.url).href;
 mark.alt = '';
 const lock = document.createElementNS('http://www.w3.org/2000/svg','svg');
 lock.setAttribute('viewBox','0 0 24 24');
 lock.setAttribute('aria-hidden','true');
 lock.classList.add('access-lock-mark');
 const shackle = document.createElementNS(lock.namespaceURI,'path');
 shackle.setAttribute('d','M7 11V8a5 5 0 0 1 10 0v3');
 const body = document.createElementNS(lock.namespaceURI,'rect');
 for(const [key,value] of Object.entries({x:4,y:11,width:16,height:10,rx:2})) body.setAttribute(key,String(value));
 lock.append(shackle,body);
 modal.append(lock);
 add(modal, 'h2', update?'Update offline content':'Access approved');
 const status = add(modal, 'p', 'Preparing the download…');
 status.setAttribute('role', 'status');
 const progress = add(modal, 'progress');
 progress.setAttribute('aria-label', 'Academic content download');
 progress.max = 100;
 const bytes = add(modal, 'small');
 const actions = add(modal, 'div');
 modal.addEventListener('cancel', event => event.preventDefault());
 modal.showModal();
 const labels = {
  downloading:'Downloading academic content', verifying:'Verifying content',
  preparing:'Preparing offline resources', ready:'Ready for offline learning'
 };
 const megabytes = value => (value / 1000000).toFixed(1) + ' MB';

 async function install() {
  actions.replaceChildren();
  status.textContent = 'Preparing the download…';
  progress.removeAttribute('value');
  try {
   await call('download', {}, (phase, received, total) => {
    if (!labels[phase] || !Number.isFinite(received) || !(total > 0)) return;
    const percent = Math.floor(100 * Math.max(0, Math.min(received, total)) / total);
    status.textContent = labels[phase];
    progress.value = percent;
    bytes.textContent = percent + '% · ' + megabytes(received) + ' of ' + megabytes(total);
   });
   status.textContent = labels.ready;
   progress.value = 100;
   rememberPending(false);
   lock.classList.add('is-open');
   if (!matchMedia('(prefers-reduced-motion: reduce)').matches && mark.animate) {
    await mark.animate([
     {transform:'scale(.88) rotate(-10deg)', filter:'drop-shadow(0 0 0 transparent)'},
     {transform:'scale(1.17) rotate(0deg)', filter:'drop-shadow(0 0 24px #d8af4b)'},
     {transform:'scale(1)', filter:'drop-shadow(0 0 8px #d8af4b)'}
    ], {duration:650,easing:'ease-out'}).finished;
   }
   await call('openFull');
  } catch (error) {
   status.textContent = 'Download paused. ' + error.message;
   action(actions, 'Resume download', () => { activation = install(); });
   action(actions, update?'Back to Academic Hub':'Return to preview', () => { activation = null; modal.close(); modal.remove(); });
  }
 }
 activation = install();
 return activation;
}

export function watchApproval() {
 if (!globalThis.AcademicAccess?.configured?.()) return;
 let delay = 12000, timer, checking = false, lastCheck = 0;
 const schedule = () => {
  clearTimeout(timer);
  if (localStorage.getItem(pendingKey) && !document.hidden) timer = setTimeout(check, delay);
 };
 async function check() {
  if (checking || activation || document.hidden || (!sessionHint && globalThis.AcademicAccess?.hasSession?.() === false)) return;
  if (!sessionHint && globalThis.AcademicAccess?.hasSession === undefined && !localStorage.getItem(pendingKey)) return;
  if (Date.now() - lastCheck < 1000) return;
  checking = true;
  lastCheck = Date.now();
  try {
   const {status} = await call('status');
   if (status === 'approved') void approvedDownload();
   if (status === 'pending') rememberPending(true);
   if (status === 'rejected' || status === 'revoked') rememberPending(false);
   window.dispatchEvent(new CustomEvent('academic:access-status', {detail:status}));
  } catch {
   // Keep the request pending while the connection is unavailable.
  } finally {
   checking = false;
   delay = Math.min(120000, delay * 2);
   schedule();
  }
 }
 document.addEventListener('visibilitychange', () => { void check(); schedule(); });
 window.addEventListener('focus', () => void check());
 window.addEventListener('academic:request-submitted', () => { delay = 12000; schedule(); });
 globalThis.__academicRestoreSession = () => {sessionHint = true;void check();};
 void check();
}

export function accessPanel(container, {master = false, name = ''} = {}) {
 const root = add(container, 'section');
 root.className = 'access-panel';
 if (master) add(root, 'h2', 'Harshit · Administrator');
 const introduction = add(root, 'p', master ? 'Sign in to manage access requests.'
  : 'Create an account or sign in to request full access from Harshit.');
 const form = add(root, 'form');
 const fullName = master ? null : field(form, 'Full name', {
  value:name, autocomplete:'name', maxLength:80, required:true
 });
 const email = field(form, master ? 'Email' : 'Email address', {
  type:'email', autocomplete:'username', required:true, maxLength:254, autocapitalize:'none'
 });
 const passwordLabel = add(form, 'label');
 const passwordText = add(passwordLabel, 'span', 'Account password');
 const password = Object.assign(add(passwordLabel, 'input'), {
  type:'password', autocomplete:'current-password', maxLength:128, required:true
 });
 const confirm = master ? null : field(form, 'Confirm your Academic Hub password', {
  type:'password', autocomplete:'new-password', maxLength:128
 });
 const passwordHelp = master ? null : add(form, 'small', 'Choose at least eight characters for your Academic Hub password. Keep your Gmail password private.');
 const submit = add(form, 'button', 'Sign in');
 submit.type = 'submit';
 const switchMode = master ? null : action(form, 'Create an account', () => setMode(!creating));
 const forgot = master ? null : action(form, 'Forgot password', () => {
  if (!email.reportValidity()) return;
  void run(async () => {
   await call('resetPassword', {email:email.value.trim()});
   message.textContent = 'If an account uses that address, check your inbox and Spam folder for a password reset link.';
  });
 });
 const message = add(root, 'p');
 message.setAttribute('role', 'status');
 const view = add(root, 'div');
 const accountActions = add(root, 'div');
 accountActions.hidden = true;
 let busy = false, creating = false;
 let selectedTab = 'pending';

 function setMode(create) {
  creating = create;
  password.value = '';
  password.autocomplete = create ? 'new-password' : 'current-password';
  password.minLength = create ? 8 : 0;
  passwordText.textContent = create ? 'Create an Academic Hub password' : 'Enter your existing Academic Hub password';
  submit.textContent = create ? 'Create account' : 'Sign in';
  if (!master) {
   fullName.parentElement.hidden = !create;
   fullName.disabled = !create;
   confirm.parentElement.hidden = !create;
   confirm.disabled = !create;
   confirm.required = create;
   confirm.value = '';
   confirm.setCustomValidity('');
   passwordHelp.hidden = !create;
   forgot.hidden = create;
   switchMode.textContent = create ? 'Already have an account? Sign in' : 'Create an account';
   introduction.textContent = create
    ? 'Use an email address you can verify. Your name and verified address are shared with Harshit when you request access.'
    : 'Create an account or sign in to request full access from Harshit.';
  }
  message.textContent = '';
 }
 if (!master) setMode(false);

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

 if (confirm) confirm.oninput = () => confirm.setCustomValidity('');
 if (confirm) password.oninput = () => confirm.setCustomValidity('');
 form.onsubmit = event => {
  event.preventDefault();
  if (creating && password.value !== confirm.value) {
   confirm.setCustomValidity('Enter the same password twice.');
   confirm.reportValidity();
   return;
  }
  void run(async () => {
   const create = creating, secret = password.value;
   password.value = '';
   if (confirm) confirm.value = '';
   if (create) {
    name = fullName.value.trim();
    if (!name) throw Error('Enter your full name.');
    localStorage.setItem('academic:display-name', name);
   }
   const result = await call(create ? 'signUp' : 'signIn', {email:email.value.trim(), password:secret});
   sessionHint = true;
   if (create) {
    showVerification(result.emailSent
     ? 'Verification email sent to ' + email.value.trim() + '.'
     : 'Your account was created. Tap Resend verification email to get your link.');
   } else {
    await refresh();
   }
  });
 };

 function showVerification(prompt) {
  if (!root.isConnected) return;
  form.hidden = true;
  introduction.hidden = true;
  accountActions.hidden = true;
  view.replaceChildren();
  message.textContent = prompt;
  add(view, 'p', 'Open the verification link, then return here and tap I’ve verified my email. Check Spam or Junk if the email is missing.');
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
  sessionHint = false;
  if (!master) rememberPending(false);
  view.replaceChildren();
  form.hidden = false;
  introduction.hidden = false;
  accountActions.hidden = true;
  if (!master) setMode(false);
  message.textContent = 'Signed out.';
 }
 action(accountActions, 'Refresh', () => run(refresh));
 action(accountActions, 'Sign out', () => run(signOut));

 function showApplicant(status) {
  if (!root.isConnected) return;
  view.replaceChildren();
  introduction.hidden = form.hidden = true;
  accountActions.hidden = false;
  if (status === 'approved') {
   message.textContent = 'Your account has full access.';
   if (location.pathname.startsWith('/entitled/')) {
    action(view, 'Update offline content', () => void approvedDownload({update:true}));
   } else void approvedDownload();
   return;
  }
  rememberPending(status === 'pending');
  if (status === 'pending') {
   message.textContent = 'Awaiting administrator approval';
   window.dispatchEvent(new Event('academic:request-submitted'));
   return;
  }
  if (status === 'rejected' || status === 'revoked') {
   message.textContent = status === 'rejected' ? 'Your access request was declined.' : 'Your access was revoked.';
   return;
  }
  message.textContent = 'Your email is verified.';
  const request = add(view, 'form');
  const applicant = field(request, 'Full name', {value:name, required:true,maxLength:80,autocomplete:'name'});
  add(request, 'button', 'Request full access').type = 'submit';
  request.onsubmit = event => {
   event.preventDefault();
   void run(async () => {
    await call('requestAccess', {name:applicant.value.trim()});
    showApplicant('pending');
   });
  };
  // Existing unredeemed invitations remain usable during the transition.
  const legacy = add(view, 'details');
  add(legacy, 'summary', 'Use an existing access code');
  const legacyForm = add(legacy, 'form');
  const assigned = field(legacyForm, 'Assigned name', {value:name, required:true,maxLength:80});
  const code = field(legacyForm, 'Access code', {required:true,maxLength:38,autocomplete:'off',spellcheck:false});
  add(legacyForm, 'button', 'Redeem existing code').type = 'submit';
  legacyForm.onsubmit = event => {
   event.preventDefault();
   void run(async () => {
    await call('redeem', {name:assigned.value.trim(),code:code.value.trim()});
    await refresh();
   });
  };
 }

 async function refresh() {
  if (!master) {
   const verification = await call('verification');
   if (!verification.verified) {
    showVerification('Verify your email to continue.');
    return;
   }
   const {status} = await call('status');
   showApplicant(status);
   return;
  }
  const {administrator} = await call('status');
  if (!root.isConnected) return;
  if (!administrator) {
   form.hidden = false;
   introduction.hidden = false;
   view.replaceChildren();
   accountActions.hidden = true;
   message.textContent = 'Sign in with Harshit’s verified administrator account.';
   return;
  }
  form.hidden = introduction.hidden = true;
  accountActions.hidden = false;
  await drawRequests();
 }

 async function decide(operation, row, input = {uid:row.uid}) {
  await call(operation, input);
  await drawRequests();
 }

 async function drawRequests() {
  const {requests, licenses} = await call('applications');
  if (!root.isConnected) return;
  view.replaceChildren();
  const active = licenses.filter(row => ['active','approved'].includes(row.state)).length;
  const reserved = licenses.filter(row => row.state === 'issued').length;
  message.textContent = active + ' / 40 active · ' + (40 - active - reserved) + ' available'
   + (reserved ? ' · ' + reserved + ' legacy reservations' : '');
  const tabs = add(view, 'nav');
  tabs.className = 'access-filters';
  tabs.setAttribute('aria-label','Request status');
  const list = add(view, 'div');
  const states = {pending:'Pending', approved:'Approved', rejected:'Rejected', revoked:'Revoked'};
  const switches = new Map();
  for (const [key, label] of Object.entries(states)) {
   const count = requests.filter(row => row.status === key).length;
   switches.set(key, action(tabs, label + ' (' + count + ')', () => {selectedTab = key; render();}));
  }
  function render() {
   list.replaceChildren();
   for (const [key, button] of switches) button.setAttribute('aria-pressed', String(key === selectedTab));
   const rows = requests.filter(row => row.status === selectedTab).sort((a,b) => b.requestedAt.localeCompare(a.requestedAt));
   if (!rows.length) add(list, 'p', 'No ' + selectedTab + ' requests.');
   for (const row of rows) {
    const entry = add(list, 'section');
    entry.className = 'access-request-row';
    add(entry, 'h3', row.name);
    add(entry, 'p', row.email);
    add(entry, 'small', 'Requested ' + new Date(row.requestedAt).toLocaleString());
    if (row.approvedAt) add(entry, 'small', 'Approved ' + new Date(row.approvedAt).toLocaleString());
    if (row.status === 'pending') {
     action(entry, 'Approve', () => run(() => decide('grant', row)));
     action(entry, 'Reject', () => run(() => decide('reject', row)));
    }
    if (row.status === 'approved') action(entry, 'Revoke access', () => run(() => decide('block', row)));
    if (row.status === 'revoked') action(entry, 'Restore access', () => run(() => decide('grant', row)));
   }
  }
  render();
  const legacy = licenses.filter(row => ['issued','active','revoked'].includes(row.state));
  if (!legacy.length) return;
  const group = add(view, 'details');
  add(group, 'summary', 'Existing code-based licenses (' + legacy.length + ')');
  for (const row of legacy) {
   const line = add(group, 'section');
   line.className = 'access-request-row';
   add(line, 'p', row.name + ' · ' + row.email);
   if (row.state === 'issued') action(line, 'Release reserved slot', () => run(() => decide('reset',row,{slot:row.slot})));
   if (row.state === 'active') action(line, 'Revoke access', () => run(() => decide('revoke',row,{slot:row.slot})));
   if (row.state === 'revoked') action(line, 'Restore access', () => run(() => decide('restore',row,{slot:row.slot})));
  }
 }

 if (globalThis.AcademicAccess?.configured?.()) {
  if (!master && localStorage.getItem(pendingKey)) showApplicant('pending');
  if (sessionHint || globalThis.AcademicAccess.hasSession?.() !== false) {
   if (globalThis.AcademicAccess.hasSession?.()) {
    form.hidden = true;
    message.textContent = 'Restoring your session…';
   }
   void run(async () => {
    try { await refresh(); }
    catch (error) {
     if (form.hidden && !master) accountActions.hidden = false;
     if (form.hidden && master) {
      accountActions.hidden = false;
      message.textContent = 'Could not load access requests. Check your connection and refresh.';
     }
     if (!globalThis.AcademicAccess.hasSession?.() || /^sign in (again|to continue)/i.test(error.message)) {
      form.hidden = false;
      accountActions.hidden = true;
      view.replaceChildren();
     }
     throw error;
    }
   });
  }
 }
 else message.textContent = 'Online access is unavailable in this build.';
 const onStatus = event => {
  if (!root.isConnected) { window.removeEventListener('academic:access-status',onStatus); return; }
  if (['approved','rejected','revoked'].includes(event.detail)) showApplicant(event.detail);
 };
 if (!master) window.addEventListener('academic:access-status',onStatus);
}

const replies=new Map();
let nextID=0;
globalThis.__academicAccessReply=(id,result)=>{
 const reply=replies.get(id);
 if(!reply)return;
 replies.delete(id);clearTimeout(reply.timeout);
 if(result?.error)reply.reject(Error(result.error));else reply.resolve(result);
};
function call(operation,payload={}){
 return new Promise((resolve,reject)=>{
  if(!globalThis.AcademicAccess?.send){reject(Error('Online access is unavailable in this build.'));return}
  const id=String(++nextID);
  const timeout=setTimeout(()=>{replies.delete(id);reject(Error('The access service did not respond.'))},operation==='download'?180000:30000);
  replies.set(id,{resolve,reject,timeout});
  globalThis.AcademicAccess.send(id,operation,JSON.stringify(payload));
 });
}
const statusLabels={'not-requested':'Not requested',pending:'Pending approval',approved:'Approved',denied:'Denied',revoked:'Access revoked'};
const labels={approve:'Approve',deny:'Deny',revoke:'Revoke access',restore:'Restore access'};
function add(parent,tag,text){
 const node=document.createElement(tag);if(text!==undefined)node.textContent=text;parent.append(node);return node;
}
function action(parent,label,fn){
 const b=add(parent,'button',label);b.type='button';b.onclick=fn;return b;
}
export function accessPanel(container,{master=false,name='',notice=null }={}){
 const root=add(container,'section');
 root.className='access-panel';
 if(master)add(root,'p','Harshit · Administrator sign-in');
 else add(root,'p','Sign in with a verified email to request full access. An administrator reviews each request.');
 const form=add(root,'form'),emailLabel=add(form,'label','Email'),email=add(emailLabel,'input');
 email.type='email';email.autocomplete='username';email.required=true;
 const passwordLabel=add(form,'label','Password'),password=add(passwordLabel,'input');
 password.type='password';password.autocomplete='current-password';password.minLength=8;password.required=true;
 const signIn=add(form,'button','Sign in');signIn.type='submit';
 const message=add(root,'p');message.setAttribute('role','status');
 const view=add(root,'div');
 let busy=false,currentState='pending',records=[],cursor=null;
 async function run(fn){
  if(busy)return;
  busy=true;root.setAttribute('aria-busy','true');
  try{await fn()}catch(error){message.textContent=error.message}
  finally{root.removeAttribute('aria-busy');busy=false}
 }
 form.onsubmit=ev=>{
  ev.preventDefault();
  const secret=password.value;password.value='';
  run(async()=>{await call('signIn',{email:email.value,password:secret});await refresh()});
 };
 if(!master)action(form,'Create account',()=>{
  if(!form.reportValidity())return;
  const secret=password.value;password.value='';
  run(async()=>{
   await call('signUp',{email:email.value,password:secret});
   message.textContent='A verification email was sent. Verify your address, then sign in.';
  });
 });
 action(root,'Check status',()=>run(refresh));
 action(root,'Sign out',()=>run(async()=>{
  await call('signOut');view.replaceChildren();form.hidden=false;message.textContent='Signed out.';
 }));
 async function refresh(){
  const status=await call('status');
  if(!root.isConnected)return;
  form.hidden=true;view.replaceChildren();
  if(master){
   if(!status.administrator){form.hidden=false;message.textContent='This account has no administrator access.';return}
   message.textContent='Signed in as Harshit.';
   if(globalThis.AcademicAccess?.notificationsConfigured?.())action(view,'Enable access notifications',()=>globalThis.AcademicAccess.enableNotifications());
   if(notice?.uid){
    const focused=await call('requestDetail',{uid:notice.uid});
    const card=add(view,'article');
    add(card,'strong',focused.name);
    add(card,'p',statusLabels[focused.status]+' · '+focused.platform);
    if(focused.status==='pending'&&['approve','deny'].includes(notice.decision)){
     action(card,'Confirm '+labels[notice.decision].toLowerCase(),()=>run(async()=>{
      await call('decision',{uid:focused.uid,decision:notice.decision});notice=null;await refresh();
     }));
    }
   }
   const toolbar=add(view,'div');
   for(const state of ['pending','approved','denied','revoked']){
    const filter=action(toolbar,statusLabels[state],()=>run(async()=>{currentState=state;records=[];cursor=null;await loadRequests(list,search,more)}));
    filter.dataset.state=state;
   }
   const search=add(view,'input');search.type='search';search.placeholder='Filter loaded names';search.setAttribute('aria-label','Search requests');
   const list=add(view,'div');
   const more=action(view,'Load more requests',()=>run(()=>loadRequests(list,search,more)));
   search.oninput=()=>drawRequests(list,search.value);
   records=[];cursor=null;await loadRequests(list,search,more);
   return;
  }
  message.textContent=statusLabels[status.status]??'Not requested';
  if(globalThis.AcademicAccess?.notificationsConfigured?.())action(view,'Enable access notifications',()=>globalThis.AcademicAccess.enableNotifications());
  if(status.status==='approved'&&globalThis.AcademicAccess?.edition?.()==='shareable'){
   action(view,'Download full app content',()=>run(async()=>{message.textContent='Downloading course content…';await call('download')}));
  }
  if(['not-requested','denied'].includes(status.status)){
   action(view,'Request full access',()=>run(async()=>{
    const platform=globalThis.AcademicAccess.platform?.()??'Android';
    await call('request',{name,platform});await refresh();
   }));
  }
 }
 async function loadRequests(list,search,more){
  const result=await call('requests',{status:currentState,cursor});
  records.push(...result.records);cursor=result.next;
  for(const filter of view.querySelectorAll('[data-state]'))filter.setAttribute('aria-pressed',String(filter.dataset.state===currentState));
  drawRequests(list,search.value);more.hidden=!cursor;
 }
 function drawRequests(list,query){
  list.replaceChildren();
  const visible=records.filter(item=>(item.name+' '+item.uid).toLowerCase().includes(query.trim().toLowerCase()));
  if(!visible.length){add(list,'p','No matching requests.');return}
  for(const item of visible){
   const row=add(list,'article');
   add(row,'strong',item.name);
   add(row,'p',item.platform+' · '+new Date(item.submittedAt).toLocaleString());
   add(row,'small',item.uid);
   const decisions={pending:['approve','deny'],approved:['revoke'],revoked:['restore']}[item.status]??[];
   for(const decision of decisions)action(row,labels[decision],()=>run(async()=>{
    await call('decision',{uid:item.uid,decision});await refresh();
   }));
  }
 }
 if(globalThis.AcademicAccess?.configured?.())void run(async()=>{
  try{await refresh()}catch{message.textContent='Sign in to continue.'}
 });
 else message.textContent='Online access is unavailable in this build.';
}

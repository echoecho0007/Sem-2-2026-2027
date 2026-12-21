const {app,BrowserWindow,protocol,net,session}=require('electron');const {resolve,sep}=require('node:path');const {pathToFileURL}=require('node:url');
protocol.registerSchemesAsPrivileged([{scheme:'academic',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}]);
app.whenReady().then(async()=>{
 const root=resolve(app.getAppPath(),'browser-stage');
 protocol.handle('academic',request=>{const u=new URL(request.url);if(u.hostname!=='app')return new Response('Forbidden',{status:403});let file;try{file=resolve(root,'.'+decodeURIComponent(u.pathname))}catch{return new Response('Invalid path',{status:400})}if(!file.startsWith(root+sep))return new Response('Forbidden',{status:403});return net.fetch(pathToFileURL(file).href)});
 session.defaultSession.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*']},(details,callback)=>callback({cancel:true}));
 const win=new BrowserWindow({width:1300,height:900,minWidth:380,minHeight:600,title:'Academic Hub',backgroundColor:'#0C1021',webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,webSecurity:true}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',(event,url)=>{if(!url.startsWith('academic://app/'))event.preventDefault()});await win.loadURL('academic://app/index.html');
});app.on('window-all-closed',()=>app.quit());
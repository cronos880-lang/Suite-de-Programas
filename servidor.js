'use strict';
// Suite de Programas — B V0.3.4 (lanzador portable). Sin dependencias npm.
// Servicio HTTP exclusivamente en 127.0.0.1. No abre ni modifica proyectos.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {spawn} = require('node:child_process');

const ROOT = __dirname;
const STATIC = path.join(ROOT, 'Interfaz');
const CONFIG_DIR = path.join(ROOT, 'Configuracion');
const CONFIG_PATH = path.join(CONFIG_DIR, 'programas.json');
const HOST = '127.0.0.1';
const TOKEN = crypto.randomBytes(32).toString('hex');
const IS_WINDOWS = process.platform === 'win32';
const EXTENSIONS = new Set(['.exe','.bat','.cmd','.lnk','.py','.html','.htm']);
const CATALOG = Object.freeze([
  {id:'visor',       nombre:'Visualizador STL → STEP', version:'V4.0 en Suite · R18 referencia', tipo:'CAD 3D',       descripcion:'Inspección, conversión y reconstrucción de geometrías STL y STEP.', icono:'⬡', tono:'violet'},
  {id:'vector',      nombre:'Vectorizador',            version:'V2.6',                              tipo:'CAD 2D',       descripcion:'Fotografías, correcciones de medidas y exportación DXF.', icono:'◇', tono:'blue'},
  {id:'rc',          nombre:'RC Bodywork',             version:'V1.12.1 · En desarrollo',          tipo:'CARROCERÍAS RC',descripcion:'Modelado y desarrollo de carrocerías de radiocontrol.',icono:'◈', tono:'orange'},
  {id:'conta',       nombre:'Contabilidad Casa',       version:'V0.3.11 independiente',            tipo:'GESTIÓN',      descripcion:'Ingresos, gastos y seguimiento de la contabilidad.', icono:'▤', tono:'mint'},
  {id:'recambios',   nombre:'Recambios',               version:'V0.2.6',                            tipo:'CATÁLOGO RC', descripcion:'Catálogo de piezas, fotografías y referencias.', icono:'▦', tono:'pink'},
  {id:'electrical',  nombre:'Electrical Work',         version:'V0.38.3 · Compacto V0.4 en pruebas',tipo:'ESQUEMAS',     descripcion:'Diseño de planos y esquemas eléctricos.', icono:'⌁', tono:'yellow'},
  {id:'iconos',      nombre:'Iconos',                  version:'V0.1.5 · Oficial',                   tipo:'UTILIDADES',   descripcion:'Convierte imágenes PNG, JPG y WebP a iconos ICO multirresolución.', icono:'▣', tono:'blue'},
]);
const KNOWN = new Set(CATALOG.map(a=>a.id));
const lastLaunches = {};

function readConfig() {
  try {
    const parsed = JSON.parse(fs.readFileSync(CONFIG_PATH,'utf8'));
    const paths = parsed && typeof parsed === 'object' ? parsed.programas : null;
    const result = {};
    for (const id of KNOWN) result[id] = typeof paths?.[id] === 'string' ? paths[id] : '';
    return result;
  } catch(e) {
    if (e.code === 'ENOENT') return Object.fromEntries([...KNOWN].map(id=>[id,'']));
    throw new Error('Configuración dañada o ilegible: '+e.message);
  }
}
function writeConfig(config) {
  fs.mkdirSync(CONFIG_DIR, {recursive:true});
  const target = {version:1, programas:{}};
  for(const id of KNOWN) target.programas[id] = config[id] || '';
  const tmp = path.join(CONFIG_DIR,'.programas-'+process.pid+'.tmp');
  fs.writeFileSync(tmp,JSON.stringify(target,null,2)+'\n',{encoding:'utf8',mode:0o600});
  try {fs.renameSync(tmp,CONFIG_PATH)} catch(e) {try {fs.unlinkSync(tmp)} catch(_){}; throw e;}
}
function normalizePath(raw) {
  if (typeof raw !== 'string' || raw.length > 1400) throw new Error('Introduce una ruta válida.');
  const clean=raw.trim().replace(/^"(.*)"$/,'$1').trim();
  if(!clean || /[\r\n\x00-\x1f]/.test(clean)) throw new Error('La ruta está vacía o contiene caracteres no permitidos.');
  if(!IS_WINDOWS && !process.env.SUITE_TEST_ALLOW_POSIX) throw new Error('La configuración de rutas requiere Windows.');
  const absolute=path.resolve(clean);
  if(!EXTENSIONS.has(path.extname(absolute).toLowerCase())) throw new Error('Selecciona un archivo .exe, .bat, .cmd, .lnk, .py o .html.');
  let stat;
  try {stat=fs.statSync(absolute)} catch(_) {throw new Error('El archivo no existe. Comprueba su ruta.');}
  if(!stat.isFile())throw new Error('La ruta debe apuntar a un archivo, no a una carpeta.');
  return absolute;
}
function status() {
  const config=readConfig();
  return CATALOG.map(app=>{
    let exists=false;
    if(config[app.id]) {try {exists=fs.statSync(config[app.id]).isFile()}catch(_){}}
    return {...app,ruta:config[app.id],configurado:!!config[app.id],encontrado:exists,ultimoLanzamiento:lastLaunches[app.id]||null};
  });
}
function powershellLaunch(filepath) {
  // V0.3.4: nunca minimizar la Suite. Si la ventana del programa se pone
  // delante, el navegador queda inmediatamente detrás y reaparece al cerrarlo.
  // La ruta validada se pasa por una variable de entorno, sin interpolación.
  const script=`
$ErrorActionPreference = 'Stop'
$p = $env:SUITE_PROGRAM_PATH
$wd = Split-Path -Parent $p
$ext = [System.IO.Path]::GetExtension($p).ToLowerInvariant()

try {
  Add-Type -TypeDefinition @'
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class SuiteWindow {
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll", CharSet=CharSet.Unicode)]
    public static extern int GetWindowText(IntPtr hWnd, StringBuilder text, int count);
    [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr hWnd);
    [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
    [DllImport("user32.dll")] public static extern bool ShowWindowAsync(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll", SetLastError=true)]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter,
        int x, int y, int cx, int cy, uint uFlags);
}
'@ -ErrorAction Stop
  $nativeReady = $true
} catch { $nativeReady = $false }

function Get-WindowTitle([IntPtr] $handle) {
  if ($handle -eq [IntPtr]::Zero -or -not [SuiteWindow]::IsWindow($handle)) { return '' }
  $title = New-Object System.Text.StringBuilder 512
  [void][SuiteWindow]::GetWindowText($handle, $title, $title.Capacity)
  return $title.ToString()
}
function Is-SuiteWindow([IntPtr] $handle) {
  $title = Get-WindowTitle $handle
  return $title.Contains('Suite de Programas') -and $title.Contains('Ventanas independientes')
}

# Captura la ventana del menú. No cambia otras ventanas de Windows.
$suiteWindow = [IntPtr]::Zero
$fromSuite = $false
if ($nativeReady) {
  try {
    $suiteWindow = [SuiteWindow]::GetForegroundWindow()
    $fromSuite = Is-SuiteWindow $suiteWindow
  } catch { $fromSuite = $false }
}
$launched = $null
switch ($ext) {
  '.bat' { Start-Process -FilePath $env:ComSpec -ArgumentList ('/d /c ""' + $p + '""') -WorkingDirectory $wd -WindowStyle Maximized; break }
  '.cmd' { Start-Process -FilePath $env:ComSpec -ArgumentList ('/d /c ""' + $p + '""') -WorkingDirectory $wd -WindowStyle Maximized; break }
  '.py' {
    $py = Get-Command py.exe -ErrorAction SilentlyContinue
    if ($py) { Start-Process -FilePath $py.Source -ArgumentList ('-3 "' + $p + '"') -WorkingDirectory $wd -WindowStyle Maximized }
    else { $python = Get-Command python.exe -ErrorAction Stop; Start-Process -FilePath $python.Source -ArgumentList ('"' + $p + '"') -WorkingDirectory $wd -WindowStyle Maximized }
    break
  }
  default { $launched = Start-Process -FilePath $p -WorkingDirectory $wd -WindowStyle Maximized -PassThru; break }
}

# Los HTML pueden abrirse como pestañas del mismo navegador.
if ($nativeReady -and $fromSuite -and $ext -notin @('.html','.htm')) {
  try {
    $targetWindow = [IntPtr]::Zero
    for ($i=0; $i -lt 25; $i++) {
      # Los .exe con ventana propia tienen preferencia sobre ventanas de terceros.
      if ($ext -eq '.exe' -and $null -ne $launched) {
        try {
          $launched.Refresh()
          if ($launched.MainWindowHandle -ne [IntPtr]::Zero) {
            $targetWindow = $launched.MainWindowHandle
            break
          }
        } catch { }
      }
      $foreground = [SuiteWindow]::GetForegroundWindow()
      if ($foreground -ne [IntPtr]::Zero -and $foreground -ne $suiteWindow -and
          [SuiteWindow]::IsWindowVisible($foreground)) {
        $targetWindow = $foreground
        break
      }
      Start-Sleep -Milliseconds 160
    }
    $flags = [uint32](0x0001 -bor 0x0002 -bor 0x0010) # NOSIZE, NOMOVE, NOACTIVATE
    if ($targetWindow -ne [IntPtr]::Zero -and [SuiteWindow]::IsWindow($targetWindow)) {
      # Colocar menú INMEDIATAMENTE DEBAJO de la ventana abierta; sin minimizar.
      [void][SuiteWindow]::ShowWindowAsync($targetWindow, 3) # SW_MAXIMIZE
      [void][SuiteWindow]::SetWindowPos($suiteWindow, $targetWindow, 0,0,0,0,$flags)
      [void][SuiteWindow]::SetForegroundWindow($targetWindow)
    } elseif ([SuiteWindow]::IsWindow($suiteWindow) -and
              [SuiteWindow]::GetForegroundWindow() -eq $suiteWindow) {
      # Si el programa arranca oculto y no se detecta su ventana, bajar la Suite
      # en el orden de ventanas, pero NO minimizarla (se podrá volver al cerrar).
      [void][SuiteWindow]::SetWindowPos($suiteWindow, [IntPtr]::new(1), 0,0,0,0,$flags) # HWND_BOTTOM
    }
  } catch { } # Un error de foco jamás debe impedir ejecutar el programa.
}
`;
  const encoded=Buffer.from(script,'utf16le').toString('base64');
  return new Promise((resolve,reject)=>{
    const child=spawn('powershell.exe',['-NoProfile','-NonInteractive','-EncodedCommand',encoded],{
      env:{...process.env,SUITE_PROGRAM_PATH:filepath},cwd:path.dirname(filepath),windowsHide:true,stdio:['ignore','pipe','pipe']
    });
    let stderr='';
    child.stderr.on('data',d=>stderr+=(d.toString().slice(0,3000)));
    child.on('error',reject);
    child.on('close',code=>code===0?resolve():reject(new Error((stderr||'Error iniciando el programa.').trim().slice(0,700))));
  });
}
function send(res,code,data,type='application/json; charset=utf-8') {
  const bytes=Buffer.isBuffer(data)?data:Buffer.from(typeof data==='string'?data:JSON.stringify(data));
  res.writeHead(code,{
    'Content-Type':type, 'Content-Length':bytes.length,'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
    'X-Frame-Options':'DENY',
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'"
  });
  res.end(bytes);
}
function respond(res,code,message) {send(res,code,{error:message});}
// Explorador integrado: no invoca diálogos externos ni inicia procesos.
// Todas las lecturas son bajo solicitud explícita del usuario, desde localhost.
function existingDirectory(p) {
  if (typeof p !== 'string' || p.length > 1800 || /[\r\n\x00-\x1f]/.test(p)) throw new Error('La ruta de carpeta no es válida.');
  if (IS_WINDOWS && (p.startsWith('\\\\') || !path.win32.isAbsolute(p))) throw new Error('Elige una carpeta local de Windows.');
  if (!IS_WINDOWS && (!process.env.SUITE_TEST_ALLOW_POSIX || !path.isAbsolute(p))) throw new Error('El explorador requiere Windows.');
  let stat;
  try { stat=fs.statSync(p) } catch(e) { throw new Error('No se puede acceder a esa carpeta. '+(e.code||'')); }
  if (!stat.isDirectory()) throw new Error('La ruta no corresponde a una carpeta.');
  return path.resolve(p);
}
function pickerShortcuts() {
  const u=process.env.USERPROFILE || process.env.HOME || ROOT;
  const candidates=[
    {nombre:'Inicio',ruta:u},
    {nombre:'Escritorio',ruta:path.join(u,'Desktop')},
    {nombre:'Descargas',ruta:path.join(u,'Downloads')},
    {nombre:'Documentos',ruta:path.join(u,'Documents')},
    {nombre:'Programas',ruta:process.env.ProgramFiles},
    {nombre:'Programas (x86)',ruta:process.env['ProgramFiles(x86)']},
    {nombre:'AppData local',ruta:process.env.LOCALAPPDATA},
    {nombre:'Disco C:',ruta:IS_WINDOWS?'C:\\':null},
    {nombre:'Disco D:',ruta:IS_WINDOWS?'D:\\':null},
  ];
  const seen=new Set();
  return candidates.filter(a=>{
    if(!a.ruta || seen.has(a.ruta.toLowerCase())) return false;
    seen.add(a.ruta.toLowerCase());
    try {return fs.statSync(a.ruta).isDirectory()} catch(_) {return false}
  });
}
function browseDirectory(id, requested) {
  if (!IS_WINDOWS && !process.env.SUITE_TEST_ALLOW_POSIX) throw new Error('El explorador requiere Windows.');
  const current=readConfig()[id];
  const initial=current && fs.existsSync(current)?path.dirname(current):
    process.env.USERPROFILE || process.env.HOME || ROOT;
  const dir=existingDirectory(requested ?? initial);
  let files;
  try {files=fs.readdirSync(dir,{withFileTypes:true})}
  catch(e){throw new Error('No se puede leer esta carpeta. '+(e.code||''))}
  let entries=files.filter(f=>!f.isSymbolicLink() && (f.isDirectory() || (f.isFile() && EXTENSIONS.has(path.extname(f.name).toLowerCase()))))
    .map(f=>({nombre:f.name,ruta:path.join(dir,f.name),tipo:f.isDirectory()?'carpeta':'archivo'}));
  entries.sort((a,b)=>a.tipo===b.tipo?a.nombre.localeCompare(b.nombre,'es',{numeric:true,sensitivity:'base'}):a.tipo==='carpeta'?-1:1);
  const total=entries.length;
  entries=entries.slice(0,1500);
  const parent=path.dirname(dir);
  return {carpeta:dir,superior:parent===dir?null:parent,elementos:entries,total,recortado:total>entries.length,accesos:pickerShortcuts()};
}
let port;
const server = http.createServer(async(req,res)=>{
  if(req.headers.host!==HOST+':'+port) return respond(res,403,'Host no permitido.');
  const url=new URL(req.url,'http://'+HOST+':'+port);
  if(req.method==='GET') {
    if(url.pathname==='/api/apps') {try{return send(res,200,{programas:status()})}catch(e){return respond(res,500,e.message)}}
    const files={'/':['index.html','text/html; charset=utf-8'],'/index.html':['index.html','text/html; charset=utf-8'], '/app.js':['app.js','application/javascript; charset=utf-8'], '/styles.css':['styles.css','text/css; charset=utf-8']};
    if(!Object.hasOwn(files,url.pathname))return respond(res,404,'No encontrado.');
    const [name,type]=files[url.pathname];
    try {let data=fs.readFileSync(path.join(STATIC,name));if(name==='index.html')data=Buffer.from(data.toString('utf8').replaceAll('__TOKEN__',TOKEN));return send(res,200,data,type)}
    catch(e){return respond(res,500,'Falta la interfaz: '+name)}
  }
  if(req.method!=='POST')return respond(res,405,'Método no permitido.');
  if(req.headers.origin!=='http://'+HOST+':'+port || req.headers['x-suite-token']!==TOKEN)return respond(res,403,'Acceso denegado.');
  if(!['/api/guardar','/api/desvincular','/api/abrir','/api/salir','/api/explorar'].includes(url.pathname))return respond(res,404,'Ruta desconocida.');
  let raw='';
  try {
    for await (const chunk of req) {raw+=chunk.toString('utf8');if(raw.length>10000)throw new Error('Solicitud demasiado grande.')}
    const payload=JSON.parse(raw||'{}');
    if(url.pathname==='/api/salir') {
      send(res,200,{ok:true});setTimeout(()=>server.close(),100);return;
    }
    const id=payload?.id;
    if(typeof id!=='string'||!KNOWN.has(id))return respond(res,400,'Programa desconocido.');
    if(url.pathname==='/api/explorar') {
      const folder=typeof payload.ruta==='string' ? payload.ruta : undefined;
      return send(res,200,browseDirectory(id,folder));
    }
    if(url.pathname==='/api/guardar') {
      const dest=normalizePath(payload.ruta);
      const cfg=readConfig();cfg[id]=dest;writeConfig(cfg);
      return send(res,200,{ok:true,ruta:dest});
    }
    if(url.pathname==='/api/desvincular') {
      const cfg=readConfig();cfg[id]='';writeConfig(cfg);delete lastLaunches[id];
      return send(res,200,{ok:true});
    }
    if(!IS_WINDOWS)return respond(res,501,'El lanzamiento real funciona en Windows.');
    const filepath=readConfig()[id];
    if(!filepath)return respond(res,400,'Primero vincula la aplicación.');
    const target=normalizePath(filepath);
    await powershellLaunch(target);
    lastLaunches[id]=new Date().toISOString();
    return send(res,200,{ok:true,ultimoLanzamiento:lastLaunches[id]});
  } catch(e){return respond(res,400,e.message||'Error desconocido.');}
});
server.listen(0,HOST,()=>{
  port=server.address().port;
  const url='http://'+HOST+':'+port+'/';
  console.log('\nSUITE DE PROGRAMAS — OPCIÓN B V0.3.4');
  console.log('Menú: '+url);
  console.log('Ninguna herramienta se inicia hasta pulsar Abrir.');
  console.log('Al salir del menú, los programas independientes permanecen abiertos.');
  if(!process.env.SUITE_NO_BROWSER && IS_WINDOWS) {
    const ps='Start-Process -FilePath $env:SUITE_LOCAL_URL';
    const encoded=Buffer.from(ps,'utf16le').toString('base64');
    const child=spawn('powershell.exe',['-NoProfile','-NonInteractive','-EncodedCommand',encoded],{windowsHide:true,env:{...process.env,SUITE_LOCAL_URL:url},stdio:'ignore'});
    child.on('error',e=>console.error('No se pudo abrir el navegador automáticamente:',e.message));
  }
});
server.on('error',e=>{console.error('Error al iniciar:',e.message);process.exitCode=1});
process.on('SIGINT',()=>server.close());

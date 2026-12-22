import subprocess,os,re,time,urllib.request,urllib.error,json,shutil,tempfile,pathlib
SOURCE=pathlib.Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='suite_b_test_') as tmp:
  root=pathlib.Path(tmp)/'Suite'
  shutil.copytree(SOURCE,root)
  env={**os.environ,'SUITE_NO_BROWSER':'1','SUITE_TEST_ALLOW_POSIX':'1'}
  p=subprocess.Popen(['node',str(root/'servidor.js')],cwd=root,stdout=subprocess.PIPE,stderr=subprocess.PIPE,env=env,text=True,bufsize=1)
  try:
    line=''; port=None
    deadline=time.monotonic()+8
    while time.monotonic()<deadline:
      line=p.stdout.readline()
      m=re.search(r'http://127\.0\.0\.1:(\d+)/',line)
      if m: port=int(m.group(1));break
    assert port, f'No port: {line}'
    url=f'http://127.0.0.1:{port}'
    def get(path='/',headers=None):
      try:
        with urllib.request.urlopen(urllib.request.Request(url+path,headers=headers or {}),timeout=4) as r:
          return r.status,r.read().decode('utf-8'),r.headers
      except urllib.error.HTTPError as e:return e.code,e.read().decode('utf-8'),e.headers
    def post(path,data,token=None,origin=None):
      hd={'Content-Type':'application/json'}
      if token:hd['X-Suite-Token']=token
      if origin:hd['Origin']=origin
      body=json.dumps(data).encode()
      return get_post(path,hd,body)
    def get_post(path,hd,body):
      try:
        with urllib.request.urlopen(urllib.request.Request(url+path,headers=hd,data=body),timeout=4) as r:
          return r.status,r.read().decode('utf-8'),r.headers
      except urllib.error.HTTPError as e:return e.code,e.read().decode('utf-8'),e.headers
    st,html,h=get()
    assert st==200 and 'Suite de Programas' in html and '__TOKEN__' not in html
    token=re.search(r'<meta name="suite-token" content="([0-9a-f]{64})"',html).group(1)
    st,a,h=get('/api/apps')
    apps=json.loads(a)['programas']; assert len(apps)==7 and [x['id'] for x in apps][-1]=='iconos'
    assert all(not x['configurado'] and not x['ultimoLanzamiento'] for x in apps)
    assert get('/unknown')[0]==404
    assert get('/app.js')[0]==200 and get('/styles.css')[0]==200
    assert get('/api/apps',headers={'Host':'evil.example.com'})[0]==403
    assert post('/api/guardar',{'id':'vector','ruta':'foo.exe'},token,None)[0]==403
    assert post('/api/guardar',{'id':'vector','ruta':'foo.exe'},None,url)[0]==403
    assert post('/api/guardar',{'id':'bogus','ruta':'foo.exe'},token,url)[0]==400
    assert post('/api/guardar',{'id':'vector','ruta':'/no/such.exe'},token,url)[0]==400
    tstfile=root/'dummy.bat'; tstfile.write_text('echo hi\n',encoding='utf8')
    st,s,_=post('/api/guardar',{'id':'vector','ruta':str(tstfile)},token,url)
    assert st==200,s
    config=root/'Configuracion/programas.json'
    assert json.loads(config.read_text())['programas']['vector']==str(tstfile)
    st,s,_=post('/api/abrir',{'id':'vector'},token,url)
    assert st==501,s
    assert tstfile.exists() and tstfile.read_text()=='echo hi\n'
    st,s,_=post('/api/explorar',{'id':'vector','ruta':str(root)},token,url)
    assert st==200 and json.loads(s)['carpeta']==str(root)
    st,s,_=post('/api/desvincular',{'id':'vector'},token,url)
    assert st==200 and json.loads(config.read_text())['programas']['vector']==''
    st,s,_=post('/api/salir',{},token,url)
    assert st==200
    p.wait(timeout=6)
    print('OK 16 comprobaciones: integridad HTTP/UI, 7 módulos, inicio diferido, seguridad Host/origen/token, validación de rutas, guardar/desvincular, explorador, no ejecución fuera Windows, salir')
  finally:
    if p.poll() is None:p.terminate()

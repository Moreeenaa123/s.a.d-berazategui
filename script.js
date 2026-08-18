    // ─── ROLE SELECTION ───
    function selectRole(r){
        document.getElementById('roleSelector').classList.add('hidden');
        document.getElementById(r==='admin'?'adminSystem':r==='secretario'?'secretarioSystem':'usuarioSystem').classList.remove('hidden');
        window.scrollTo(0,0);
    }
    function backToSelector(){
        ['adminSystem','secretarioSystem','usuarioSystem'].forEach(id=>document.getElementById(id).classList.add('hidden'));
        document.getElementById('roleSelector').classList.remove('hidden');
        window.scrollTo(0,0);
    }

    // ─── NAVBAR SCROLL ───
    (function(){
        var nav=document.querySelector('.lp-nav');
        if(!nav) return;
        window.addEventListener('scroll',function(){
            if(window.scrollY>40) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        });
        document.querySelectorAll('.lp-nav-link').forEach(function(link){
            link.addEventListener('click',function(e){
                var href=this.getAttribute('href');
                if(href&&href.startsWith('#')){
                    e.preventDefault();
                    var target=document.querySelector(href);
                    if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
                }
            });
        });
    })();

    // ─── LOGINS ───
    function loginAdmin(){
        const u=document.getElementById('adminUser').value, p=document.getElementById('adminPass').value;
        if(u&&p){
            document.getElementById('adminLogin').classList.add('hidden');
            document.getElementById('adminDashboard').classList.remove('hidden');
            animateCounters(document.getElementById('adminDashboard'));
            animateChartBars(document.getElementById('adminDashboard'));
            toast('👋 Bienvenido/a al panel de administración');
        }
        else alert('Ingresá usuario y contraseña');
    }
    function loginSecretario(){
        const u=document.getElementById('secUser').value, p=document.getElementById('secPass').value;
        if(u&&p){
            document.getElementById('secLogin').classList.add('hidden');
            document.getElementById('secDashboard').classList.remove('hidden');
            document.getElementById('welcomeSec').innerHTML=`Bienvenida, <strong>${u}</strong>`;
            document.getElementById('sidebarSecName').textContent=u;
            animateCounters(document.getElementById('secDashboard'));
            animateChartBars(document.getElementById('secDashboard'));
            toast(`👋 Bienvenida, ${u}`);
        } else alert('Ingresá usuario y contraseña');
    }
    function loginUsuarioFinal(){
        const u=document.getElementById('userFinalUser').value, p=document.getElementById('userFinalPass').value;
        if(u&&p){
            document.getElementById('userLogin').classList.add('hidden');
            document.getElementById('userDashboard').classList.remove('hidden');
            document.getElementById('welcomeUser').innerHTML=`Bienvenido/a, <strong>${u}</strong>`;
            document.getElementById('sidebarUserName').textContent=u;
            document.getElementById('legajoUserName').textContent=u;
            animateCounters(document.getElementById('userDashboard'));
            animateChartBars(document.getElementById('userDashboard'));
            toast(`👋 Bienvenido/a, ${u}`);
        } else alert('Ingresá usuario y contraseña');
    }

    // ─── LOGOUT ───
    function logoutAll(){
        ['adminDashboard','secDashboard','userDashboard'].forEach(id=>document.getElementById(id).classList.add('hidden'));
        ['adminLogin','secLogin','userLogin'].forEach(id=>document.getElementById(id).classList.remove('hidden'));
        backToSelector();
        ['adminUser','adminPass','secUser','secPass','userFinalUser','userFinalPass'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
    }

    // ─── NAV HELPERS ───
    function switchPage(prefix, page, clickedItem, navItems){
        document.querySelectorAll(navItems).forEach(n=>n.classList.remove('active'));
        if(clickedItem) clickedItem.classList.add('active');
        document.querySelectorAll(`[id^="${prefix}-"]`).forEach(p=>{p.classList.remove('active');p.classList.remove('page-anim');});
        const el = document.getElementById(`${prefix}-${page}`);
        if(el){
            el.classList.add('active');
            // reinicia la animación de entrada de la sub-página
            void el.offsetWidth;
            el.classList.add('page-anim');
            animateCounters(el);
            animateChartBars(el);
        }
        // sube el scroll del contenido al tope al cambiar de sección
        const mainArea = clickedItem ? clickedItem.closest('.dash-shell')?.querySelector('.main-area') : null;
        if(mainArea) mainArea.scrollTo({top:0,behavior:'smooth'});
    }

    // ─── CONTADORES ANIMADOS ───
    function animateCounters(scope){
        const nums = (scope||document).querySelectorAll('.sc-num');
        nums.forEach(el=>{
            if(el.dataset.animating==='1') return;
            const raw = el.textContent.trim();
            const match = raw.match(/[\d.]+/);
            if(!match) return;
            const target = parseFloat(match[0].replace(/\./g,''));
            if(isNaN(target)) return;
            const suffix = raw.replace(match[0],'');
            el.dataset.animating='1';
            const dur = 900, start = performance.now();
            function tick(now){
                const p = Math.min((now-start)/dur,1);
                const eased = 1-Math.pow(1-p,3);
                el.textContent = Math.round(target*eased)+suffix;
                if(p<1) requestAnimationFrame(tick);
                else { el.textContent = target+suffix; el.dataset.animating='0'; }
            }
            requestAnimationFrame(tick);
        });
    }

    // ─── BARRAS DE GRÁFICO: crecimiento al entrar ───
    function animateChartBars(scope){
        const bars = (scope||document).querySelectorAll('.chart-bar');
        bars.forEach(bar=>{
            const target = bar.style.height;
            if(!target) return;
            bar.style.height='0px';
            requestAnimationFrame(()=>requestAnimationFrame(()=>{ bar.style.height=target; }));
        });
    }

    // ─── RELOJ EN VIVO ───
    function tickClocks(){
        const now = new Date();
        const time = now.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'});
        const day = now.toLocaleDateString('es-AR',{weekday:'short',day:'2-digit',month:'2-digit'});
        ['adminClock','secClock','userClock'].forEach(id=>{
            const el = document.getElementById(id);
            if(el) el.textContent = `${day} · ${time}`;
        });
    }
    tickClocks();
    setInterval(tickClocks,1000*30);

    // ─── EFECTO RIPPLE EN ELEMENTOS CLICABLES ───
    function attachRipple(e){
        const target = e.target.closest('.role-card,.action-card,.quick-card,button,.gsb-btn,.btn-main,.btn-save,.it-row,.gsb-drop-row,.gsb-docente-card');
        if(!target) return;
        const rect = target.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className='ripple-fx';
        const size = Math.max(rect.width,rect.height);
        ripple.style.width = ripple.style.height = size+'px';
        ripple.style.left = (e.clientX-rect.left-size/2)+'px';
        ripple.style.top = (e.clientY-rect.top-size/2)+'px';
        const computed = getComputedStyle(target);
        if(computed.position==='static') target.style.position='relative';
        target.appendChild(ripple);
        setTimeout(()=>ripple.remove(),650);
    }
    document.addEventListener('click',attachRipple);

    const adminTitles = {panel:'Panel de Administración',legajos:'Gestión de Legajos',actas:'Actas',docentes:'Padrón Docente',usuarios:'Usuarios del Sistema',archivos:'Gestión de Archivos',reportes:'Reportes y Estadísticas',configuracion:'Configuración',seguridad:'Seguridad'};
    const secTitles = {panel:'Gestión Operativa',legajos:'Legajos',actas:'Actas','nuevo-legajo':'Nuevo Legajo',buscar:'Buscar Docente',reportes:'Reportes'};
    const userTitles = {panel:'Mi Portal','mi-legajo':'Mi Legajo','mis-actas':'Mis Actas',documentos:'Documentos',solicitudes:'Solicitudes',ayuda:'Ayuda'};

    function adminNav(page, el){ switchPage('admin', page, el, '#adminDashboard .nav-item'); document.getElementById('adminTopTitle').textContent = adminTitles[page]||'Panel'; }
    function secNav(page, el){ switchPage('sec', page, el, '#secDashboard .nav-item'); document.getElementById('secTopTitle').textContent = secTitles[page]||'Panel'; }
    function userNav(page, el){ switchPage('user', page, el, '#userDashboard .nav-item'); document.getElementById('userTopTitle').textContent = userTitles[page]||'Mi Portal'; }

    // ─── SEARCH ───
    function buscarDocente(role){
        const prefix = role==='admin'?'admin':'sec';
        const nombre=document.getElementById(prefix+'SearchNombre').value.trim();
        const dni=document.getElementById(prefix+'SearchDni').value.trim();
        if(!nombre&&!dni){toast('⚠️ Ingresá un nombre o DNI para buscar','#b8763d');return;}
        const label=document.getElementById(prefix+'ResultLabel');
        let txt='Resultados para';
        if(nombre) txt+=` nombre: <span>${nombre}</span>`;
        if(dni) txt+=` DNI: <span>${dni}</span>`;
        label.innerHTML=txt;
        document.getElementById(prefix+'SearchResults').classList.remove('hidden');
    }
    function buscarDocente2(){
        const nombre=document.getElementById('secBuscarNombre').value.trim();
        const dni=document.getElementById('secBuscarDni').value.trim();
        if(!nombre&&!dni){toast('⚠️ Ingresá un nombre o DNI','#b8763d');return;}
        document.getElementById('secBuscarLabel').innerHTML=`Resultado para <span>${nombre||dni}</span>`;
        document.getElementById('secBuscarResults').classList.remove('hidden');
    }

    // ─── TOAST ───
    function toast(msg, color){
        const t=document.getElementById('globalToast');
        if(!t) return;
        document.getElementById('toastMsg').textContent=msg||'Acción realizada';
        if(color) t.style.background=color;
        else t.style.background='#17202e';
        t.classList.add('show');
        const bar=document.getElementById('toastProgressBar');
        if(bar){
            bar.classList.remove('run');
            void bar.offsetWidth;
            bar.classList.add('run');
        }
        clearTimeout(t._timer);
        t._timer=setTimeout(()=>t.classList.remove('show'),2800);
    }

    // ─── MODAL ───
    function confirmAction(title, desc, onConfirm){
        document.getElementById('modalTitle').textContent=title;
        document.getElementById('modalDesc').textContent=desc;
        document.getElementById('confirmModal').classList.add('open');
        document.getElementById('modalConfirmBtn').onclick=()=>{closeModal();onConfirm();};
    }
    function closeModal(){ document.getElementById('confirmModal').classList.remove('open'); }
    document.getElementById('confirmModal').addEventListener('click',function(e){if(e.target===this)closeModal();});

    // ─── TOGGLE ───
    function toggleSwitch(el){ el.classList.toggle('on'); toast(el.classList.contains('on')?'✅ Activado':'🔴 Desactivado'); }

    // ─── GLOBAL SEARCH BAR ───
    const GSB_DOCENTES = [
        { nombre:'García, María Laura', dni:'28.765.432', materia:'Matemática', nivel:'Secundario', escuela:'E.S. Nº 12', estado:'Activo',  legajo:'75', email:'garcia.ml@sad.edu.ar' },
        { nombre:'Rodríguez, Carlos',   dni:'25.432.198', materia:'Lengua',      nivel:'Primario',   escuela:'E.P. Nº 5',  estado:'Licencia', legajo:'74', email:'rodriguez.c@sad.edu.ar' },
        { nombre:'Fernández, Ana',       dni:'30.123.456', materia:'Historia',    nivel:'Secundario', escuela:'E.S. Nº 3',  estado:'Activo',  legajo:'73', email:'fernandez.a@sad.edu.ar' },
        { nombre:'López, Martín',        dni:'27.654.321', materia:'Cs. Naturales',nivel:'Primario', escuela:'E.P. Nº 18', estado:'Interino', legajo:'72', email:'lopez.m@sad.edu.ar' },
        { nombre:'Pérez, Claudia',       dni:'29.876.543', materia:'Ed. Física',  nivel:'Primario',   escuela:'E.P. Nº 2',  estado:'Activo',  legajo:'71', email:'perez.c@sad.edu.ar' },
        { nombre:'Sosa, Roberto',        dni:'26.543.210', materia:'Inglés',      nivel:'Secundario', escuela:'E.S. Nº 7',  estado:'Inactivo', legajo:'70', email:'sosa.r@sad.edu.ar' },
        { nombre:'Torres, Silvia',       dni:'31.234.567', materia:'Geografía',   nivel:'Secundario', escuela:'E.S. Nº 1',  estado:'Activo',  legajo:'69', email:'torres.s@sad.edu.ar' },
        { nombre:'Morales, Diego',       dni:'32.111.222', materia:'Física',      nivel:'Secundario', escuela:'E.S. Nº 5',  estado:'Activo',  legajo:'68', email:'morales.d@sad.edu.ar' },
        { nombre:'Ruiz, Patricia',       dni:'24.333.444', materia:'Química',     nivel:'Secundario', escuela:'E.S. Nº 9',  estado:'Interino', legajo:'67', email:'ruiz.p@sad.edu.ar' },
    ];

    const ESTADO_STYLES = {
        'Activo':   { cls:'green',  label:'✅ Activo' },
        'Inactivo': { cls:'red',    label:'🔴 Inactivo' },
        'Licencia': { cls:'orange', label:'🟡 Licencia' },
        'Interino': { cls:'blue',   label:'🔵 Interino' },
    };

    function gsbFilter(q){
        if(!q||q.length<2) return [];
        const lq=q.toLowerCase();
        return GSB_DOCENTES.filter(d=>d.nombre.toLowerCase().includes(lq)||d.dni.includes(lq)||d.materia.toLowerCase().includes(lq));
    }

    function renderGsbDrop(results, dropId, role){
        const drop = document.getElementById(dropId);
        if(!results.length){ drop.classList.remove('open'); return; }
        const tagColor = r => r==='Activo'?'background:#dcfce7;color:#16a34a':r==='Inactivo'?'background:#fee2e2;color:#dc2626':'background:#f8f2e8;color:#935c29';
        drop.innerHTML = '<div class="gsb-drop-header">Resultados ('+results.length+')</div>' +
            results.slice(0,5).map(function(d){return '<div class="gsb-drop-row" onclick="gsbSelectDocente(\''+d.nombre+'\',\''+d.dni+'\',\''+role+'\')"><div class="gsb-drop-avatar">👩‍🏫</div><div class="gsb-drop-main"><div class="gsb-drop-name">'+d.nombre+'</div><div class="gsb-drop-sub">DNI '+d.dni+' · '+d.materia+' · '+d.escuela+'</div></div><span class="gsb-drop-tag" style="'+tagColor(d.estado)+'">'+d.estado+'</span></div>';}).join('');
        drop.classList.add('open');
    }

    function adminGsbLive(){
        var q=document.getElementById('adminGsbNombre').value;
        renderGsbDrop(gsbFilter(q),'adminGsbDrop','admin');
    }
    function secGsbLive(){
        var q=document.getElementById('secGsbNombre').value;
        renderGsbDrop(gsbFilter(q),'secGsbDrop','sec');
    }

    function gsbSelectDocente(nombre,dni,role){
        document.getElementById(role+'GsbNombre').value=nombre;
        document.getElementById(role+'GsbDni').value=dni;
        document.getElementById(role+'GsbDrop').classList.remove('open');
        buscarDocenteGsb(role);
    }

    function renderDocenteCard(d, role) {
        const est = ESTADO_STYLES[d.estado] || { cls:'blue', label:d.estado };
        const isAdmin = role === 'admin';
        return `<div class="gsb-docente-card" onclick="toast('📄 Legajo Nº ${d.legajo} — ${d.nombre}')">
            <div class="gsb-dc-avatar">👩‍🏫</div>
            <div class="gsb-dc-body">
                <div class="gsb-dc-name">${d.nombre}</div>
                <div class="gsb-dc-dni">DNI ${d.dni} &nbsp;·&nbsp; Legajo Nº ${d.legajo}</div>
                <div class="gsb-dc-tags">
                    <span class="gsb-dc-tag sky">${d.materia}</span>
                    <span class="gsb-dc-tag sky">${d.nivel}</span>
                    <span class="gsb-dc-tag sky">${d.escuela}</span>
                    <span class="gsb-dc-tag ${est.cls}">${est.label}</span>
                </div>
            </div>
            <div class="gsb-dc-actions">
                <button class="gsb-dc-btn primary" onclick="event.stopPropagation();toast('📄 Abriendo legajo Nº ${d.legajo} — ${d.nombre}')">Ver legajo</button>
                ${isAdmin ? `<button class="gsb-dc-btn" onclick="event.stopPropagation();toast('✏️ Editando: ${d.nombre}')">Editar</button>` : ''}
            </div>
        </div>`;
    }

    function buscarDocenteGsb(role){
        var nombre=document.getElementById(role+'GsbNombre').value.trim();
        var dni=document.getElementById(role+'GsbDni').value.trim();
        document.getElementById(role+'GsbDrop').classList.remove('open');
        if(!nombre&&!dni){toast('⚠️ Ingresá un nombre o DNI para buscar','#b8763d');return;}
        var results=GSB_DOCENTES.filter(function(d){
            var matchN=nombre?d.nombre.toLowerCase().includes(nombre.toLowerCase()):true;
            var matchD=dni?d.dni.includes(dni):true;
            return matchN&&matchD;
        });
        var count=document.getElementById(role+'GsbCount');
        var panel=document.getElementById(role+'GsbResultsPanel');
        var grid=document.getElementById(role+'GsbRpGrid');
        var rpCount=document.getElementById(role+'GsbRpCount');

        if(results.length){
            count.innerHTML='<span>'+results.length+'</span> resultado'+(results.length>1?'s':'')+' encontrado'+(results.length>1?'s':'');
            rpCount.textContent = results.length;
            grid.innerHTML = results.map(d => renderDocenteCard(d, role)).join('');
            panel.classList.add('open');
            toast('🔍 '+results.length+' docente'+(results.length>1?'s':'')+' encontrado'+(results.length>1?'s':'')+': '+results[0].nombre);
        }else{
            count.innerHTML='Sin resultados para <span>'+(nombre||dni)+'</span>';
            rpCount.textContent = '0';
            grid.innerHTML = `<div class="gsb-rp-empty" style="grid-column:1/-1">
                <div class="empty-icon">🔍</div>
                <p>No se encontraron docentes para <strong>"${nombre||dni}"</strong></p>
            </div>`;
            panel.classList.add('open');
            toast('❌ Sin resultados para la búsqueda','#d64545');
        }
    }

    function cerrarResultados(role){
        document.getElementById(role+'GsbResultsPanel').classList.remove('open');
        document.getElementById(role+'GsbCount').innerHTML='';
        document.getElementById(role+'GsbNombre').value='';
        document.getElementById(role+'GsbDni').value='';
    }

    document.addEventListener('click',function(e){
        ['adminGsbDrop','secGsbDrop'].forEach(function(id){
            var drop=document.getElementById(id);
            if(drop&&!drop.parentElement.contains(e.target))drop.classList.remove('open');
        });
    });

    // ─── FILE UPLOAD (ADMIN) ───
    var uploadedFiles = [];

    function handleDragOver(e){
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadZone').classList.add('drag-over');
    }
    function handleDragLeave(e){
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadZone').classList.remove('drag-over');
    }
    function handleDrop(e){
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadZone').classList.remove('drag-over');
        var files = e.dataTransfer.files;
        processFiles(files);
    }
    function handleFileSelect(e){
        var files = e.target.files;
        processFiles(files);
        e.target.value='';
    }
    function processFiles(fileList){
        if(!fileList||!fileList.length) return;
        var validExts = ['.pdf','.xlsx','.xls','.csv'];
        var maxSize = 10*1024*1024;
        var zone = document.getElementById('uploadZone');
        var progWrap = document.getElementById('uploadProgress');
        var progFill = document.getElementById('uploadProgressFill');
        var progText = document.getElementById('uploadProgressText');
        var added = 0;
        var skipped = 0;

        for(var i=0;i<fileList.length;i++){
            var f=fileList[i];
            var ext='.'+f.name.split('.').pop().toLowerCase();
            if(validExts.indexOf(ext)===-1){skipped++;continue;}
            if(f.size>maxSize){skipped++;continue;}
            uploadedFiles.push({
                name:f.name,
                size:f.size,
                type:ext,
                date:new Date().toLocaleDateString('es-AR'),
                id:Date.now()+'-'+i
            });
            added++;
        }

        if(added>0){
            progWrap.classList.remove('hidden');
            progFill.style.width='0%';
            progText.textContent='Subiendo '+added+' archivo'+(added>1?'s':'')+'...';
            var pct=0;
            var iv=setInterval(function(){
                pct+=Math.random()*25+10;
                if(pct>=100){
                    pct=100;
                    clearInterval(iv);
                    progText.textContent=added+' archivo'+(added>1?'s':'')+' subido'+(added>1?'s':'')+' correctamente';
                    setTimeout(function(){progWrap.classList.add('hidden');},2000);
                }
                progFill.style.width=pct+'%';
            },200);
            toast('📁 '+added+' archivo'+(added>1?'s':'')+' subido'+(added>1?'s':'')+' correctamente');
        }
        if(skipped>0){
            toast('⚠️ '+skipped+' archivo'+(skipped>1?'s':'')+' omitido'+(skipped>1?'s':'')+' (formato no válido o excede 10MB)','#b8763d');
        }
        renderFileList();
    }

    function renderFileList(){
        var container=document.getElementById('fileListAdmin');
        var emptyState=document.getElementById('emptyFileState');
        var countLabel=document.getElementById('fileCountLabel');
        var totalEl=document.getElementById('totalArchivos');
        var pdfEl=document.getElementById('totalPdf');
        var excelEl=document.getElementById('totalExcel');

        var pdfCount=uploadedFiles.filter(function(f){return f.type==='.pdf';}).length;
        var excelCount=uploadedFiles.filter(function(f){return f.type==='.xlsx'||f.type==='.xls'||f.type==='.csv';}).length;

        if(totalEl) totalEl.textContent=uploadedFiles.length;
        if(pdfEl) pdfEl.textContent=pdfCount;
        if(excelEl) excelEl.textContent=excelCount;
        if(countLabel) countLabel.textContent=uploadedFiles.length+' archivo'+(uploadedFiles.length!==1?'s':'');

        if(!uploadedFiles.length){
            container.innerHTML='';
            container.appendChild(createEmptyState());
            return;
        }
        var html='';
        uploadedFiles.forEach(function(f){
            var isPdf=f.type==='.pdf';
            var iconCls=isPdf?'pdf':'xlsx';
            var iconEmoji=isPdf?'📕':'📗';
            var sizeKb=Math.round(f.size/1024);
            var sizeStr=sizeKb>1024?Math.round(sizeKb/1024)+' MB':sizeKb+' KB';
            html+='<div class="file-row-admin" id="file-'+f.id+'">'+
                '<div class="file-icon '+iconCls+'">'+iconEmoji+'</div>'+
                '<div class="file-info-admin">'+
                    '<div class="file-name-admin">'+f.name+'</div>'+
                    '<div class="file-meta-admin">'+sizeStr+' · '+f.date+'</div>'+
                '</div>'+
                '<div class="file-actions-admin">'+
                    '<button class="file-action-btn view" onclick="toast(\'📄 Abriendo '+f.name+'...\')">Ver</button>'+
                    '<button class="file-action-btn download" onclick="toast(\'📥 Descargando '+f.name+'...\')">Descargar</button>'+
                    '<button class="file-action-btn delete" onclick="deleteFile(\''+f.id+'\')">Eliminar</button>'+
                '</div>'+
            '</div>';
        });
        container.innerHTML=html;
    }

    function createEmptyState(){
        var div=document.createElement('div');
        div.className='gsb-rp-empty';
        div.innerHTML='<div class="empty-icon">📂</div><p>No hay archivos cargados aún</p><p style="font-size:.78rem;color:var(--gray-300);margin-top:4px;">Subí archivos PDF o Excel desde el formulario de arriba</p>';
        return div;
    }

    function deleteFile(id){
        confirmAction('¿Eliminar archivo?','Esta acción no se puede deshacer.',function(){
            uploadedFiles=uploadedFiles.filter(function(f){return f.id!==id;});
            var el=document.getElementById('file-'+id);
            if(el){
                el.style.transition='opacity .3s, transform .3s';
                el.style.opacity='0';
                el.style.transform='translateX(20px)';
                setTimeout(function(){renderFileList();},300);
            }
            toast('🗑️ Archivo eliminado');
        });
    }

    // ─── FAQ ───
    function toggleFaq(el){
        const a=el.nextElementSibling;
        const isOpen=a.classList.contains('open');
        document.querySelectorAll('.faq-a').forEach(x=>x.classList.remove('open'));
        document.querySelectorAll('.faq-q span:last-child').forEach(x=>x.textContent='▼');
        if(!isOpen){ a.classList.add('open'); el.querySelector('span:last-child').textContent='▲'; }
    }
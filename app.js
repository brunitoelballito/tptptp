// Clase que representa cada ejercicio y controla sus propiedades.
class Ejercicio {
  constructor(id,nombre,grupo,series,reps,dia,nota,hecho=false){
    this._id=id; this.nombre=nombre; this.grupo=grupo; this.series=series;
    this.reps=reps; this.dia=dia; this.nota=nota; this.hecho=hecho;
  }
  get id(){return this._id}
  get nombre(){return this._nombre} set nombre(v){this._nombre=v.trim()}
  get grupo(){return this._grupo} set grupo(v){this._grupo=v}
  get series(){return this._series} set series(v){this._series=Number(v)}
  get reps(){return this._reps} set reps(v){this._reps=Number(v)}
  get dia(){return this._dia} set dia(v){this._dia=v}
  get nota(){return this._nota} set nota(v){this._nota=v.trim()}
  get hecho(){return this._hecho} set hecho(v){this._hecho=Boolean(v)}
}

// Esta clase administra la rutina y guarda los cambios en el navegador.
class GestorRutina {
  constructor(){this.ejercicios=[];this.cargar()}
  agregar(e){this.ejercicios.push(e);this.guardar()}
  buscar(id){return this.ejercicios.find(e=>e.id===id)}
  editar(id,d){const e=this.buscar(id);if(!e)return false;Object.assign(e,{nombre:d.nombre,grupo:d.grupo,series:d.series,reps:d.reps,dia:d.dia,nota:d.nota});this.guardar();return true}
  eliminar(id){this.ejercicios=this.ejercicios.filter(e=>e.id!==id);this.guardar()}
  cambiarEstado(id){const e=this.buscar(id);if(e){e.hecho=!e.hecho;this.guardar()}}
  guardar(){localStorage.setItem('gymtrackRutina',JSON.stringify(this.ejercicios))}
  cargar(){const datos=JSON.parse(localStorage.getItem('gymtrackRutina')||'[]');this.ejercicios=datos.map(e=>new Ejercicio(e._id,e._nombre,e._grupo,e._series,e._reps,e._dia,e._nota,e._hecho))}
}
const gestor=new GestorRutina(),$=id=>document.getElementById(id),form=$('form');
form.addEventListener('submit',ev=>{
 ev.preventDefault();
 const d={nombre:$('nombre').value,grupo:$('grupo').value,series:$('series').value,reps:$('reps').value,dia:$('dia').value,nota:$('nota').value};
 const id=$('editId').value;
 if(id){gestor.editar(id,d);$('mensaje').textContent='Ejercicio actualizado.'}
 else{gestor.agregar(new Ejercicio(Date.now().toString(),d.nombre,d.grupo,d.series,d.reps,d.dia,d.nota));$('mensaje').textContent='Ejercicio agregado a tu rutina.'}
 limpiar();render();
});
function limpiar(){form.reset();$('editId').value='';$('formTitle').textContent='Sumar al entrenamiento';$('save').textContent='Agregar ejercicio →';$('cancel').classList.add('hidden')}
$('cancel').addEventListener('click',limpiar);
function editar(id){const e=gestor.buscar(id);if(!e)return;$('editId').value=e.id;$('nombre').value=e.nombre;$('grupo').value=e.grupo;$('series').value=e.series;$('reps').value=e.reps;$('dia').value=e.dia;$('nota').value=e.nota;$('formTitle').textContent='Editar ejercicio';$('save').textContent='Guardar cambios →';$('cancel').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'})}
function tarjeta(e){
 const card=document.createElement('article');card.className='exercise';
 const check=document.createElement('button');check.className='check'+(e.hecho?' done':'');check.textContent=e.hecho?'✓':'○';check.addEventListener('click',()=>{gestor.cambiarEstado(e.id);render()});
 const info=document.createElement('div');info.className='info';const name=document.createElement('b');name.textContent=e.nombre;if(e.hecho)name.className='striked';
 const detail=document.createElement('p');detail.textContent=`${e.grupo} · ${e.series} series x ${e.reps} repeticiones`;
 const day=document.createElement('small');day.textContent=e.dia+(e.nota?' · '+e.nota:'');info.append(name,detail,day);
 const actions=document.createElement('div');actions.className='actions';
 const edit=document.createElement('button');edit.textContent='Editar';edit.addEventListener('click',()=>editar(e.id));
 const del=document.createElement('button');del.textContent='Borrar';del.addEventListener('click',()=>{if(confirm('¿Eliminar este ejercicio?')){gestor.eliminar(e.id);render()}});
 actions.append(edit,del);card.append(check,info,actions);return card;
}
function render(){
 $('list').innerHTML='';const q=$('search').value.toLowerCase().trim(),f=$('filter').value;
 const items=gestor.ejercicios.filter(e=>e.nombre.toLowerCase().includes(q)).filter(e=>f==='Todos'||(f==='Completados'?e.hecho:!e.hecho));
 items.forEach(e=>$('list').append(tarjeta(e)));$('empty').style.display=items.length?'none':'block';
 $('count').textContent=items.length+' ejercicios';$('total').textContent=gestor.ejercicios.length;
 $('hechos').textContent=gestor.ejercicios.filter(e=>e.hecho).length;$('pendientes').textContent=gestor.ejercicios.filter(e=>!e.hecho).length;
}
$('search').addEventListener('input',render);$('filter').addEventListener('change',render);render();
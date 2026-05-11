fetch("/api/products")
.then(res=>res.json())
.then(data=>{
 const div=document.getElementById("productos");
 data.forEach(p=>{
  div.innerHTML += `<div class="card"><h3>${p.nombre}</h3><p>$${p.precio}</p></div>`;
 });
});

fetch("/api/cultural")
.then(res=>res.json())
.then(data=>{
 const div=document.getElementById("cultural");
 data.forEach(c=>{
  div.innerHTML += `<div class="card"><p>${c.descripcion}</p></div>`;
 });
});

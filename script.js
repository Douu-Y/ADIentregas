// lista de objetos
var productos = [
  { id:1, nombre:"Buzo deportivo", precio:89900, imagen:"IMG/bgvbff.jpeg", categoria:"hombres", tag:"hot" },
  { id:2, nombre:"Chaqueta urbana", precio:74900, imagen:"IMG/yumy.jpeg", categoria:"hombres" },
  { id:3, nombre:"Sudadera", precio:49900, precioAntes:64900, imagen:"IMG/ghngh.jpeg", categoria:"hombres", tag:"descuento" },
  { id:4, nombre:"Pijama", precio:129900, imagen:"IMG/jj.jpeg", categoria:"mujeres", tag:"hot" },
  { id:5, nombre:"Conjunto", precio:69900, imagen:"IMG/rbeb.jpeg", categoria:"mujeres" },
  { id:6, nombre:"Camisa", precio:59900, precioAntes:79900, imagen:"IMG/WhatsApp Image 2026-03-19 at 6.04.51 AM.jpeg", categoria:"mujeres", tag:"descuento" },
  { id:7, nombre:"Conjunto", precio:94900, imagen:"IMG/tbrtbrtbrtb.jpeg", categoria:"mujeres", tag:"hot" },
  { id:8, nombre:"Pijama", precio:79900, imagen:"IMG/ikjas.jpeg", categoria:"mujeres" },
  { id:9, nombre:"Pijama", precio:44900, imagen:"IMG/osid.jpeg", categoria:"Mujeres" },
  { id:10, nombre:"Conjunto", precio:134900, precioAntes:159900, imagen:"IMG/WhatsApp Image 2026-03-19 at 6.04.50 AM.jpeg", categoria:"mujeres", tag:"descuento" },
  { id:11, nombre:"Buzo oversize", precio:54900, imagen:"IMG/uik.jpeg", categoria:"hombres", tag:"hot" },
  { id:12, nombre:"Conjunto", precio:44900, imagen:"IMG/ggnf.jpeg", categoria:"mujeres" }
];



function formatearPrecio(precio) {
  return "$" + precio.toLocaleString("es-CO");
}


function crearTarjeta(p) {
  var precioAntes = "";
  if (p.precioAntes) {
    precioAntes = '<p class="precio-antes">' + formatearPrecio(p.precioAntes) + '</p>';
  }

  return '<div class="producto">' +
    '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
    '<p>' + p.nombre + '</p>' +
    '<p class="precio">' + formatearPrecio(p.precio) + '</p>' +
    precioAntes +
    '<button onclick="agregarAlCarrito(' + p.id + ')">Agregar al carrito</button>' +
    '</div>';
}


var filtroActual = "todos";


function filtrar(categoria) {
  filtroActual = categoria;

  // Actualizar botones activos
  var botones = document.querySelectorAll(".filtro-btn");
  botones.forEach(function(btn) {
    btn.classList.remove("filtro-activo");
  });
  event.target.classList.add("filtro-activo");

  renderizarProductos();
}


function ordenar() {
  renderizarProductos();
}

function renderizarProductos() {
  //Filtrar
  var lista;
  if (filtroActual === "todos") {
    lista = productos.slice();
  } else {
    lista = productos.filter(function(p) {
      return p.categoria === filtroActual;
    });
  }

  var ordenSelect = document.getElementById("orden");
  if (ordenSelect) {
    var orden = ordenSelect.value;

    if (orden === "precio-menor") {
      lista.sort(function(a, b) { return a.precio - b.precio; });
    } else if (orden === "precio-mayor") {
      lista.sort(function(a, b) { return b.precio - a.precio; });
    } else if (orden === "nombre") {
      lista.sort(function(a, b) { return a.nombre.localeCompare(b.nombre); });
    }
  }


  var hot = lista.filter(function(p) { return p.tag === "hot"; });
  var vendidos = lista.slice(0, 4);
  var descuentos = lista.filter(function(p) { return p.tag === "descuento"; });

  var seccionHot = document.getElementById("seccion-hot");
  var seccionVendidos = document.getElementById("seccion-vendidos");
  var seccionDescuentos = document.getElementById("seccion-descuentos");

  if (seccionHot) {
    if (hot.length > 0) {
      seccionHot.innerHTML = '<h2>HOT 🔥</h2><div class="grid">' +
        hot.map(crearTarjeta).join("") + '</div>';
    } else {
      seccionHot.innerHTML = "";
    }
  }

  if (seccionVendidos) {
    if (vendidos.length > 0) {
      seccionVendidos.innerHTML = '<h2>Más vendidos</h2><div class="grid">' +
        vendidos.map(crearTarjeta).join("") + '</div>';
    } else {
      seccionVendidos.innerHTML = "";
    }
  }

  if (seccionDescuentos) {
    if (descuentos.length > 0) {
      seccionDescuentos.innerHTML = '<h2>Descuentos</h2><div class="grid">' +
        descuentos.map(crearTarjeta).join("") + '</div>';
    } else {
      seccionDescuentos.innerHTML = "";
    }
    
      function buscar() {
      var input = document.getElementById("buscador");
      textoBusqueda = input.value.toLowerCase();
      renderizarProductos();
    }
  }
}


function toggleMenu() {
  var nav = document.getElementById("menu");
  var btn = document.querySelector(".hamburguesa");

  if (nav.classList.contains("nav-abierto")) {
    nav.classList.remove("nav-abierto");
    btn.textContent = "☰";
  } else {
    nav.classList.add("nav-abierto");
    btn.textContent = "✕";
  }
}


document.addEventListener("DOMContentLoaded", function() {
  renderizarProductos();
  actualizarBadge();
});


var carrito = JSON.parse(localStorage.getItem("carrito") || "[]");

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarBadge();
}

function actualizarBadge() {
  var badges = document.querySelectorAll(".cart-badge");
  var total = carrito.reduce(function(s, i) { return s + i.cantidad; }, 0);
  badges.forEach(function(b) { b.textContent = total; });
}

function agregarAlCarrito(id) {
  var producto = productos.find(function(p) { return p.id === id; });
  if (!producto) return;
  var existe = carrito.find(function(i) { return i.id === id; });
  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, imagen: producto.imagen, cantidad: 1 });
  }
  guardarCarrito();
  mostrarAlerta("✅ " + producto.nombre + " agregado al carrito");
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(function(i) { return i.id !== id; });
  guardarCarrito();
  renderizarCarrito();
}

function cambiarCantidad(id, delta) {
  var item = carrito.find(function(i) { return i.id === id; });
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) { eliminarDelCarrito(id); return; }
  guardarCarrito();
  renderizarCarrito();
}

function renderizarCarrito() {
  var container = document.getElementById("carrito-items");
  var totalEl = document.getElementById("carrito-total");
  if (!container) return;

  if (carrito.length === 0) {
    container.innerHTML = '<p style="text-align:center;opacity:0.6;padding:30px 0;">Tu carrito está vacío</p>';
    totalEl.innerHTML = "";
    return;
  }

  var html = "";
  var total = 0;
  carrito.forEach(function(item) {
    var subtotal = item.precio * item.cantidad;
    total += subtotal;
    html += '<div class="carrito-item">' +
      '<img src="' + item.imagen + '" alt="' + item.nombre + '">' +
      '<div class="carrito-item-info">' +
        '<p class="carrito-item-nombre">' + item.nombre + '</p>' +
        '<p class="carrito-item-precio">' + formatearPrecio(item.precio) + '</p>' +
        '<div class="carrito-item-controles">' +
          '<button onclick="cambiarCantidad(' + item.id + ', -1)">−</button>' +
          '<span>' + item.cantidad + '</span>' +
          '<button onclick="cambiarCantidad(' + item.id + ', 1)">+</button>' +
        '</div>' +
      '</div>' +
      '<button class="carrito-item-eliminar" onclick="eliminarDelCarrito(' + item.id + ')">✕</button>' +
    '</div>';
  });
  container.innerHTML = html;
  totalEl.innerHTML = '<strong>Total: ' + formatearPrecio(total) + '</strong>';
}

function abrirCarrito() {
  renderizarCarrito();
  document.getElementById("modal-carrito").classList.add("modal-visible");
  document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
  document.getElementById("modal-carrito").classList.remove("modal-visible");
  document.body.style.overflow = "";
}

function cerrarCarritoFuera(e) {
  if (e.target === document.getElementById("modal-carrito")) cerrarCarrito();
}

function enviarPedidoWhatsApp() {
  if (carrito.length === 0) { mostrarAlerta("Tu carrito está vacío"); return; }
  var msg = "¡Hola! Quiero hacer un pedido:%0A%0A";
  var total = 0;
  carrito.forEach(function(item) {
    var sub = item.precio * item.cantidad;
    total += sub;
    msg += "• " + item.nombre + " x" + item.cantidad + " - " + formatearPrecio(sub) + "%0A";
  });
  msg += "%0ATotal: " + formatearPrecio(total);
  window.open("https://wa.me/573001234567?text=" + msg, "_blank");
}


function mostrarAlerta(texto) {
  document.getElementById("modal-alerta-texto").textContent = texto;
  document.getElementById("modal-alerta").classList.add("modal-visible");
}

function cerrarAlerta() {
  document.getElementById("modal-alerta").classList.remove("modal-visible");
}

function cerrarAlertaFuera(e) {
  if (e.target === document.getElementById("modal-alerta")) cerrarAlerta();
}

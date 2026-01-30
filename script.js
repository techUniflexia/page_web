// Configuración de colores para overlays
const colorMap = {
    white: '#ffffff',
    blue: '#2736db',
    red: '#db272a',
    yellow: '#db9f27',
    black: '#000000'
};

// ===== NAVEGACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    const navBtns = document.querySelectorAll('.nav-btn');
    
    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover active de todos los botones
            navBtns.forEach(b => b.classList.remove('active'));
            // Agregar active al botón clickeado
            this.classList.add('active');
            
            // Aquí podrías agregar navegación real entre secciones
            const page = this.dataset.page;
            console.log('Navegando a:', page);
        });
    });

    // ===== SELECTORES PERSONALIZADOS =====
    const customSelects = document.querySelectorAll('.custom-select');
    
    customSelects.forEach(select => {
        const selected = select.querySelector('.select-selected');
        const items = select.querySelector('.select-items');
        const options = items.querySelectorAll('div');
        
        // Toggle dropdown al hacer click
        selected.addEventListener('click', function(e) {
            e.stopPropagation();
            // Cerrar otros selectores
            customSelects.forEach(s => {
                if (s !== select) s.classList.remove('active');
            });
            // Toggle este selector
            select.classList.toggle('active');
        });
        
        // Seleccionar opción
        options.forEach(option => {
            option.addEventListener('click', function() {
                selected.textContent = this.textContent;
                select.classList.remove('active');
                
                // Evento personalizado para cuando cambia el valor
                const event = new CustomEvent('change', {
                    detail: { value: this.dataset.value }
                });
                select.dispatchEvent(event);
            });
        });
    });
    
    // Cerrar selectores al hacer click fuera
    document.addEventListener('click', function() {
        customSelects.forEach(select => {
            select.classList.remove('active');
        });
    });

    // ===== SELECTOR DE COLORES =====
    const colorBtns = document.querySelectorAll('.color-btn');
    const productImage = document.getElementById('productImage');
    const colorOverlay = document.getElementById('colorOverlay');
    
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover active de todos los botones
            colorBtns.forEach(b => b.classList.remove('active'));
            // Agregar active al botón clickeado
            this.classList.add('active');
            
            // Cambiar el color del producto usando overlay
            const color = this.dataset.color;
            
            if (color === 'white') {
                // Para blanco, quitar overlay
                colorOverlay.classList.remove('active');
                colorOverlay.style.backgroundColor = '';
            } else if (color === 'black') {
                // Para negro, aplicar filtro directo
                productImage.style.filter = 'brightness(0.3) saturate(0)';
                colorOverlay.classList.remove('active');
            } else {
                // Para otros colores, usar overlay
                productImage.style.filter = '';
                colorOverlay.style.backgroundColor = colorMap[color];
                colorOverlay.classList.add('active');
            }
            
            console.log('Color seleccionado:', color);
        });
    });

    // ===== UPLOAD DE ARCHIVO =====
    const fileUploadBtn = document.querySelector('.file-upload-btn');
    const fileInput = document.getElementById('logoUpload');
    const logoOverlay = document.getElementById('logoOverlay');
    
    fileUploadBtn.addEventListener('click', function() {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const fileName = this.files[0].name;
            fileUploadBtn.textContent = fileName.length > 15 
                ? fileName.substring(0, 15) + '...' 
                : fileName;
            
            // Mostrar preview del logo
            const reader = new FileReader();
            reader.onload = function(e) {
                // Crear imagen dentro del overlay
                logoOverlay.innerHTML = `<img src="${e.target.result}" alt="Logo">`;
                logoOverlay.classList.add('active');
            };
            reader.readAsDataURL(this.files[0]);
            
            console.log('Archivo cargado:', fileName);
        }
    });

    // ===== BOTÓN DE COTIZACIÓN =====
    const submitBtn = document.querySelector('.submit-btn');
    
    submitBtn.addEventListener('click', function() {
        const garmentSelect = document.getElementById('garmentSelect');
        const quantitySelect = document.getElementById('quantitySelect');
        const selectedColor = document.querySelector('.color-btn.active');
        
        const garmentValue = garmentSelect.querySelector('.select-selected').textContent;
        const quantityValue = quantitySelect.querySelector('.select-selected').textContent;
        const colorValue = selectedColor ? selectedColor.dataset.color : 'ninguno';
        const logoFile = fileInput.files[0] ? fileInput.files[0].name : 'ninguno';
        
        console.log('=== COTIZACIÓN ===');
        console.log('Tipo de prenda:', garmentValue);
        console.log('Color:', colorValue);
        console.log('Cantidad:', quantityValue);
        console.log('Logo:', logoFile);
        
        alert(`Cotización generada:\n\nPrenda: ${garmentValue}\nColor: ${colorValue}\nCantidad: ${quantityValue}\nLogo: ${logoFile}`);
    });

    // ===== EVENTOS DE CAMBIO EN LOS SELECTORES =====
    const garmentSelect = document.getElementById('garmentSelect');
    const quantitySelect = document.getElementById('quantitySelect');
    
    garmentSelect.addEventListener('change', function(e) {
        console.log('Tipo de prenda cambiado a:', e.detail.value);
    });
    
    quantitySelect.addEventListener('change', function(e) {
        console.log('Cantidad cambiada a:', e.detail.value);
    });

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    console.log('✅ Sistema Uniflexa inicializado correctamente');
});

// ===== UTILIDADES =====
// Función para calcular precio (ejemplo)
function calculatePrice(garment, quantity, hasLogo) {
    const basePrices = {
        'camisetas': 25000,
        'pantalones': 45000,
        'chaquetas': 65000,
        'gorras': 15000,
        'busos': 55000
    };
    
    const basePrice = basePrices[garment.toLowerCase()] || 30000;
    const logoPrice = hasLogo ? 5000 : 0;
    const total = (basePrice + logoPrice) * quantity;
    
    return total;
}

// Función para estimar tiempo de entrega (ejemplo)
function estimateDelivery(quantity) {
    if (quantity <= 50) return '15 días';
    if (quantity <= 150) return '30 días';
    if (quantity <= 250) return '45 días';
    return '60 días';
}

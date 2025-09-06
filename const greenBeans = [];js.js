const greenBeans = [];
const form = document.getElementById('green-bean-form');
const inventoryTableBody = document.getElementById('inventory-table-body');
const stockAlert = document.getElementById('stock-alert');
const updateBtn = document.getElementById('update-btn');
const cancelBtn = document.getElementById('cancel-btn');
let editingIndex = -1;

// Umbrales de stock en libras
const STOCK_THRESHOLDS = {
    'Arábica': 1100, // ~500 kg
    'Robusta': 660,  // ~300 kg
    'Blends': 440,   // ~200 kg
};

// Función para renderizar la tabla de inventario
function renderTable() {
    inventoryTableBody.innerHTML = '';
    greenBeans.forEach((bean, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${bean.origin}</td>
            <td>${bean.type}</td>
            <td>${bean.quantity} lb</td>
            <td>Q${bean.cost}</td>
            <td>
                <button onclick="editBean(${index})">Editar</button>
                <button onclick="deleteBean(${index})">Eliminar</button>
            </td>
        `;
        inventoryTableBody.appendChild(row);
    });
}

// Función para verificar el stock y generar alertas
function checkStock() {
    const stockSummary = greenBeans.reduce((acc, bean) => {
        acc[bean.type] = (acc[bean.type] || 0) + parseFloat(bean.quantity);
        return acc;
    }, {});

    let lowStockTypes = [];
    for (const type in STOCK_THRESHOLDS) {
        if (stockSummary[type] && stockSummary[type] < STOCK_THRESHOLDS[type]) {
            lowStockTypes.push(type);
        }
    }

    if (lowStockTypes.length > 0) {
        stockAlert.innerHTML = `
            <p>¡Alerta de Stock Bajo!</p>
            <p>Se necesita generar una orden de compra para: ${lowStockTypes.join(', ')}.</p>
        `;
        stockAlert.style.display = 'block';
    } else {
        stockAlert.style.display = 'none';
    }
}

// Evento para enviar el formulario (registrar/actualizar)
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const newBean = {
        origin: document.getElementById('origin').value,
        type: document.getElementById('type').value,
        quantity: document.getElementById('quantity').value,
        cost: document.getElementById('cost').value,
    };

    if (editingIndex > -1) {
        greenBeans[editingIndex] = newBean;
        editingIndex = -1;
        form.reset();
        updateBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
        document.querySelector('button[type="submit"]').style.display = 'inline-block';
    } else {
        greenBeans.push(newBean);
        form.reset();
    }

    renderTable();
    checkStock();
});

// Función para editar un grano
function editBean(index) {
    const bean = greenBeans[index];
    document.getElementById('origin').value = bean.origin;
    document.getElementById('type').value = bean.type;
    document.getElementById('quantity').value = bean.quantity;
    document.getElementById('cost').value = bean.cost;
    editingIndex = index;
    
    document.querySelector('button[type="submit"]').style.display = 'none';
    updateBtn.style.display = 'inline-block';
    cancelBtn.style.display = 'inline-block';
}

// Función para cancelar la edición
cancelBtn.addEventListener('click', function() {
    form.reset();
    editingIndex = -1;
    document.querySelector('button[type="submit"]').style.display = 'inline-block';
    updateBtn.style.display = 'none';
    cancelBtn.style.display = 'none';
});

// Función para eliminar un grano
function deleteBean(index) {
    greenBeans.splice(index, 1);
    renderTable();
    checkStock();
}

// Cargar datos de prueba al iniciar
window.onload = function() {
    greenBeans.push({ origin: 'Antigua', type: 'Arábica', quantity: '1200', cost: '80.00' });
    greenBeans.push({ origin: 'Acatenango', type: 'Robusta', quantity: '650', cost: '50.00' });
    greenBeans.push({ origin: 'Cobán', type: 'Blends', quantity: '300', cost: '65.00' });
    renderTable();
    checkStock();
};

const inputMonto = document.querySelector(".addInput");
const result = document.querySelector(".ResultadoOperacion");
const find = document.querySelector("#btn-agregar");
const currencySelection = document.getElementById("selector-moneda");

// función para obtener las monedas de la api

const apiURL = "https://mindicador.cl/api/";
let myChart;

async function getCurrency(moneda) {
    const res = await fetch(apiURL + moneda);
    const currencys = await res.json();
    return currencys;
}

// Agregando evento al boton Buscar

find.addEventListener('click', async () => {  
    const monto = inputMonto.value;
    const moneda = currencySelection.value.toLowerCase(); // Convierte a minúsculas para la API
    const data = await getCurrency(moneda);
    
    // 1. Calcular conversión (Monto / Valor de la moneda)
    const valorMoneda = data.serie[0].valor;
    const conversion = (monto / valorMoneda).toFixed(2);
    result.innerText = `Resultado: $${conversion}`;

    // 2. Renderizar gráfico con los últimos 10 días
    const ultimosDiezDatos = data.serie.slice(0, 10).reverse();
    renderGrafico(ultimosDiezDatos);
});

function renderGrafico(datos) {
    const labels = datos.map(d => d.fecha.split('T')[0]);
    const valores = datos.map(d => d.valor);

    const ctx = document.getElementById('myChart');

    if (myChart) { 
        myChart.destroy(); 
    }

    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{ 
                label: 'Historial últimos 10 días', 
                data: valores, 
                borderColor: 'red',
                backgroundColor: 'rgba(255, 0, 0, 0.1)'
            }]
        }
    });
}
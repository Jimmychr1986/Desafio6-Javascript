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
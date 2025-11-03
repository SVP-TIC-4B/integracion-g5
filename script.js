document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtiene TODOS los botones de navegación (la barra superior)
    const tabButtons = document.querySelectorAll('.tabs-nav .tab-button');
    
    // 2. Obtiene TODOS los paneles de contenido (las secciones)
    const tabPanes = document.querySelectorAll('.tabs-content .tab-pane');

    // Mensaje de depuración
    console.log('JS cargado. Botones:', tabButtons.length, 'Paneles:', tabPanes.length);

    // Itera sobre cada botón para agregar el evento de click
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // Obtiene el ID del panel de destino (ej: 'compra')
            const targetId = button.getAttribute('data-tab'); 

            // === A) Desactivar Elementos Anteriores ===
            
            // 1. Desactiva la clase 'active' en TODOS los botones de navegación
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 2. Desactiva la clase 'active' en TODOS los paneles (los oculta vía CSS)
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // === B) Activar Elementos Nuevos ===

            // 1. Activa la clase 'active' en el botón que se acaba de clicar
            button.classList.add('active');

            // 2. Encuentra el panel correspondiente por su ID y lo muestra
            const targetPane = document.getElementById(targetId);
            
            if (targetPane) {
                targetPane.classList.add('active');
            } else {
                console.error(`Error crítico: No se encontró un panel con el ID: ${targetId}. Revisar correspondencia data-tab/id.`);
            }
        });
    });

    // Funcionalidad extra: Simulación de agregar al carrito
    const addToCartButton = document.querySelector('.add-to-cart');
    if (addToCartButton) {
        addToCartButton.addEventListener('click', () => {
            alert('¡Kit "Amor Robótico" agregado al carrito (simulación)!');
        });
    }
});
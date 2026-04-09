const botones = document.querySelectorAll('.filtros button');
const items = document.querySelectorAll('.galeria_item');

botones.forEach(btn => {
    btn.addEventListener('click', () => {
        botones.forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');

        const filtro = btn.dataset.filtro;

        items.forEach(item => {
            if (filtro === 'todos' || item.dataset.categoria === filtro) {
                item.classList.remove('oculto');
            } else {
                item.classList.add('oculto');
            }
        });
    });
});
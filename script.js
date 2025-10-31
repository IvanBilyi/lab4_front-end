window.addEventListener('load', () => {

    // --- Завдання 1: Зміна кольорів ---

    const element5 = document.getElementById('element-5');

    const element6 = document.querySelector('#element-6');

    element5.addEventListener('click', () => {
        const target = document.getElementById('element-5');
        
        target.classList.toggle('toggled-style-1');
    });

    element6.addEventListener('click', () => {
        const target = document.querySelector('#element-6');
        
        target.classList.toggle('toggled-style-2');
    });

    // --- Завдання 2: Кнопки керування зображенням ---

    const img = document.getElementById('city-photo');
    const addBtn = document.getElementById('add-btn');
    const deleteBtn = document.getElementById('delete-btn');
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    
    const originalWidth = img.width;

    // 1. Додати зображення
    addBtn.addEventListener('click', () => {
        img.style.display = 'inline'; 
        img.width = originalWidth;
    });

    // 2. Видалити зображення
    deleteBtn.addEventListener('click', () => {
        img.style.display = 'none';
    });

    // 3. Збільшити зображення
    zoomInBtn.addEventListener('click', () => {
        img.width = img.width * 1.2;
    });

    // 4. Зменшити зображення
    zoomOutBtn.addEventListener('click', () => {
        img.width = img.width * 0.8;
    });

});
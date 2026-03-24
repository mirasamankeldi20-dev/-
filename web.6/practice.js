const addBtn = document.getElementById('add-btn');
const input = document.getElementById('task');
const list = document.getElementById('list');

addBtn.addEventListener('click', () => {
    if(input.value === '') return;

    const li = document.createElement('li');
    li.textContent = input.value;

    li.addEventListener('click', () => li.classList.toggle('completed'));

    li.addEventListener('dblclick', () => li.remove());

    list.appendChild(li);
    input.value = '';
});
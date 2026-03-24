document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});
function addTask() {
    const input = document.getElementById('taskInput');
    let value = input.value.trim();
    if (!value) return;
    const mathRegex = /^[0-9+\-*/().\s]+$/;
    if (mathRegex.test(value)) {
        try {   
            const result = eval(value);  
            if (!isNaN(result)) {
                value = `${value} = ${result}`;
            }
        } catch (e) { 
        }
    }
    createTaskElement(value);
    input.value = '';
    input.focus();
}
function createTaskElement(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">✕</button>
    `;
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });
    document.getElementById('taskList').appendChild(li);
}
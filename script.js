
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let filter = 'all';

const list = document.getElementById('Todo-list');
const input = document.getElementById('new-todo');
function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  list.innerHTML = '';
  const filtered = todos.filter(t => 
    filter==='all' || (filter==='Active'&&!t.done) || (filter==='done'&&t.done)
  );
  filtered.forEach((todo, i) => {
    const index = todos.indexOf(todo);
    list.innerHTML += `
      <li class="${todo.done ? 'done' : ''}">
        <input type="checkbox" ${todo.done?'checked':''} onclick="toggle(${index})">
        <span>${todo.text}</span>
        <button onclick="edit(${index})">Edit</button>
        <button onclick="del(${index})">Delete</button>
      </li>
    `;
  });
}
function add() {
  const text = input.value.trim();
  if (text) {
    todos.push({text, done:false});
    input.value='';
    save();
    render();
  }
}
function toggle(i) { todos[i].done = !todos[i].done; save(); render(); }
function edit(i) { 
  const text = prompt('Edit:', todos[i].text);
  if (text) { todos[i].text=text; save(); render(); }
}
function del(i) { todos.splice(i,1); save(); render(); }

   document.getElementById('add-btn').onclick = add;
document.querySelectorAll('[data-filter]').forEach(b =>
  b.onclick = () => { filter=b.dataset.filter; render(); }
);
render();
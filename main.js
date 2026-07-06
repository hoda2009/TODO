const nameInput = document.getElementById('name');
nameInput.addEventListener('change', function (e) {
    //const nameValue = nameInput.value;
    const nameValue = e.target.value
    localStorage.setItem('nameInput', nameValue);
});
const userName = localStorage.getItem('nameInput') || '';
nameInput.value = userName;

const form = document.getElementById('new-todo-form')


let todos = JSON.parse(localStorage.getItem('todos')) || []

displayTasks()

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const todo = {
        content: e.target.elements.content.value,
        category: e.target.elements.category.value,
        completed: false,
        id: new Date().getTime()
    }

    todos.push(todo)
    localStorage.setItem('todos', JSON.stringify(todos))
    displayTasks()
    e.target.reset()


})

function displayTasks() {

    const todoList = document.getElementById('todo-list')

    todoList.innerHTML = ''

    todos.forEach((todo) => {

        const todoDiv = document.createElement('div')

        const todoLabel = document.createElement('label')
        const todoInput = document.createElement('input')
        const todoSpan = document.createElement('span')
        const todoContent = document.createElement('div')
        const todoActions = document.createElement('div') // wrap delete and edit buttons 
        const todoDelete = document.createElement('button')
        const todoEdit = document.createElement('button')

        todoContent.innerHTML = `<input type='text' value='${todo.content}' readonly>`
        todoDelete.innerText = 'Delete'
        todoEdit.innerText = 'Edit'


        todoDiv.classList.add('todo-item')
        todoInput.type = 'checkbox'
        todoInput.checked = todo.completed
        if (todo.completed) {
            todoDiv.classList.add('done')
        } else {
            todoDiv.classList.remove('done')
        }


        todoSpan.classList.add('bubble')
        if (todo.category == 'personal') {
            todoSpan.classList.add('personal')
        } else {
            todoSpan.classList.add('business')
        }

        todoContent.classList.add('todo-content')

        todoActions.classList.add('actions')

        todoEdit.classList.add('edit')

        todoDelete.classList.add('delete')


        todoLabel.appendChild(todoInput)
        todoLabel.appendChild(todoSpan)

        todoActions.appendChild(todoEdit)
        todoActions.appendChild(todoDelete)

        todoDiv.appendChild(todoLabel)
        todoDiv.appendChild(todoContent)
        todoDiv.appendChild(todoActions)

        todoList.appendChild(todoDiv)

        // TO DELETE
        todoDelete.addEventListener('click', (e) => {

            todos = todos.filter(item => {
                return item.id != todo.id
            })

            localStorage.setItem('todos', JSON.stringify(todos))

            displayTasks()

        })

        // TO mark if completed or not
        todoInput.addEventListener('change', (e) => {

            todo.completed = e.target.checked // checked is an attribute 

            localStorage.setItem('todos', JSON.stringify(todos))

            displayTasks()

        })

        // EDIT BUTTON
        todoEdit.addEventListener('click' , (e) =>{

            const contentInput = todoContent.querySelector('input')
            
            if (contentInput.hasAttribute('readonly')){ //return boolean
                contentInput.removeAttribute('readonly') //here we remove the attribute to make the input editable
                contentInput.focus()  //put cursor in input field immediately
            }

            contentInput.addEventListener('blur' , (e) => { // blur usually use when we use the focus
               contentInput.setAttribute('readonly' , true) //

               // Modifying the data
               todo.content = e.target.value

               localStorage.setItem('todos', JSON.stringify(todos))
            
            })
        })
    })
}

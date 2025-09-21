let inputtext = document.getElementById('inputtext')
let form = document.getElementById('form')
let ul = document.querySelector('.ul')
let themeBtn = document.getElementById('themeBtn')

let editMode = null 

form.addEventListener('submit', (e) => {
    e.preventDefault()

    if (inputtext.value.trim() === '') {
        alert('Iltmos inputga yozing')
        return
    }

    if (editMode) {
        editMode.querySelector('.text').textContent = inputtext.value
        inputtext.value = ''
        editMode = null
        return
    }

    let element = document.createElement('li')
    element.classList.add('li')

    let textSpan = document.createElement('span')
    textSpan.classList.add('text')
    textSpan.textContent = inputtext.value

    let editDelete = document.createElement('div')
    editDelete.classList.add('editDelete')

    let spanEdit = document.createElement('span')
    spanEdit.textContent = '🖋️'

    let spanDelete = document.createElement('span')
    spanDelete.textContent = '🗑️'

    editDelete.appendChild(spanEdit)
    editDelete.appendChild(spanDelete)

    element.appendChild(textSpan)
    element.appendChild(editDelete)

    spanDelete.addEventListener('click', () => {
        element.remove()
    })

    spanEdit.addEventListener('click', () => {
        inputtext.value = textSpan.textContent
        editMode = element
    })

    ul.appendChild(element)
    inputtext.value = ''
})

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark')
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙'
})

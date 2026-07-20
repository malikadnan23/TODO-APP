let inputBox = document.getElementById('input-box')
let listContainer = document.getElementById('list-container')
let Button = document.getElementById('btn')

Button.addEventListener('click', () => {
    if (inputBox.value === "") {
        alert("you must add some task")
    }
    else {
        let li = document.createElement("li")
        li.innerHTML = inputBox.value
        listContainer.appendChild(li)
        let span = document.createElement('span')
        span.innerHTML = "&#10006;"
        li.appendChild(span)
    }
    inputBox.value = ""
     saveData()
})

listContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked')
         saveData()
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove()
        saveData()
    }
})
const saveData = () => {
    localStorage.setItem("Tasks",listContainer.innerHTML)
}
const ShowData = () => {
   listContainer.innerHTML = localStorage.getItem("Tasks")
}
ShowData()
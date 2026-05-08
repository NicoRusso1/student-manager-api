const API_URL = "http://127.0.0.1:8000"

const form = document.getElementById("student-form")
const studentsList = document.getElementById("students-list")
const searchInput = document.getElementById("search")

let allStudents = []

// Obtener estudiantes
async function fetchStudents() {

    const response = await fetch(`${API_URL}/students`)

    const students = await response.json()

    allStudents = students

    renderStudents(students)
}

// Mostrar estudiantes
function renderStudents(students) {

    studentsList.innerHTML = ""

    students.forEach(student => {

        const div = document.createElement("div")

        div.classList.add("student-card")

        div.innerHTML = `
    <h3>${student.name}</h3>
    <p>${student.email}</p>
    <p>${student.career}</p>

    <button onclick="deleteStudent(${student.id})">
        Delete
    </button>

    <button onclick="editStudent(${student.id})">
        Edit
    </button>
`

        studentsList.appendChild(div)
    })
}

// Crear estudiante
form.addEventListener("submit", async (e) => {

    e.preventDefault()

    const studentData = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        career: document.getElementById("career").value
    }

    const response = await fetch(`${API_URL}/students`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(studentData)
    })

    if (response.ok) {

        form.reset()

        // refresca automáticamente
        fetchStudents()
    }
})

// Buscar estudiantes
searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase()

    const filtered = allStudents.filter(student =>
        student.name.toLowerCase().includes(value)
    )

    renderStudents(filtered)
})

// Cargar estudiantes al abrir
fetchStudents()

async function deleteStudent(studentId) {

    await fetch(`${API_URL}/students/${studentId}`, {

        method: "DELETE"
    })

    fetchStudents()
}

async function editStudent(studentId) {

    const newName = prompt("New name:")
    const newEmail = prompt("New email:")
    const newCareer = prompt("New career:")

    if (!newName || !newEmail || !newCareer) {
        return
    }

    await fetch(`${API_URL}/students/${studentId}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: newName,
            email: newEmail,
            career: newCareer
        })
    })

    fetchStudents()
}
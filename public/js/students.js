let studentsList = [];
let editingId = null;

/* Load Students */
async function loadStudents() {

    const response = await fetch("/students");
    studentsList = await response.json();

    let html = `
        <tr>
         <th>ID</th>
         <th>First Name</th>
         <th>Last Name</th>
         <th>Email</th>
         <th>Phone</th>
         <th>Course</th>
         <th>Actions</th>
    </tr>
        </tr>
    `;

    studentsList.forEach(student => {

        html += `
        <tr>
    <td>${student.id}</td>
    <td>${student.first_name}</td>
    <td>${student.last_name}</td>
    <td>${student.email}</td>
    <td>${student.phone}</td>
    <td>${student.course}</td>

    <td>
        <div class="action-buttons">

            <button
                class="update-btn"
                onclick="editStudent(${student.id})">
                Update
            </button>

            <button
                class="delete-btn"
                onclick="deleteStudent(${student.id})">
                Delete
            </button>

        </div>
    </td>
</tr>
        `;
    });

    document.getElementById("studentsTable").innerHTML = html;
}

/* Main Save Function */
async function saveStudent() {

    if (editingId === null) {
        await addStudent();
    } else {
        await updateStudent();
    }
}

/* Add Student */
async function addStudent() {

    const student = getFormData();

    await fetch("/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    clearForm();
    await loadStudents();
}

/* Edit Student */
function editStudent(id) {

    const student =
        studentsList.find(s => s.id == id);

    if (!student) return;

    document.getElementById("firstName").value =
        student.first_name;

    document.getElementById("lastName").value =
        student.last_name;

    document.getElementById("email").value =
        student.email;

    document.getElementById("phone").value =
        student.phone;

    document.getElementById("course").value =
        student.course;

    editingId = id;

    document.getElementById("saveBtn").innerText =
        "Update Student";
}

/* Update Student */
async function updateStudent() {

    const student = getFormData();

    const response = await fetch(
        `/students/${editingId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        }
    );

    if (!response.ok) {
        alert("Failed to update student");
        return;
    }

    editingId = null;

    document.getElementById("saveBtn").innerText =
        "Add Student";

    clearForm();

    await loadStudents();
}

/* Delete Student */
async function deleteStudent(id) {

    await fetch(`/students/${id}`, {
        method: "DELETE"
    });

    if (editingId === id) {
        editingId = null;

        document.getElementById("saveBtn").innerText =
            "Add Student";

        clearForm();
    }

    await loadStudents();
}

/* Get Form Data */
function getFormData() {

    return {
        first_name:
            document.getElementById("firstName").value.trim(),

        last_name:
            document.getElementById("lastName").value.trim(),

        email:
            document.getElementById("email").value.trim(),

        phone:
            document.getElementById("phone").value.trim(),

        course:
            document.getElementById("course").value.trim()
    };
}

/* Clear Form */
function clearForm() {

    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("course").value = "";
}

/* Initial Load */
loadStudents();
// POST Elements
const postButton = document.getElementById("postBtn");
const nameInput = document.getElementById("name");

// GET Elements
const getAllButton = document.getElementById("getAllBtn");

// =======================
// CREAR PROFESOR
// =======================
postButton.addEventListener('click', async function () {

    const data = {
        nombre: nameInput.value,
        titulo: "Ingeniero",
        estado: "activo"
    };

    try {
        const response = await fetch('/api/profesores', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        document.getElementById('postSqlResult').innerText =
            "Profesor creado con ID: " + result.id;

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('postSqlResult').innerText =
            'Error al enviar datos';
    }
});


// =======================
// LISTAR PROFESORES
// =======================
getAllButton.addEventListener('click', async function () {

    try {
        const response = await fetch('/api/profesores');
        const data = await response.json();

        const list = document.getElementById('getAllResult');
        list.innerHTML = '';

        if (data.length === 0) {
            list.innerHTML = '<li>No hay profesores</li>';
            return;
        }

        data.forEach(profesor => {
            const li = document.createElement('li');

            // 🔥 CORRECCIÓN AQUÍ
            li.textContent =
                `ID: ${profesor.id_teacher} - Nombre: ${profesor.nombre} - Estado: ${profesor.estado}`;

            list.appendChild(li);
        });

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('getAllResult').innerHTML =
            '<li>Error al obtener datos</li>';
    }
});


// =======================
// CREAR TESIS
// =======================
const createTesisBtn = document.getElementById("createTesisBtn");
const tituloInput = document.getElementById("titulo");
const tutorInput = document.getElementById("tutor");

createTesisBtn.addEventListener('click', async function () {

    const data = {
        titulo: tituloInput.value,
        id_tutor: tutorInput.value
    };

    try {
        const response = await fetch('/api/tesis', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        document.getElementById('tesisResult').innerText =
            "Tesis creada con ID: " + result.id;

    } catch (error) {
        console.error(error);
        document.getElementById('tesisResult').innerText =
            "Error al crear tesis";
    }
});


// =======================
// LISTAR TESIS
// =======================
const getTesisBtn = document.getElementById("getTesisBtn");

getTesisBtn.addEventListener('click', async function () {

    try {
        const response = await fetch('/api/tesis');
        const data = await response.json();

        const list = document.getElementById('tesisList');
        list.innerHTML = '';

        if (data.length === 0) {
            list.innerHTML = '<li>No hay tesis</li>';
            return;
        }

        data.forEach(tesis => {
            const li = document.createElement('li');

            li.textContent =
                `ID: ${tesis.id} - ${tesis.titulo} - Estado: ${tesis.estado}`;

            list.appendChild(li);
        });

    } catch (error) {
        console.error(error);
    }
});
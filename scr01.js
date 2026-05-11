console.log("JS cargado correctamente");
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM listo");
    const form = document.getElementById('form01');
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name01 = document.getElementById('name01').value;
        const email01 = document.getElementById('email01').value;
        const personal_identification01 = document.getElementById('personal_identification01').value;
        const password01 = document.getElementById('password01').value;
        try {
            const res01 = await fetch("http://localhost:3000/api/datos", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({name01, email01, personal_identification01, password01}) 
            });
            let data01 = {};
            if (res01.status !== 204) {
                data01 = await res01.json();
            }
            if (!res01.ok) {
                alert(data01.error || "Error en el registro");
            } else {
                alert(data01.mensaje || "Registro exitoso");
            }
        } catch (error) {
            console.error("Error",error);
            alert("It could not connect to the server");
        }
    });
});
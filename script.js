
        let datosUsuario = {};

        function empezarLaboratorio() {
            let nombre = prompt("¿Cómo te llamas?");
            let edad = prompt("¿Cuántos años tienes?");
            let ciudad = prompt("¿De qué ciudad eres?");
            
            edad = Number(edad);
            datosUsuario = { nombre, edad, ciudad };
            
            alert("Datos recopilados:\nNombre: " + nombre + "\nEdad: " + edad + "\nCiudad: " + ciudad);
            
            if (edad >= 18) {
                alert("Puedes votar 🗳️");
            } else {
                alert("Aún no puedes votar 🧒");
            }
            
            let temperatura = Number(prompt("¿Qué temperatura hace hoy?"));
            datosUsuario.temperatura = temperatura;
            
            if (temperatura < 15) {
                alert("Hace frío, ponte abrigo 🧥");
            } else if (temperatura <= 25) {
                alert("Clima templado, usa casaca ligera 🧢");
            } else {
                alert("Hace calor, usa polo y gorra ☀️");
            }
            
            let clave = prompt("Crea una contraseña:");
            
            if (clave.length >= 6) {
                alert("Contraseña válida ✅");
            } else {
                alert("Contraseña muy corta ❌");
            }
            
            if (edad < 13) {
                alert("Eres un niño 🧒");
            } else if (edad <= 17) {
                alert("Eres un adolescente 👦");
            } else {
                alert("Eres un adulto 👨‍🦱");
            }
            
            if (edad > 18 && temperatura < 15) {
                alert("Adulto con frío: lleva abrigo extra 🧣");
            }
            
            let resumen = "🎉 LABORATORIO COMPLETADO!\n\n";
            resumen += "📊 Resumen:\n";
            resumen += "👤 Nombre: " + nombre + "\n";
            resumen += "🎂 Edad: " + edad + " años\n";
            resumen += "🏙️ Ciudad: " + ciudad + "\n";
            resumen += "🌡️ Temperatura: " + temperatura + "°\n\n";
            resumen += "✅ Todos los pasos completados!";
            
            alert(resumen);
        }

        function validarVoto() {
            let edad = Number(prompt("¿Cuántos años tienes?"));
            
            if (edad >= 18) {
                alert("Puedes votar 🗳️");
            } else {
                alert("Aún no puedes votar 🧒");
            }
        }

        function recomendarRopa() {
            let temperatura = Number(prompt("¿Qué temperatura hace hoy?"));
            
            if (temperatura < 15) {
                alert("Hace frío, ponte abrigo 🧥");
            } else if (temperatura <= 25) {
                alert("Clima templado, usa casaca ligera 🧢");
            } else {
                alert("Hace calor, usa polo y gorra ☀️");
            }
        }

        function validarContrasena() {
            let clave = prompt("Crea una contraseña:");
            
            if (clave.length >= 6) {
                alert("Contraseña válida ✅");
            } else {
                alert("Contraseña muy corta ❌");
            }
        }

        function clasificarEdad() {
            let edad = Number(prompt("¿Cuántos años tienes?"));
            
            if (edad < 13) {
                alert("Eres un niño 🧒");
            } else if (edad <= 17) {
                alert("Eres un adolescente 👦");
            } else {
                alert("Eres un adulto 👨‍🦱");
            }
        }

        function condicionesCombinadas() {
            let edad = Number(prompt("¿Cuántos años tienes?"));
            let temperatura = Number(prompt("¿Qué temperatura hace?"));
            
            if (edad > 18 && temperatura < 15) {
                alert("Adulto con frío: lleva abrigo extra 🧣");
            } else {
                alert("No se cumple la condición especial");
            }
        }
    
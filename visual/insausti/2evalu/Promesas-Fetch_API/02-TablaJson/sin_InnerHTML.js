

var contenido = document.querySelector('#contenido');

        function traer() {
            fetch('tabla.json')
                .then(res => res.json())
                .then(datos => {
                    console.log(datos);
                    tabla(datos);
                });
        }
        function tabla(datos) {
            // Limpiar el contenido actual de la tabla
            //contenido.innerHTML = '';

            // Crear un fragmento de documento para mejorar el rendimiento
            const fragment = document.createDocumentFragment();

            for (let valor of datos) {
                // Crear una nueva fila para la tabla
                const tr = document.createElement('tr');

                // Crear celdas para cada dato
                const th = document.createElement('th');
                th.setAttribute('scope', 'row');
                th.textContent = valor.id;

                const tdNombre = document.createElement('td');
                tdNombre.textContent = valor.nombre;

                const tdEmail = document.createElement('td');
                tdEmail.textContent = valor.email;

                const tdEstado = document.createElement('td');
                tdEstado.textContent = valor.estado ? "Activo" : "Eliminado";

                // Añadir las celdas a la fila
                tr.appendChild(th);
                tr.appendChild(tdNombre);
                tr.appendChild(tdEmail);
                tr.appendChild(tdEstado);

                // Añadir la fila al fragmento
                fragment.appendChild(tr);
            }

            // Finalmente, añadir todo el fragmento al contenido
            contenido.appendChild(fragment);
        }
 // Elementos del DOM
        const textarea = document.getElementById('nuevo-post');
        const btnPublicar = document.getElementById('publicar');
        const listaPosts = document.getElementById('lista-post');
        const contador = document.getElementById('contador');

        // Array para almacenar los posts
        let posts = [];

        // Función para actualizar el contador de caracteres
        function actualizarContador() {
            const longitud = textarea.value.length;
            const caracteresRestantes = 280 - longitud;
            contador.textContent = `${caracteresRestantes}/280`;
            
            if (caracteresRestantes < 0) {
                contador.classList.add('alerta');
                btnPublicar.disabled = true;
            } else if (longitud === 0) {
                contador.classList.remove('alerta');
                btnPublicar.disabled = true;
            } else {
                contador.classList.remove('alerta');
                btnPublicar.disabled = false;
            }
        }

        // Función para publicar un post
        function publicarPost() {
            const texto = textarea.value.trim();
            
            // Validar que no esté vacío
            if (texto === '') {
                alert('No puedes publicar un post vacío');
                return;
            }
            
            if (texto.length > 280) {
                alert('El post no puede exceder los 280 caracteres');
                return;
            }
            
            // Crear objeto post con ID único
            const post = {
                id: Date.now(),
                texto: texto,
                fecha: new Date().toLocaleString()
            };
            
            // Añadir al array al principio
            posts.unshift(post);
            
            // Limpiar textarea
            textarea.value = '';
            actualizarContador();
            
            // Renderizar posts
            renderizarPosts();
            
            // Guardar en localStorage
            guardarPosts();
        }

        // Función para eliminar un post
        function eliminarPost(id) {
            if (confirm('¿Estás seguro de que quieres eliminar este post?')) {
                posts = posts.filter(post => post.id !== id);
                renderizarPosts();
                guardarPosts();
            }
        }

        // Función para mostrar los posts
        function renderizarPosts() {
            // Limpiar lista
            listaPosts.innerHTML = '';
            
            // Si no hay posts, mostrar mensaje
            if (posts.length === 0) {
                listaPosts.innerHTML = '<p>No hay posts publicados todavía</p>';
                return;
            }
            
            // Crear elementos para cada post
            posts.forEach(post => {
                const divPost = document.createElement('div');
                divPost.className = 'post';
                divPost.innerHTML = `
                    <p>${post.texto}</p>
                    <small>${post.fecha}</small>
                    <button class="eliminar" data-id="${post.id}" aria-label="Eliminar post">×</button>
                `;
                listaPosts.appendChild(divPost);
            });
        }

        // Función para guardar posts en localStorage
        function guardarPosts() {
            localStorage.setItem('posts', JSON.stringify(posts));
        }

        // Función para cargar posts desde localStorage
        function cargarPosts() {
            const postsGuardados = localStorage.getItem('posts');
            if (postsGuardados) {
                posts = JSON.parse(postsGuardados);
                renderizarPosts();
            }
        }

        // Event Listeners
        btnPublicar.addEventListener('click', publicarPost);

        textarea.addEventListener('input', actualizarContador);

        textarea.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey && !btnPublicar.disabled) {
                e.preventDefault();
                publicarPost();
            }
        });

        listaPosts.addEventListener('click', function(e) {
            if (e.target.classList.contains('eliminar')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                eliminarPost(id);
            }
        });

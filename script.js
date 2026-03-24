<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Mesa de Ayuda Feliciana</title>
<link rel="stylesheet" href="style.css">
</head>

<body>

<!-- HEADER CON LOGO -->
<header class="header">
    <h1>Mesa de ayuda Feliciana</h1>
    <img src="img/logo.png" alt="Logo Colegio" class="logo">
</header>

<div class="container">

<p class="intro">
Estimado(a), gracias por participar en el formulario de consultas. 
A continuación, complete los datos solicitados y formule su consulta.
</p>

<form>

<h2>Nuevo Ticket</h2>
<p>(*) Campos obligatorios</p>

<!-- DATOS PERSONALES -->
<h3>1. Datos personales</h3>

<label>Tipo de documento</label>
<select required>
<option>DNI</option>
<option>Carné de extranjería</option>
</select>

<label>Número de documento</label>
<input type="text" required>

<label>Nombres completos</label>
<input type="text" required>

<label>Apellidos completos</label>
<input type="text" required>

<!-- CONTACTO -->
<h3>2. Datos de contacto</h3>

<label>Departamento</label>
<select id="departamento" onchange="cargarProvincias()" required>
<option value="">Seleccione</option>
<option>Lima</option>
<option>Arequipa</option>
<option>Cusco</option>
<option>Piura</option>
<option>La Libertad</option>
</select>

<label>Provincia</label>
<select id="provincia" onchange="cargarDistritos()" required>
<option value="">Seleccione</option>
</select>

<label>Distrito</label>
<select id="distrito" required>
<option value="">Seleccione</option>
</select>

<label>Correo electrónico</label>
<input type="email" required>

<label>Número de celular</label>
<input type="text" required>

<!-- CONSULTA -->
<h3>3. Datos de la consulta</h3>

<label>Tipo de usuario</label>
<select>
<option>Docente</option>
<option>Directivo</option>
<option>Especialista</option>
<option>Padre de familia</option>
<option>Estudiante</option>
</select>

<label>Descripción de la consulta (*)</label>
<textarea required></textarea>

<label>Adjuntar archivo</label>
<input type="file">

<button type="submit">Enviar y registrar ticket</button>

</form>

</div>

<script src="script.js"></script>

</body>
</html>
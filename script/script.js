// ==================== VALIDAR EMAIL ====================
function validarEmail() {
    const email = document.getElementById('emailInput').value;
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const resultado = regex.test(email) ? 'válido' : 'inválido';
    document.getElementById('emailResultado').innerHTML = `email ${resultado}`;
}

// ==================== CALCULAR IMC ====================
function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    
    if (!peso || !altura || altura === 0) {
        document.getElementById('imcResultado').innerHTML = 'ingresa valores válidos';
        return;
    }
    
    const imc = peso / (altura * altura);
    let categoria = '';
    
    if (imc < 18.5) categoria = 'bajo peso';
    else if (imc < 25) categoria = 'normal';
    else if (imc < 30) categoria = 'sobrepeso';
    else categoria = 'obesidad';
    
    document.getElementById('imcResultado').innerHTML = `${imc.toFixed(2)} - ${categoria}`;
}

// ==================== CONVERTIR MONEDA ====================
function convertirMoneda() {
    const cantidad = parseFloat(document.getElementById('qtValor').value);
    const tipo = document.getElementById('tipoConversionQ').value;
    const tasa = 7.8;
    
    if (!cantidad) {
        document.getElementById('monedaResultado').innerHTML = 'ingresa una cantidad';
        return;
    }
    
    if (tipo === 'QaD') {
        const resultado = cantidad / tasa;
        document.getElementById('monedaResultado').innerHTML = `${cantidad} gtq = ${resultado.toFixed(2)} usd`;
    } else {
        const resultado = cantidad * tasa;
        document.getElementById('monedaResultado').innerHTML = `${cantidad} usd = ${resultado.toFixed(2)} gtq`;
    }
}

// ==================== CONTAR VOCALES ====================
function contarVocales() {
    const texto = document.getElementById('textoVocales').value;
    const vocales = texto.match(/[aeiouáéíóúüAEIOUÁÉÍÓÚÜ]/g);
    const total = vocales ? vocales.length : 0;
    document.getElementById('vocalesResultado').innerHTML = `vocales: ${total}`;
}

// ==================== NÚMERO PRIMO ====================
function esPrimo() {
    let num = parseInt(document.getElementById('numPrimo').value);
    
    if (isNaN(num) || num < 2) {
        document.getElementById('primoResultado').innerHTML = 'número mayor o igual a 2';
        return;
    }
    
    let primo = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            primo = false;
            break;
        }
    }
    
    document.getElementById('primoResultado').innerHTML = primo ? `${num} es primo` : `${num} no es primo`;
}

// ==================== FACTORIAL ====================
function calcularFactorial() {
    let num = parseInt(document.getElementById('numFactorial').value);
    
    if (isNaN(num) || num < 0) {
        document.getElementById('factorialResultado').innerHTML = 'número no negativo';
        return;
    }
    
    let factorial = 1;
    for (let i = 2; i <= num; i++) factorial *= i;
    
    document.getElementById('factorialResultado').innerHTML = `${num}! = ${factorial.toLocaleString()}`;
}

// ==================== TEMPERATURA ====================
function convertirTemperatura() {
    const valor = parseFloat(document.getElementById('tempValor').value);
    const tipo = document.getElementById('tipoTemp').value;
    
    if (isNaN(valor)) {
        document.getElementById('tempResultado').innerHTML = 'ingresa un valor';
        return;
    }
    
    if (tipo === 'CtoF') {
        const resultado = (valor * 9/5) + 32;
        document.getElementById('tempResultado').innerHTML = `${valor}°c = ${resultado.toFixed(2)}°f`;
    } else {
        const resultado = (valor - 32) * 5/9;
        document.getElementById('tempResultado').innerHTML = `${valor}°f = ${resultado.toFixed(2)}°c`;
    }
}

// ==================== CARNÉ ESTUDIANTIL ====================
function validarCarne() {
    const carne = document.getElementById('carneInput').value;
    const regex = /^\d{4}-\d{5}$/;
    const valido = regex.test(carne);
    
    document.getElementById('carneResultado').innerHTML = valido ? 'formato válido' : 'usa aaaa-nnnnn';
}

// ==================== DESCUENTO ====================
function calcularPorcentajeDescuento() {
    const original = parseFloat(document.getElementById('precioOriginal').value);
    const final = parseFloat(document.getElementById('precioFinal').value);
    
    if (!original || !final || original <= 0) {
        document.getElementById('descuentoResultado').innerHTML = 'precios válidos';
        return;
    }
    
    const descuento = ((original - final) / original) * 100;
    document.getElementById('descuentoResultado').innerHTML = `${descuento.toFixed(2)}% de descuento`;
}

// ==================== INVERTIR CADENA ====================
function invertirCadena() {
    const texto = document.getElementById('textoInvertir').value;
    const invertido = texto.split('').reverse().join('');
    document.getElementById('invertidoResultado').innerHTML = `"${invertido}"`;
}

// ==================== CONTRASEÑA ALEATORIA ====================
function generarContrasena() {
    let longitud = parseInt(document.getElementById('longitudPass').value);
    
    if (isNaN(longitud) || longitud < 4) {
        document.getElementById('passResultado').innerHTML = 'longitud mínima 4';
        return;
    }
    
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let pass = '';
    for (let i = 0; i < longitud; i++) {
        pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    document.getElementById('passResultado').innerHTML = pass;
}

// ==================== VALIDAR FECHA ====================
function validarFecha() {
    const fecha = document.getElementById('fechaInput').value;
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = fecha.match(regex);
    
    if (!match) {
        document.getElementById('fechaResultado').innerHTML = 'usa dd/mm/aaaa';
        return;
    }
    
    const dia = parseInt(match[1]);
    const mes = parseInt(match[2]);
    const anio = parseInt(match[3]);
    const fechaObj = new Date(anio, mes - 1, dia);
    
    const valida = fechaObj.getFullYear() === anio && 
                   fechaObj.getMonth() === mes - 1 && 
                   fechaObj.getDate() === dia;
    
    document.getElementById('fechaResultado').innerHTML = valida ? 'fecha válida' : 'fecha inválida';
}

// ==================== PROMEDIO ====================
function calcularPromedio() {
    const input = document.getElementById('arregloPromedio').value;
    const numeros = input.split(',').map(Number).filter(n => !isNaN(n));
    
    if (numeros.length === 0) {
        document.getElementById('promedioResultado').innerHTML = 'escribe números separados por coma';
        return;
    }
    
    const suma = numeros.reduce((a, b) => a + b, 0);
    const promedio = suma / numeros.length;
    
    document.getElementById('promedioResultado').innerHTML = `${promedio.toFixed(2)}`;
}

// ==================== MAYOR Y MENOR ====================
function encontrarMayorMenor() {
    const input = document.getElementById('arregloMinMax').value;
    const numeros = input.split(',').map(Number).filter(n => !isNaN(n));
    
    if (numeros.length === 0) {
        document.getElementById('minMaxResultado').innerHTML = 'ingresa números separados por coma';
        return;
    }
    
    const mayor = Math.max(...numeros);
    const menor = Math.min(...numeros);
    
    document.getElementById('minMaxResultado').innerHTML = `mayor ${mayor}  |  menor ${menor}`;
}

// ==================== FORMATEAR DPI ====================
function formatearDPI() {
    const dpi = document.getElementById('dpiInput').value.replace(/\D/g, '');
    
    if (dpi.length !== 13) {
        document.getElementById('dpiResultado').innerHTML = 'se necesitan 13 dígitos';
        return;
    }
    
    const formateado = `${dpi.substring(0, 4)} ${dpi.substring(4, 8)} ${dpi.substring(8, 12)} ${dpi.substring(12)}`;
    document.getElementById('dpiResultado').innerHTML = formateado;
}
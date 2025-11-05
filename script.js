alert('Hola Mundo') 

setTimeout(()=>{

  alert("Hola Mundo");

} ,50);


setTimeout(()=>{

  //Defino las variables a utilizar
  const nombre = prompt("Ingresa Tu Nombre");
  const apellido = prompt("Ingresa Tu Apellido");
  const edad = Number(prompt("Ingresa Tu Edad"));

  //Variable que guarda el mensage generado
  let mensaje;

  //Genero mensaje de acuerdo a la edad ingresada 
  if (edad <18) {
    mensaje = "No tienes permitida la entrada!";
  } else if (edad === 18){
    mensaje = "Puedes ingresar solo por 2 horas";
  } else {
    mensaje = "Puedes ingresar tranquilamente";
  }

  //Impresion de resultados
  alert(`${nombre} ${apellido} \npor tener ${edad} años, \n${mensaje}`);
}, 500);
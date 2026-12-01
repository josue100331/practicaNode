const fs = require("fs");

fs.readFile("excelPractica.csv", "utf-8", (error, data) => {
    if (error) {

        console.log("el archivo no existe")

        return;
    };

    const lista = data.split("\r\n") //le llamo lista porque es donde se almacena el listado sin el carácter.

    const cabeceras = lista[0];
    const filas = lista.slice(1);

    console.log(cabeceras)
    console.log(filas);

    const cabecera = cabeceras.split(",")

    console.log(cabecera)

    const listadoPersonajes = []

    filas.forEach((fila) => {

        const valores = fila.split(",")


        const personajes = {}

        for (let i = 0; i < cabecera.length; i++) {

            personajes[cabecera[i]] = valores[i]

        }

        listadoPersonajes.push(personajes)


    })

    const listaFinal = JSON.stringify(listadoPersonajes, null, 2)

    fs.writeFile("listaFinal.json", listaFinal, (error) => {
        if(error){
             console.log("el archivo no se ha creado")

        return;
        
        } console.log("exito")
    })

});










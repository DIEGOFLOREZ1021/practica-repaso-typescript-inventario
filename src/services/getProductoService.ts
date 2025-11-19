import { productos } from "../data/info";


export function getProducto(id: number|undefined): Promise<string> {
    console.log("-----------------------------");
    console.log("Llamada a la funcion GET PRODUCTO" );
    console.log("-----------------------------");

    const promesa = new Promise((resolve, reject)=>{
        //VAMOS A SIMULAR LA LATENCIA DE UNA PETICCION AÑADIENDO DELAY CON SETIMEOUT
        setTimeout(()=>{
            const producto = productos.find(p => p.id === id);

            if(producto){
                resolve(producto);
            }else{
                reject('El producto con el id '+id+' no existe');
            }
        },800);
    });
    return promesa as Promise<string>;
}
import { productos } from "../data/info";
import { Producto } from "../domain/entities/producto";


export function getProductosPorCategoria(categoria: string|undefined): Promise<Producto[]> {
    console.log("-----------------------------");
    console.log("Llamada a la funcion GET PRODUCTO" );
    console.log("-----------------------------");

    const lista : Producto[]= [];

    const promesa = new Promise((resolve, reject)=>{
        //VAMOS A SIMULAR LA LATENCIA DE UNA PETICCION AÑADIENDO DELAY CON SETIMEOUT
        setTimeout(()=>{

            for(const p of productos){
                if(p.categoria === categoria){
                    lista.push(p);
                }
            }
            //const producto = productos.find(p => p.categoria === categoria);

            if(lista){
                resolve(lista);
            }else{
                reject('Ningun producto fue encontrado por la categoria: '+categoria);
            }
        },1000);
    });
    return promesa as Promise<Producto[]>;
}
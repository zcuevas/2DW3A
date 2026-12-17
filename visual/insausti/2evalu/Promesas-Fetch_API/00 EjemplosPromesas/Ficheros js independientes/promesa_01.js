const data=[
    {id:1,name:"Juan"},
    {id:2,name:"Ana"},
    {id:3,name:"Luis"}
];

//3.-Usando Promesas para manejar asincronía
function getData(){
    return new Promise((resolve,reject)=>{
        // Simulando un error
        if(data.length===0){
            reject("Hubo un error al obtener los datos");
            return;
        }
        // Simulando una operacion asincrona con setTimeout
        setTimeout(()=>{
            resolve(data);
        },3000);
    });
}

getData()
    .then((result)=>{
        console.log(result);
    })
    .catch((error)=>{
        console.log("Error:",error);
    })
    .finally(()=>{
        console.log("Esto se ejecuta siempre")
    })
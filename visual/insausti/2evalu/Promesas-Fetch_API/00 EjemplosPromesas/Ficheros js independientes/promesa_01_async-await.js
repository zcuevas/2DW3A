const data=[
    {id:1,name:"Juan"},
    {id:2,name:"Ana"},
    {id:3,name:"Luis"}
];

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

//4.-Usando async/await para manejar asincronía
async function fetchData(){
    try{
        const result = await getData();
        console.log(result);
    }catch(error){
        console.log("Error:",error);
    }
}
fetchData();
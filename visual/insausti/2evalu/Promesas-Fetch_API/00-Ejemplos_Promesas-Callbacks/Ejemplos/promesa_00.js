const data=[
    {id:1,name:"Juan"},
    {id:2,name:"Ana"},
    {id:3,name:"Luis"}
];
//0.-Esto no es asincrono, es sincrono
const getData_0=()=>data;

console.log(getData_0());


//1.-simulamos una operacion asincrona con setTimeout
function getData_1(){
    setTimeout(() => {
        return data;
    },2000);
}

console.log(getData_1())//undefined porque el return esta dentro del setTimeout



//2.-Esto es asincrono, usa un timeout para simular una operacion que tarda tiempo
function getData_2(){
    setTimeout(() => {
        console.log(data);
    }, 2000);
}

console.log(getData_2())//undefined porque el return esta dentro del setTimeout. Pero a los 2 segundos aparece el array
getData_2();//funciona porque el console esta dentro del setTimeout
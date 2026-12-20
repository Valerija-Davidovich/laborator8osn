function task1(){
return new Promise(resolve=>{
    setTimeout(()=>{
    resolve("Загрузка данных завершена");
}, 2000);
});
}

function task2(){
  return new Promise(resolve=>{
    setTimeout(()=>{
    resolve("Обработка данных завершена");
}, 2000);
});
}

function task3(){
  return new Promise(resolve=>{
    setTimeout(()=>{
    resolve("Сохранение данных завершено");
}, 2000);
});
}

async function startTasks(){
    const result1=await task1();
console.log(result1);
const result2=await task2();
console.log(result2);
const result3=await task3();
console.log(result3);
}
startTasks();

function getPosts(){
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response=>response.json())
.then(data=>{
    data.forEach(post=>{
        console.log(post.title);
    });
})
.catch(error=>{
    console.error("Ошибка запроса", error);
});
}
getPosts();

async function getCurrency() {
    const response = await fetch("https://belarusbank.by/api/kursExchange?city=Минск");
    const rates = await response.json();

    console.log("Курсы валют:", rates);
}

getCurrency();
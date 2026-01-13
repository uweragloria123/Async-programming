//const promise= new Promise((resolve,reject)=>{
   // setTimeout(()=>resolve("data loading successful"))
//},2000);
//promise.then(message=>{
//console.log(message)
//});





//const promise=new Promise((resolve,reject)=>{
    //setTimeout(()=>reject("Error:failed to load data"))
//},3000);

//promise.then(message=>{
   // console.log(message)
//})

//.catch(error=>{
  //  console.log(error)
//});




const isLoggedIn=true;
const promise=new Promise((resolve,reject)=>{
    
    if(isLoggedIn){
        resolve("user is logged in!");
    }else{
        reject("user is not logged in!");
    }
});
promise.then(result=>{
    console.log(result)
})
.catch(error=>{
    console.log(error)
});

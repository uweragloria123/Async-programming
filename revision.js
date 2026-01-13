/*async function fetchData(url){
    const controller=new AbortController();
    const time= setTimeout(() => {controller.abort()
        
    }, 10);
    try{
        const respo= await fetch(url,{signal:controller.signal});
        clearTimeout(time)
        return await respo.json
    }catch(error){
        if(error.name==="abort error"){
            console.log("the fetch request was aborted")
        }else{
            console.log(" fetch data failed:",error)
        }
        
    }

}
const result= fetchData('https://www.programiz.com/javascript/online-compiler/')
console.log(result)*/



let number=0
function displayNumber(){
    number++;
    console.log(number)
}
 const time=setInterval(displayNumber,2000)
 setTimeout(()=>{
    clearInterval(time)
    console.log('displaying numbers stopped')
 },5000)

/*async function getData(){
    try{
        const response= await fetch('https://www.programiz.com/javascript/online-compiler/')
        const data= await response.json()
        console.log(data)
    }
    catch(error){
        console.log('fetching data error',error)
    }
}
getData();*/



/*const url= 'https://api.thenewapi.com/v1/news/top?api-token=gloria'

async function getdata(){

    const response =await fetch(url)
    const data = await response.json()
    
    console.log(data)
}
getdata()*/

/*
async function fetchData(url,option={},retries=3){
    try{
        const response= await fetch(url,option)
        if(!response.ok){
            throw new Error(`HTTP request failed:${response.status}`)
        }
        return response.json();
    }
    catch(error){
        if(retries>0){
            console.log(`attempt left retries:${retries}`)
            return fetchData(url,{},retries-1)
        }
throw new Error (`failed after retries:${error.message}`)

    }
}fetchData('https://jsonplaceholder.typicode.com/posts/1').then((data)=>console.log(data)).catch((error)=>console.error(error))*/

function fetchWithRetry(url, retries = 3) {
  return new Promise(async (resolve, reject) => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      resolve(data);   // Return successful result
    } 
    catch (error) {
      if (retries > 0) {
        console.log(`Retrying... attempts left: ${retries}`);
        resolve(fetchWithRetry(url, retries - 1)); 
      } else {
        reject(`Failed after retries: ${error.message}`);
      }
    }
  });
}

async function fetchWithTimeout(url){
  const controller=new AbortController()
  const timer=setTimeout(()=>{controller.abort()},10)
  try{
    const response=await fetch(url,{signal:controller.signal})
    clearTimeout(timer)
    if(!response.ok){
      throw new Error(`HTTP error:${response.status}`)
    }
    return await response.json()

  }catch(error){
    if(error.name==='abort error'){
      throw new Error('request was aborted')
    }
return error
  }
}fetchWithTimeout('https://jsonplaceholder.typicode.com/todos/1').then((data)=>console.log(data)).catch((error)=>console.log(error))

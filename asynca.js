function registerData(){
    return new Promise(()=>{

   setInterval(()=>{
    console.log("Ristered Data");
   },5000);
 });
 
}
async function displayData () {
    console.log("Fetching Data");
       let result = await registerData();
       console.log(result);
    
}
displayData();

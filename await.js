async function studentLogin() {
    try{
        console.log("Checking student login");
        let email = "ram@gmail.com";
        password = "ram@123";
        if(email==="ram@gmail.com" && password ==="ram@1523"){
            console.log("login successful");
        }
        else{
            console.log ("email and password incorrect");
        }
    }
        catch(error){
            console.log("Error", error.message);
        }
        finally{
            console.log("Process completed");
        }   

        
    }
    studentLogin();

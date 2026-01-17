import { useState }  from "react";

function SignupForm(){

    const[name, setName]= useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword]=useState("");

    const handleSubmit =(e)=>{e.preventDefault();
        if(name===""||email===""||password===""){
            alert("all fields are required");
            return;
        }
        alert(`signup successful
            Name:${name}
            Email:${email}`);
    }
    return(
        <div>
            <h2>Signup Form</h2>
            <form onSubmit={handleSubmit}>
                <input type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e)=>setName(e.target.value)} />
                <br />
                <input type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)} />
                <br />
                <input type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)} />
                <br />
                <button type="submit">signup</button>
            </form>
        </div>
    )
}
export default SignupForm;
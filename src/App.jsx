export default function App(){

   // const email = formData.get("email");
    // const password = formData.get("password");
    // const description = formData.get("description");
    // const employmentStatus = formData.get("employmentStatus");
    // const dietaryRestriction = formData.getAll("dietaryRestrictions");
    // const favColor = formData.get("favColor");
    //  console.log(email);
    //  console.log(password);
    //  console.log(description);
    //  console.log(employmentStatus);
    //  console.log(dietaryRestriction);
    // console.log(favColor);

  function signUp(formData){
    const data = Object.fromEntries(formData);
    const dietaryRestrictions = formData.getAll("dietaryRestrictions");
    const allData = {
      ...data,
      dietaryRestrictions
    }
       console.log(allData);
  }

  return(
    <div className="signUp">
      
    <form action={signUp}>
      <h1>Signup form</h1>

        <label htmlFor="email">Email:</label>
        <input type="email" name="email" defaultValue="abc@gmail.com"/>

        <label htmlFor="password">Password:</label>
        <input type="password" name="password"  defaultValue="Password@123"/>

        <label htmlFor="description">Description:</label>
        <textarea name="description" id="description" defaultValue="This is a description"></textarea>
        
        <fieldset>
              
           <legend>Employment Status</legend>
           <label htmlFor="employmentStatus">
        <input type="radio" name="employmentStatus" value="Unemployed"/>
        Unemployed
        </label>

        <label htmlFor="employmentStatus">
        <input type="radio" name="employmentStatus" value="Part-time"/>
        Part-time
        </label>

         <label htmlFor="employmentStatus">
        <input type="radio" name="employmentStatus" defaultChecked={true} value="Full-time"/>
        Full-time
        </label>
        </fieldset>

         <fieldset>
              
           <legend>Dietary restrictions:</legend>
           <label htmlFor="employmentStatus">
        <input type="checkbox" name="dietaryRestrictions" value="Kohser"/>
        Kohser
        </label>

        <label htmlFor="employmentStatus">
        <input type="checkbox" name="dietaryRestrictions" value="Vegan"/>
        Vegan
        </label>

         <label htmlFor="employmentStatus">
        <input type="checkbox" name="dietaryRestrictions" defaultChecked={true} value="Gluten-free"/>
        Gluten-free
        </label>
        </fieldset>

        <label htmlFor="favColor">What is your favourite color</label>
        <select name="favColor" id="favColor" defaultValue="" required>
           <option value="" disabled>--choose a color---</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="yellow">Yellow</option>
          <option value="indigo">Indigo</option>
          <option value="pink">Pink</option>
        </select>
         
        <button>Submit</button>
    </form>
    </div>
  
  )
}
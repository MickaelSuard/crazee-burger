import { useRef } from "react";


function App() {

  const myForm = useRef<HTMLFormElement>(null)
  const resetForm = () => {

    console.log(myForm.current);
    if(myForm.current) {
      const firstName = myForm.current.elements.namedItem("firstName")?.value;
      if(firstName)
      {
        alert("Bonjour " + firstName);
      }
      console.log(firstName);
    }
    myForm.current?.reset();

  }

  return (
    <>
      <h1>Bienvenue chez nous</h1>
      <h2>Connectez-vous</h2>
      <form ref={myForm} onSubmit={(e) => e.preventDefault()}>
        <input id="firstName" type="text" placeholder="Entrez votre prénom" />
        <button type="submit" onClick={resetForm}>Accédez à votre espace</button>
      </form>
    </>
  )
}

export default App

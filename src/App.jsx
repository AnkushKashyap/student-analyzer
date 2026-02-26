import { useState } from 'react'
import './App.css'

function App() {
  const [grade, setGrade] = useState("")
  const [name, setName] = useState("")
  const [marks, setMarks] = useState("")
  const [error, setError] = useState("")

  function condition(e){
 
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newName = formData.get("name")
    const newm = Number(formData.get("m"))

    if(newm < 0 || newm > 100){
      setError("Invalid Marks Entered")
      setGrade("")
    }

    setError("")
    setName(newName)
    setMarks(newm)

    if(newm >= 90){
      setGrade("Excellent")
    }
    else if(newm >= 75 && newm <= 89){
      setGrade("Very Good")
    }
    else if(newm >= 50 && newm <= 74){
      setGrade("Good")
    }
    else if(newm >= 40 && newm <= 49){
      setGrade("Pass")
    }
    else{
      setGrade("Fail")
    }
  }

  return(
    <>
      <div id="a">
        <form onSubmit={condition}>
          <input id="b" type="text" placeholder='Name' name="name" /><br />
          <input id="b" type="number" min={0} max={100} placeholder='Marks' name="m" /><br />
          <button id="b">Result Analyze</button>
        </form>

        {error && <h1 id="r">{error}</h1>}

        {grade && !error && (
          <>
            <h1>Student: {name}</h1>
            <h1>{grade}</h1>

            {marks >= 90 && <p id="g">Top Performer</p>}
            {marks < 40 && <p id="r">Attend Remedial Classes</p>}
          </>
        )}
      </div>
    </>
  )
}

export default App
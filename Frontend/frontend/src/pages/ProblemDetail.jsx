import { useEffect, useState } from "react";
import { Link, useParams } from "react-router"
import Editor from "@monaco-editor/react";

const ProblemDetail=()=>{
    const {slug} =useParams();
    const [problem,setProblem]=useState(null);
    const [error,setError] =useState("");
    const [code, setCode] = useState("");

    useEffect(()=>{
      const loadProblem=async()=>{
        try {
            const res = await fetch(`/api/problems/${slug}`);
            const data = await res.json();
            if(!res.ok) return setError(data.message);
            setProblem(data);
            setCode(data.starterCode);
        } catch (error) {
            console.log(error);
            setError("Cannot Load Problems");
        }
      };
      loadProblem();
    },[slug]);

    if(error) return <p>{error}</p>
    if(!problem) return <p>Loading....</p>

    return(
        <div>
           <Link to="/">Back</Link>
           <h1>{problem.title}</h1>
           <p>{problem.difficulty}</p>
           <p>{problem.description}</p>

           <h3>Examples</h3>
            {problem.testCases.map((t) => (
              <pre key={t._id}>
                 Input: {t.input.map((i) => JSON.stringify(i)).join(", ")}
                  {"\n"}
                 Output: {JSON.stringify(t.expected)}
              </pre>
           ))}

            <h3>Code</h3>
            <Editor
             height="400px"
             language="javascript"
             theme="vs-dark"
             value={code}
             onChange={(value) => setCode(value ?? "")}
            />
            <button type="button" onClick={() => console.log(code)}>Run</button>

        </div>
    )
}
export default ProblemDetail
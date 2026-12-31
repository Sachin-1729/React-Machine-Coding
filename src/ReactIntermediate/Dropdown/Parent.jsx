import { useState } from "react";
import Dropdown from "./Dropdown";

function ParentDropDown()
{ const [selectedOption , setSelectedOption] = useState([{
    name:"React",
    id:1
},
{
    name:"Node js",
    id:2
}




])

const [singleSelectedOption , setSingleSelectedOption] = useState([{
    name:"React",
    id:1
},])

const options = [
  { id: 1, name: "React" },
  { id: 2, name: "JavaScript" },
  { id: 3, name: "TypeScript" },
  { id: 4, name: "Node.js" },
  { id: 5, name: "Express.js" },
  { id: 6, name: "MongoDB" },
  { id: 7, name: "PostgreSQL" },
  { id: 8, name: "HTML" },
  { id: 9, name: "CSS" },
  { id: 10, name: "Tailwind CSS" },
  { id: 11, name: "Redux" },
  { id: 12, name: "Next.js" },
  { id: 13, name: "Vue.js" },
  { id: 14, name: "Angular" },
  { id: 15, name: "Python" },
  { id: 16, name: "Java" },
  { id: 17, name: "C++" },
  { id: 18, name: "Docker" },
  { id: 19, name: "Git" },
  { id: 20, name: "AWS" }
];
    return(<div>
        <Dropdown
        selectedOption={selectedOption}
        options={options}
        setSelectedOption={setSelectedOption}
        >

        </Dropdown>

            <Dropdown
        selectedOption={singleSelectedOption}
        options={options}
        setSelectedOption={setSingleSelectedOption}
        isMultiSelect={false}
        >

        </Dropdown>

    </div>)
}

export default ParentDropDown
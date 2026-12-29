import {  useState } from "react";
import FileListing from "./FileListing";

function FileExplorer()
{
  const [files , setFiles] = useState([
    {
        id: 1,
        name:"src",
        type:"folder",
        children: [
            {
                id:2,
                name:"component",
                type:"folder",
                children:[
                    {
                        id:3,
                        name:"Button.jsx",
                        type:"file"
                    }
                ]
         
            },
            {
                id:4,
                name:"Package.json",
                type:"file"
            }
        ]
    }
  ])


function AddFile(parentId, fileName, files) {
    return files.map(file => {

        if (file.id === parentId) {
            return {
                ...file,
                children: [
                    ...file.children || [],
                    {
                        id: Date.now(),
                        name: fileName,
                        type: "file"
                    }
                ]
            };
        }

        if (file.type === "folder") {
            return {
                ...file,
                children: AddFile(parentId, fileName, file.children)
            };
        }

        return file;
    });
}


  function CreateFolder(parentId , folderName , files)
  {console.log({
    parentId,
    folderName,
    files
});
    return files.map((file)=>{
            
        if(file.id == parentId)
        {
            return {
                ...file,
                children:[
                    ...file.children || [],
                    {
                        id: Date.now(),
                        name:folderName,
                        type: "folder",
                         children: []
                    }
                ]
            }
        }

        if(file.type == "folder")
        {
            return{
                ...file,
                children: CreateFolder(parentId , folderName , file.children)
            }
        }
        return file
    })

  }


function DeleteFileAndFolder(id, files) {
    return files
        .filter(file => file.id !== id)
        .map(file => {

            if (file.type === "folder") {
                return {
                    ...file,
                    children: DeleteFileAndFolder(id, file.children)
                };
            }

            return file;
        });
}






    return(
    <>
    <FileListing
    
    files={files}
    addFile={AddFile}
    setFiles={setFiles}
    deleteFileAndFolder={DeleteFileAndFolder}
    createFolder = {CreateFolder}
    
    
    >

    </FileListing>

    
    </>
    )
}

export default FileExplorer;

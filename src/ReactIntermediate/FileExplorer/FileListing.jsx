import FileItem from "./FileItem"
function FileListing({ setFiles , files , addFile , deleteFileAndFolder ,createFolder})
{



    return(
    <div>

        {files.map((file)=>{
            return(
                <div 
                key={file.id}
                >
                         <FileItem
             file={file}
             setFiles={setFiles}
             addFile={addFile}
             deleteFileAndFolder={deleteFileAndFolder}
             createFolder={createFolder}
           
           />
                </div>
            
       
        )
         
        })}

    </div>
       
    )
}

export default FileListing
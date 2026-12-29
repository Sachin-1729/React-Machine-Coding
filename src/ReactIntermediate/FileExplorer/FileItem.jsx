import { useState } from "react";
import FileListing from "./FileListing";

function FileItem({
    file,
    setFiles,
    files,
    addFile,
    deleteFileAndFolder,
    createFolder
}) {
    const [fileName, setFileName] = useState("");
    const [showMenu, setShowMenu] = useState(false);
    const [creationType, setCreationType] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();

        if (!fileName.trim()) return;

        if (creationType === "folder") {
            setFiles(prev => createFolder(file.id, fileName, prev));
        } else {
            setFiles(prev => addFile(file.id, fileName, prev));
        }

        setFileName("");
        setCreationType(null);
        setShowMenu(false);
    }

    return (
        <div>
            <div>
                <span
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                        if (file.type === "folder") {
                            setShowMenu(prev => !prev);
                        }
                    }}
                >
                    {file.type === "folder" ? "📁" : "📄"}
                </span>

                <span>{file.name}</span>
            </div>

            {/* Folder menu */}
            {showMenu && file.type === "folder" && (
                <div>
                    <button onClick={() => setCreationType("file")}>
                        Create File
                    </button>

                    <button onClick={() => setCreationType("folder")}>
                        Create Folder
                    </button>
                </div>
            )}

            {/* Input for creating file/folder */}
            {creationType && (
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder={`Enter ${creationType} name`}
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                    />

                    <button type="submit">Create</button>

                    <button
                        type="button"
                        onClick={() => {
                            setCreationType(null);
                            setFileName("");
                        }}
                    >
                        Cancel
                    </button>
                </form>
            )}

            {/* Recursive rendering */}
            {file?.children?.length > 0 && (
                <div style={{
                    marginLeft: "30px",
                    borderLeft: "1px solid #ddd",
                    paddingLeft: "20px"
                }}>
                    <FileListing
                        files={file.children || []}
                        setFiles={setFiles}
                        addFile={addFile}
                        deleteFileAndFolder={deleteFileAndFolder}
                        createFolder={createFolder}
                    />
                </div>
            )}
        </div>
    );
}

export default FileItem;
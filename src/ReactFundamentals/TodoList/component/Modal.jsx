function Modal({ isOpen, children }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000
            }}
        >
            <div
                style={{
                    width: "400px",
                    minHeight: "200px",
                    backgroundColor: "white",
                    borderRadius: "8px",
                    padding: "20px"
                }}
            >
                {children}
            </div>
        </div>
    );
}


export default Modal
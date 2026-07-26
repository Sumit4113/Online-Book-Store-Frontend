import "../style/Loader.css";

export default function Loader() {
    return (
        <div className="loaderContainer">

            <div className="loader"></div>

            <h2>Loading Books...</h2>

            <p>
                Render server is starting...
                Please wait a few seconds.
            </p>

        </div>
    );
}
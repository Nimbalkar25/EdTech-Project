import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Offer from "./components/common/Offer";
import Approutes from "./routes/Approutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/common/Footer";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { apiConnector } from "./utils/apiConnector";
import { logout, setCredentials } from "./slices/authSlices";
import { endpoints } from "./utils/api";

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        const restoreSession = async () => {
            try {
                const res = await apiConnector("GET", endpoints.GET_USER_DETAILS_API);
                console.log("UserData After refresh",res?.data)
                if (res?.data?.success) {
                    dispatch(
                        setCredentials({
                            user: res.data.data,
                        })
                    );

                    
                } else {
                    dispatch(logout());
                }
            } catch {
                dispatch(logout());
            }
        };
        restoreSession();
    }, [dispatch]);

    return (
        <div className="w-full min-h-screen bg-[rgba(0,8,20,1)] no-scrollbar overflow-y-auto">
            <BrowserRouter>
                <Offer />
                <Navbar />
                <Approutes />
                <Footer />
            </BrowserRouter>

            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                pauseOnHover
                draggable
                theme="dark"
            />
        </div>
    );
}

export default App;
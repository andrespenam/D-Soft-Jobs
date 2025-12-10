import Context from "./Context";
import useDeveloper from "../hooks/useDeveloper";

const ContextProvider = ({ children }) => {
    const {
        user,
        token,
        login,
        register,
        logout,
        getUser,
    } = useDeveloper();

    return (
        <Context.Provider
            value={{
                user,
                token,
                login,
                register,
                logout,
                getUser,
            }}
        >
            {children}
        </Context.Provider>
    );
};

export default ContextProvider;

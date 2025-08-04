import React from "react";
import AppRouter from "./routes/AppRouter";
import { ThemeProvider } from "./context/ThemeContext";
import { BrowserRouter } from "react-router-dom";
// import { ErrorBoundary } from "./components/ErrorBoundary";
const App: React.FC = () => {
return (
<ThemeProvider>
{/* <ErrorBoundary> */}
<BrowserRouter>
<AppRouter />
</BrowserRouter>
{/* </ErrorBoundary> */}
</ThemeProvider>
);
};
export default App;

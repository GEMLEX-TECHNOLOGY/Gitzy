import { Toaster } from "sileo";
import { AppRouting } from "./routes/App.routing";

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <AppRouting />
    </>
  );
}

export default App;

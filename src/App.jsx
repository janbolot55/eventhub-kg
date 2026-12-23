import { MainProvider } from "./app/provider/MainProvider";
import MainRouter from "./app/routes/MainRouter";

const App = () => {
  return (
    <>
      <MainProvider>
        <MainRouter />
      </MainProvider>
    </>
  );
};

export default App;

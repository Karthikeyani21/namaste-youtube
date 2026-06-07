import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import { Header } from './components/Header';
import { Body } from './components/Body';
import { MainContainer } from './components/MainContainer';
import WatchPage from './components/WatchPage';
import { Provider } from 'react-redux';
import store from './utils/store';

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <Body></Body>,
        children:[
            {
                path: "/",
                element: <MainContainer/>
            },
            {
                path: "watch",
                element: <WatchPage/>
            }
        ]
    }
])

function App() {
  return (
    <Provider store={store}>
        {console.log("store", store)}
        <div>
           <Header></Header>
           <RouterProvider router={appRouter}></RouterProvider>
        </div>
    </Provider>
  );
}

export default App;

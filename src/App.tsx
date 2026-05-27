import { BrowserRouter,Route,Routes,Link } from 'react-router';
import { useState,useEffect,createContext,useContext,lazy,Suspense } from 'react';
import { CssBaseline } from '@mui/material';

import  Display  from './components/Display.jsx';
import Choice from './components/choice.jsx';
import Recommandation from './components/Recommandation.js';
import Watchlist from './components/wantTowatch.jsx';
import Login from './components/login.jsx';

import { GoogleOAuthProvider } from '@react-oauth/google';

const Cast = lazy(() => import('./components/Inside.jsx'));
type  Idata = {
    original_title : string ;
    popularity : number ;
    genre : string ;
    overview : string ;
    age : string ;
    id : string | number;
    release_date : string;
    poster_path : string ;
}

export type DataContextType = {
    data: Idata[];
    choice: string[];
    setChoice: React.Dispatch<React.SetStateAction<string[]>>;
    watchlist: (number | string)[] ;
    setWatchlist: React.Dispatch<React.SetStateAction<(number | string)[]>>;
};

export const DataContext = createContext<DataContextType | null >(null);

const clientId = '686895826552-7gn0edjffijutht6hnkquhp47cnhbe1j.apps.googleusercontent.com';


export default function App() {

    const [data,setData] = useState<Idata[]>([]);
    const [choice,setChoice] = useState<string[]>([]);
    const [watchlist, setWatchlist] = useState<(number | string)[]>([]);

    useEffect(() => {
        fetch('http://localhost:3000/data')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Unable to fetch data');
                }
                return response.json();})
            .then((data) => setData(data.data));
    },[]);

    return (

    <>
    <CssBaseline />
        <GoogleOAuthProvider clientId={clientId}>
            <DataContext.Provider value={{ data , choice , setChoice , watchlist, setWatchlist }}>
                <BrowserRouter>
                    <Routes>
                        <Route path='/display' element={<Display />}></Route>
                        <Route path='/cast/:id' element={
                        <Suspense fallback={<h2>Loading...</h2>}>
                            <Cast />
                        </Suspense>}>
                        </Route>
                        <Route path='/choice' element={<Choice />}></Route>
                        <Route path='/watchlist' element={<Watchlist />}></Route>
                        <Route path='/' element={<Login/>}></Route>
                    </Routes>
                </BrowserRouter>
            </DataContext.Provider>
        </GoogleOAuthProvider>

    </>);
}

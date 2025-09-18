

import { Suspense } from 'react';
import './App.css'
import Countries from './components/Countries/Countries';
import Loader from './components/Loader';


function App() {
  const countriesPromised = fetch(
    "https://openapi.programming-hero.com/api/all"
  ).then(res=>res.json())
/*   const messagePromise = fetchMessage(); */

  return (
    <>
      <Suspense fallback={<Loader />}>
        <Countries countriesPromised ={countriesPromised}/>
      </Suspense>
    </>
  );
}

export default App

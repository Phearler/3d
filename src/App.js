import {useState} from 'react';
import Menu from './components/Menu/Menu.js';
import Graph3D from './components/Graph3D/Graph3D.js';

import './App.css';

const App = () => {
    const [page, setPage] = useState('Graph3D')
    return (
      <div>
        <Menu showPage={setPage} />
        {page === 'Graph3D' && <Graph3D />}
      </div>
    );
}

export default App;
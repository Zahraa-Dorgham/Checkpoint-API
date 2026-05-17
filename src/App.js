import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import UserList from './components/UserList';

function App() {
  const [users, setusers] = useState([]);
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => {
       
        setusers(res.data);
      })
  }, [])

  return (
    <div className="App">
      <h1 style={{color: 'white', marginBottom: '30px'}}>Contact List</h1>
   <UserList users={users}/>
    </div>
  );
}

export default App;

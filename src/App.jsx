import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Welcome from './components/Welcome'
import Test from './components/Test'
import Color from './components/Color'
import Random from './components/Random'
import Form from './components/Form'
import Child from './components/Child'
import Card from './components/Card'
import React from "react"
import {useEffect} from 'react'

// function App() {
//   return (
//     <>
//       <h1>React Test Project - 01</h1>

//       <Welcome name = "Zechery!"/>
//       <Welcome name = "T!"/>
//       <Welcome name = "Acevedo!"/>

//       <Color color = "Red" age = {35}/>
//       <Random height = "6 '"  weight = "180 lbs"/>
    
//     </>
//   )
// }

// **** Stateful Functional Component **** //
// function App() {
//   const [count, setCount] = useState(0);
//   return (
//     <>
//     <h1>count: {count}</h1>
//     <button onClick={() => setCount(count+1)}>Increase</button>
//     <button onClick={() => setCount(count-1)}>Decrease</button>  
//     </>
//   )
// }

// **** Event Handling In React **** //
// function App() {
//   function handleClick() {
//     alert("Thy Button Has Been Clicked!");
//   }
//   return <button onClick={handleClick}>Click Me!</button>
// };

// **** Rendering A List Of Components **** //
// function App() {
//   const users = ["Zechery", "Zecheriah", "Zech"];
//   return (
//     <>
//       {users.map((user, index) =>
//         <h2 key={index}>{user}</h2>
//       )}
//     </>
//   );
// }

// **** Extracting Form Into Component **** //
// **** Using "Form.jsx" under "Components" **** //
// function App() {
//   return <Form/>;
// }

// **** Passing State Child As Props **** //
// **** Using "Child.jsx" under "Components" **** //
// function App() {
//   const [count, setCount] = useState(0);
//   return(
//     <>
//     <button onClick={() => setCount(count+1)}>Increase</button>
//     <Child count = {count}/>
//     </>
//   );
// }

// **** Adding Card **** //
// **** Using "Card.jsx" under "Components" **** //
// function App() {
//   return (
//     <>
//     <h1>Cards</h1>
//     <Card name = "Zechery"/>
//     </>
//   )
// }

// **** Follows the one above **** //
// function App() {
//   const [cards, setCards] = useState([]);

//   function addCard() {
//     setCards([...cards, "New Card"]);
//   }

// return (
//   <>
//     <button onClick={addCard}>Add Card</button>
//     {cards.map((card, index) => (
//     <h3 key={index}>{card}</h3>
//     ))}
//   </>
// );
// }

// **** Task Given By Teacher **** //
// ** Using the code above, add a function to delete the card ** //
// * This is shown how to do in Module 2 "Deleting a card from a list of cards" * //
// * NEVER COMPLETED * //

// **** Class Component **** //
// class App extends React.Component {
//   render() {
//     return <h1>Hello from Class Component</h1>
//   }
// }

// **** State In Class Component **** //
// class Counter extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {count: 0}; // initial
//   }
//   render() {
//     return (
//       <>
//         <h2>Count: {this.state.count}</h2>
//         <button onClick={() => this.setState({ count: this.state.count + 1 })}>
//           Increase
//         </button>
//         <button onClick={() => this.setState({ count: this.state.count - 1 })}>
//           Decrease
//         </button>
//       </>
//     );
//   }
// }

// **** Event Handling In Class Component **** //
// class ButtonClick extends React.Component {
//   handleClick() {
//     alert('Button Clicked!');
//   }
//   render() {
//     return <button onClick={() => this.handleClick()}>Click Me!</button>;
//   }
// }

// **** Refs In Class Component **** //
// class FocusInput extends React.Component {
//   constructor(props) {
//     super(props);
//     this.inputRef = React.createRef();
//   }
//   focusInput = () => {
//     this.inputRef.current.focus();
//   };
//   render() {
//     return (
//       <>
//         <input ref={this.inputRef} placeholder = 'Click Button to Focus!' />
//         <button onClick={this.focusInput}>Focus Input</button>
//       </>
//     );
//   }
// }

// **** Task 01 **** //
// class AppWelcome extends React.Component {
//   render() {
//     return <h1>Welcome to React Class</h1>
//   }
// }

// // **** Task 02 **** //
// class Counter extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {count: 0};
//   }
//   render() {
//     return (
//       <>
//         <h2>Count: {this.state.count}</h2>
//         <button
//           onClick={() => this.setState({ count: (this.state.count + 1) })}>Increase
//         </button>
//         <button
//           onClick={() => this.setState({ count: (this.state.count = 0) })}>Reset
//         </button>
//       </>
//     );
//   }
// }

// // **** Task 03 **** //
// class ButtonClick extends React.Component {
//   handleClick() {
//     alert('Button Clicked!');
//   }
//   render() {
//     return <button onClick={() => this.handleClick()}>Click the Button!</button>;
//   }
// }

// **** Task 04 **** //
// * I couldnt figure out the bonus question... :(
// class Focus extends React.Component {
//   constructor(props) {
//     super(props);
//     this.inputRef = React.createRef();
//     this.state = {text: ''};
//   }
//   focusInput = () => {
//     this.inputRef.current.focus();
//   };
//   render() {
//     return (
//       <>
//         <h2>Output: {this.state.text}</h2>
//         <input ref={this.inputRef} placeholder="Click Button to LOCK IN!" />
//         <button onClick={this.focusInput}>Lock in HERE!</button>
//         <button onClick={() => this.setState({ text: (this.state.text) })}>Submit</button>
//       </>
//     );
//   }
// }

// **** Lifecycle Methods In Class Component **** //
// class Demo extends React.Component {
//   constructor(props) {
//     super(props);
//     console.log("Constructor Called");
//   }
//   componentDidMount() {
//     console.log("Component Mounted");
//   }
//   componentDidUpdate() {
//     console.log("Component Updated");
//   }
//   componentWillUnmount() {
//     console.log("Component Unmounted");
//   }
//   render() {
//     return <h2>Check Console</h2>
//   }
// }

// **** Fetching API Data **** //
// class User extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       users: []
//     };
//   }
//   componentDidMount() {
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(data => this.setState({users: data}));
//   }
//   render() {
//     return (
//       <>
//         <h1>User List</h1>
//         {this.state.users.map((user) => (
//           <p key={user.id}>{user.name}</p>
//         ))}
//       </>
//     );
//   }
// }

// **** Use Effect **** //
// function App() {
//   useEffect(() => {
//     console.log("Component Mounted");
//   },[]);
//
//   return <h1>Hello useEffect!</h1>;
// }

// **** Use Effect with API **** //
// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(data => setUsers(data));
//   },[]);

//   return (
//     <>
//       <h1>Users</h1>
//       {users.map(user => (
//       <p key={user.id}>{user.name}</p>
//       ))}
//     </>
//   );
// }

function App() {
  const [users, setEmail] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => setEmail(data));
  },[]);

  return (
    <>
      <h1>Emails</h1>
      {users.map(user => (
      <p key={user.id}>{user.email}</p>
      ))}
    </>
  );
}

export default App;

const firebaseConfig = {
  apiKey: "AIzaSyCfdrMX130gvMYeoRvT8s0Kxpx9opUf92c",
  authDomain: "attendance-85c1f.firebaseapp.com",
  databaseURL: "https://attendance-85c1f-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "attendance-85c1f",
  storageBucket: "attendance-85c1f.firebasestorage.app",
  messagingSenderId: "951003816592",
  appId: "1:951003816592:web:b7888e7828a806030a6e15",
  measurementId: "G-38LKSXE5CK"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth()

console.log ('connected to firebase')

function  logout() {
  // body...
  firebase.auth().signOut().then(function (){
    window.location.href = "index.html"
  }).catch((error) =>{
    alert("Error while you try to logout")
  })
}
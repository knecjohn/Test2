// Firebase v9 compat SDK for browser/Acode
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js"></script>

<script>
  const firebaseConfig = {
    apiKey: "AIzaSyAthQbGd6MG40bzytcRi8sveLYb4jT8xME",
    authDomain: "knec-48ac1.firebaseapp.com",
    databaseURL: "https://knec-48ac1-default-rtdb.firebaseio.com",
    projectId: "knec-48ac1",
    storageBucket: "knec-48ac1.firebasestorage.app",
    messagingSenderId: "884023224058",
    appId: "1:884023224058:web:2c93e9ac4cb129f0b1cb43",
    measurementId: "G-FXQL4QGPRZ"
  };

  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
</script>
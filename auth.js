
// https://firebase.google.com/docs/web/setup#available-libraries

const firebaseConfig = {
  apiKey: "AIzaSyAXpZOWRdelGsn-q7NMgryXNgisDjxb6aw",
  authDomain: "ai-quizzer-96b3c.firebaseapp.com",
  projectId: "ai-quizzer-96b3c",
  storageBucket: "ai-quizzer-96b3c.firebasestorage.app",
  messagingSenderId: "596705375198",
  appId: "1:596705375198:web:6c6102a6ae6757b520634f",
  measurementId: "G-TCX937BP3Y"
};

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// 2. Firebase শুরু করুন
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
// firebase.initializeApp(firebaseConfig);
// const auth = firebase.auth();

// 3. ফর্ম ভেরিয়েবলগুলো নিন
const loginForm = document.getElementById('loginForm');
const registrationForm = document.getElementById('registrationForm');

// 4. 📝 রেজিস্ট্রেশন লজিক (আপডেট করা)
if (registrationForm) {
  registrationForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    // ইনপুট থেকে ডেটা নিন
    const name = document.getElementById('name').value; // ✅ এই লাইনটি যোগ করুন
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
      alert("পাসওয়ার্ড দুটি মিলছে না। অনুগ্রহ করে যাচাই করুন।");
      return;
    }

    auth.createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        
        // ✅ ইউজারের প্রোফাইলে নামটি আপডেট করুন
        return userCredential.user.updateProfile({
          displayName: name // 'name' ভেরিয়েবল থেকে নামটি সেট করুন
        }).then(() => {
            // সাইন আপ সফল হয়েছে
            console.log('User registered and profile updated:', userCredential.user.uid);
            alert("নিবন্ধন সফল হয়েছে! এখন লগইন পেজে যান।");
            window.location.href = 'login.html';
        });

      })
      .catch((error) => {
        // ... আপনার error handling কোড ...
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error(errorCode, errorMessage);
        
        if (errorCode === 'auth/weak-password') {
            alert('পাসওয়ার্ডটি খুব দুর্বল। অনুগ্রহ করে কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।');
        } else if (errorCode === 'auth/email-already-in-use') {
            alert('এই ইমেইলটি ইতিমধ্যে রেজিস্টার করা আছে। অনুগ্রহ করে লগইন করুন।');
        } else {
            alert(`Error: ${errorMessage}`);
        }
      });
  });
}

// 5. 🔑 লগইন লজিক
// (এই কোডটি শুধু login.html পেজে রান হবে)
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // ফর্ম সাবমিট হওয়া বন্ধ করুন

    // ইনপুট থেকে ডেটা নিন
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Firebase দিয়ে সাইন ইন করুন
    auth.signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        // সফলভাবে সাইন ইন হয়েছে
        const user = userCredential.user;
        console.log('User logged in:', user.uid);
        alert("লগইন সফল! ড্যাশবোর্ডে নেভিগেট করা হচ্ছে...");
        window.location.href = 'dashboard.html'; // ড্যাশবোর্ড পেজে পাঠান
      })
      .catch((error) => {
        // ত্রুটি বা Error হ্যান্ডেল করুন
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error(errorCode, errorMessage);

        // ইউজারকে সহজ ভাষায় error দেখান
        if (errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password') {
            alert('আপনার ইমেইল বা পাসওয়ার্ড সঠিক নয়।');
        } else {
            alert('আপনার ইমেইল বা পাসওয়ার্ড সঠিক নয়।');
        }
      });
  });
}



// ------------------------------------------------------------------
// 6. 🛡️ ড্যাশবোর্ড পেজ প্রটেকশন (সঠিক কোড)
// ------------------------------------------------------------------

// প্রথমে আমরা এলিমেন্টগুলো খুঁজে বের করার চেষ্টা করি
const userNameElement = document.getElementById('user-name');
const logoutButton = document.getElementById('logout-btn');

// এই কোডটি শুধু তখনই রান হবে যদি 'user-name' এলিমেন্টটি পেজে থাকে
if (userNameElement) {
  
  auth.onAuthStateChanged((user) => {
    if (user) {
      // ইউজার লগইন করা আছে
      console.log("Logged in user found:", user);
      
      // নামটি দেখানোর জন্য এই লাইনটি পরিবর্তন করুন
      if (user.displayName) {
        userNameElement.textContent = user.displayName; 
      } else {
        userNameElement.textContent = user.email; 
      }
      
    } else { // <-- ✅ দেখুন, এই 'else' টি সঠিক জায়গায় (if (user) এর পরে) আছে
      // ইউজার লগইন করা নেই!
      console.log("No user is logged in.");
      // তাকে লগইন পেজে ফেরত পাঠান
      alert('আপনাকে প্রথমে লগইন করতে হবে।');
      window.location.href = 'login.html';
    }
  });
}

// ------------------------------------------------------------------
// 7. 🚪 লগআউট লজিক
// ------------------------------------------------------------------

// এই কোডটি শুধু তখনই রান হবে যদি 'logout-btn' বাটনটি পেজে থাকে
if (logoutButton) {
  logoutButton.addEventListener('click', () => {
    
    auth.signOut()
      .then(() => {
        // সাইন-আউট সফল হয়েছে
        console.log('User logged out successfully.');
        alert('আপনি সফলভাবে লগআউট করেছেন।');
        window.location.href = 'login.html'; // লগইন পেজে ফেরত পাঠান
      })
      .catch((error) => {
        // কোনো ত্রুটি ঘটলে
        console.error("Logout Error:", error);
        alert(`Error: ${error.message}`);
      });
      
  });
}
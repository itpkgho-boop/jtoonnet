importScripts('https://www.gstatic.com/firebasejs/7.14.6/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/7.14.6/firebase-messaging.js');

var firebaseConfig = {
    apiKey: "AIzaSyA89t67NIC4mcDvicI5rSlMuOEMZpWFHMw",
    authDomain: "jtoon-22fd9.firebaseapp.com",
    projectId: "jtoon-22fd9",
    storageBucket: "jtoon-22fd9.appspot.com",
    messagingSenderId: "662575187697",
    appId: "1:662575187697:web:2a9085c37c6e7a335c4b50",
    measurementId: "G-48JE93E2KL"
  };


firebase.initializeApp(firebaseConfig);
const messaging=firebase.messaging();

messaging.setBackgroundMessageHandler(function (payload) {
    console.log(payload);
    const notification=JSON.parse(payload);
    const notificationOption={
        body:notification.body,
        icon:notification.icon
    };
    return self.registration.showNotification(payload.notification.title,notificationOption);
});
# Kafi Money Manager

পর্তুগালের আয়-ব্যয়, দেশে টাকা পাঠানো, পাওনা ও দেনার হিসাব। হিসাব শুধু আপনার ফোনে (এবং চাইলে আপনার নিজের Google Drive-এর গোপন অ্যাপ-ফোল্ডারে) থাকে। এই রিপোজিটরিতে কোনো ব্যক্তিগত তথ্য নেই, শুধু অ্যাপের কোড।

## GitHub-এ আপলোড (ফোন বা কম্পিউটার থেকে)
1. github.com এ ফ্রি অ্যাকাউন্ট খুলুন। New repository চাপুন। নাম দিন এমন কিছু যা অন্যে সহজে আন্দাজ করতে পারবে না, যেমন `kafi-7391`। Public বেছে Create চাপুন (ফ্রি অ্যাকাউন্টে Pages-এর জন্য Public লাগে)।
2. "uploading an existing file" চাপুন এবং এই ZIP আনজিপ করে সব ফাইল (index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, robots.txt, README.md) আপলোড করুন। "Commit changes" চাপুন।
3. Settings > Pages > Branch: `main` / `(root)` > Save।
4. এক-দুই মিনিট পর লিংক পাবেন: `https://আপনার-নাম.github.io/রিপোজিটরির-নাম/`

## ফোনে অ্যাপ হিসেবে চালানো
- Chrome-এ লিংক খুলুন, মেনু (৩ ডট) > "Install app"।
- অ্যাপের নিচে "PIN তৈরি করুন" চেপে ৪ সংখ্যার PIN বানান। পরে "PIN বদলান" বা "PIN বন্ধ করুন" দিয়ে বদলানো বা বন্ধ করা যায়।

## Google Drive সিঙ্ক (চাইলে)
1. console.cloud.google.com এ নতুন প্রজেক্ট বানান।
2. APIs & Services > Library > "Google Drive API" > Enable।
3. OAuth consent screen > External > নাম দিন > Scopes এ `.../auth/drive.appdata` যোগ করুন > Test users এ নিজের Gmail দিন।
4. Credentials > Create credentials > OAuth client ID > Web application।
5. Authorized JavaScript origins এ শুধু `https://আপনার-নাম.github.io` দিন (পেজের পাথ বা শেষের / ছাড়া)।
6. Client ID কপি করে অ্যাপের "Google Client ID" ঘরে বসান, "Google Drive সিঙ্ক" চাপুন।

নতুন ফোনে একই লিংক ইন্সটল করে একই Gmail দিয়ে সিঙ্ক চাপলে সব হিসাব ফিরে আসবে।

## APK
লিংকটা pwabuilder.com এ দিলে Android APK বানানো যায়।

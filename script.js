// টেলিগ্রাম অ্যাপ লোড করা
const tg = window.Telegram.WebApp;
tg.expand(); // অ্যাপটি পুরো স্ক্রিন জুড়ে ওপেন হবে

// ইউজার লগইন করা আছে কিনা ট্র্যাকিং (শুরুতে থাকবে false অর্থাৎ লগইন নেই)
let isLoggedIn = false;
let adsWatched = 0;

// সোশ্যাল মিডিয়া লিংক খোলার ফাংশন
function openSocial(url) {
    tg.openLink(url);
}

// ভিডিও বাটনে ক্লিক করলে যা হবে
function watchVideo(videoNumber) {
    // যদি ইউজার লগইন না থাকে, তবে লগইন পপ-আপ দেখাও
    if (!isLoggedIn) {
        document.getElementById('loginModal').style.display = 'flex';
        return;
    }

    // ইউজার লগইন থাকলে নিচের নিয়ম চলবে
    if (videoNumber === 1) {
        alert("আপনার ১ম ফ্রি ভিডিওর ড্রাইভ লিংক: https://drive.google.com/your-free-video");
        tg.openLink("https://drive.google.com/your-free-video");
    } else if (videoNumber === 2) {
        // এখানে ৩টি বিজ্ঞপ্তির লজিক আসবে (আমরা ২য় ধাপে এটি লাইভ করবো)
        alert("বিজ্ঞাপন ১ লোড হচ্ছে... এরপর আরও ২টি দেখতে হবে।");
        adsWatched = 3; // সাময়িকভাবে ধরে নিলাম ৩টি দেখা শেষ
        
        if(adsWatched >= 3) {
            alert("ধন্যবাদ! ৩টি বিজ্ঞাপন দেখা শেষ। এই নিন আপনার ২য় ভিডিওর ফুল লিংক।");
            tg.openLink("https://drive.google.com/your-paid-video");
        }
    }
}

// ওয়ান-ক্লিক ভেরিফিকেশন সিমুলেশন
function verifyUser() {
    // টেলিগ্রামের আসল ডাটা আমরা পরের ধাপে কানেক্ট করবো, এখন জাস্ট লগইন সাকসেস করে দিচ্ছি
    isLoggedIn = true;
    document.getElementById('loginModal').style.display = 'none';
    alert("আপনার ভেরিফিকেশন সফল হয়েছে! এখন ভিডিও দেখতে পারবেন।");
}



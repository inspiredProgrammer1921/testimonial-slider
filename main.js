const testimonials = [
    {
        name: "Johnny S",
        photoUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=700",
        text: "I am extremely impressed with Apple's services. Their attention to detail and commitment to excellence are truly remarkable. I would highly recommend them to anyone seeking top-notch quality." 
    },

    {
        name: "Sophia M",
        photoUrl: "https://plus.unsplash.com/premium_photo-1723780900631-49c2e11742fa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1160",
        text: "I am extremely impressed with Apple's innovative services, they truly exceeded my expectations. The seamless experience and top-notch quality make them stand out from the competition. My tech needs are now fully met thanks to Apple." 
    },

     {
        name: "Tyler R",
        photoUrl: "https://images.unsplash.com/photo-1654110455429-cf322b40a906?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1160",
        text: "I am truly impressed with Apple's top-notch services. Their dedication to excellence and innovation is unmatched. I highly recommend Apple to anyone seeking superior quality and reliability." 
    },
];

const imgE1 = document.querySelector("img")
const textE1 = document.querySelector(".text")
const usernameE1 = document.querySelector(".username")

let idx = 0;

updateTestimonial();
function updateTestimonial() {
    const {name, photoUrl, text} = testimonials[idx];
    imgE1.src = photoUrl;
    textE1.innerText = text;
    usernameE1.innerText = name;
    idx++;
    if (idx === testimonials.length) {
        idx = 0;
    }
    setTimeout(() => {
        updateTestimonial();
    }, 8000);
}
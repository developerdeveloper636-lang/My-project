// Ամսաթիվ և ժամ
document.addEventListener("DOMContentLoaded", function() {
    const now = new Date();
    const dateTime = now.toLocaleString('hy-AM', { 
        timeZone: 'Asia/Yerevan',
        hour12: false,
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById("dateTime").textContent = dateTime;

    // Մենյուի ընտրություն
    function selectMenu(section) {
        // Թաքցնել բոլոր բաժինները
        document.getElementById("home").style.display = "none";
        document.getElementById("about").style.display = "none";
        document.getElementById("contact").style.display = "none";

        // Ցույց տալ ընտրված բաժին
        document.getElementById(section).style.display = "block";

        // Մենյուի ակտիվ կարգավորում
        const links = document.getElementsByTagName("a");
        for (let link of links) {
            link.classList.remove("active");
        }
        event.target.classList.add("active");
    }

    // Գլխավոր էջը սկզբնական ակտիվ
    document.querySelector("a[href='#home']").classList.add("active");
    document.getElementById("home").style.display = "block";
});
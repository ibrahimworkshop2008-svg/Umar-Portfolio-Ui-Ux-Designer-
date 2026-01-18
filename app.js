// document selection

let movetop = document.querySelector(".moveto-top")

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle("visible")
});

window.addEventListener("scroll", () => {
  mobileMenu.classList.remove("visible");

})





// counter animation start 



// Counter function is run 
document.querySelectorAll(".about-right span").forEach(span => {
  const target = span.getAttribute("data-target");
  const digits = target.length; // kitne digits hain
  span.style.minWidth = `${digits}ch`;
  span.style.display = "inline-block";
  span.style.textAlign = "left";
});


document.addEventListener("DOMContentLoaded", () => {
  const duration = 2000; // total time in ms (2 seconds)
  let started = false;

  const startCounters = () => {
    if (started) return;
    started = true;


    document.querySelectorAll(".ratings").forEach(counter => {
      const span = counter.querySelector("span");
      let line = counter.querySelector(".line")
      if (!span || !line) return;

      const target = +span.getAttribute("data-target");
      const startTime = performance.now();
      const fullWidth = line.offsetWidth;
      line.style.width = "0px";



      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        span.textContent = Math.floor(progress * target);
        line.style.width = `${progress * fullWidth}px`;



        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          span.textContent = target;
          line.style.width = `${fullWidth}px`;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounters();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(document.querySelector(".about-right"));
});



// service section function 

const cards = document.querySelectorAll('.service-card');


const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  })
}, { threshold: 0.2 });


cards.forEach(card => observer.observe(card));


// Use Reviews Section Cords With Carousel And Store In localStorage

// ===== Document Selection =====
const appear = document.querySelector(".AppearForm");
const formCont = document.querySelector(".form-container");
let body = document.querySelector("body")
const stack = document.querySelector(".stack");

// Default Cards
const defaultCards = [
  {
    imgUrlValue: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGljdHVyZSUyMG9mJTIwbWFufGVufDB8fDB8fHww",
    nameValue: "John Doe",
    skillTypeValue: "Web Development",
    descriptionValue: "The web development service exceeded my expectations. The website is fast, responsive, and looks great on all devices. Every feature works smoothly.",
    starValue: 5,
    passionValue: "Employ in Google"


  },
  {
    imgUrlValue: "https://images.unsplash.com/photo-1626921648739-f83465f47348?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGljdHVyZSUyMG9mJTIwbWFufGVufDB8fDB8fHww",
    nameValue: "Jane Smith",
    skillTypeValue: "Graphic Design",
    descriptionValue: "I had an amazing experience with the graphic designing service. The designer clearly understood my ideas and transformed them into creative and eye-catching designs.",
    starValue: 4,
    passionValue: "CEO Of Ideoversity"
  },
  {
    imgUrlValue: "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    nameValue: "Ibrahim",
    skillTypeValue: "Graphic Design",
    descriptionValue: "I had an amazing experience with the graphic designing service. The designer clearly understood my ideas and transformed them into creative and eye-catching designs.",
    starValue: 4,
    passionValue: "CEO Of NextSkill"

  }
];

// Form container

const formContainer = document.querySelector(".form-container");
const reviewForm = document.querySelector("#reviewForm");

// Inputs
const imgUrl = document.querySelector("#imgUrl");
const passion = document.querySelector("#text");
const nameInput = document.querySelector("#name");
const star = document.querySelector("#star");
const skillType = document.querySelector("#skillType");
const description = document.querySelector("#description");

// Buttons
const submitBtn = reviewForm.querySelector("button[type='submit']");
const closeBtn = document.querySelector(".close");

// ===== Show / Hide Form =====
appear.addEventListener("click", () => {
  formCont.style.display = "initial";
  document.body.classList.add("no-scroll")
  movetop.style.visibility = "hidden"

})
closeBtn.addEventListener("click", () => {
  formCont.style.display = "none";
  document.body.classList.remove("no-scroll")
  movetop.style.visibility = "visible"


})

// ===== Form Submit =====
reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const imgUrlValue = imgUrl.value.trim(); 
  const nameValue = nameInput.value.trim();
  const skillTypeValue = skillType.value.trim();
  const starValue = star.value;
  const passionValue = passion.value.trim();
  const descriptionValue = description.value.trim();

  if (!imgUrlValue || !nameValue || !skillTypeValue || !descriptionValue || !passionValue || !starValue) {
    alert("Please Fill All Fields");
    return;
  }

  if (descriptionValue.length === 50) {
    alert("Please Write Min 200 Word")
    return;
  }

  storeLocalStorage({ imgUrlValue, nameValue, skillTypeValue, descriptionValue, passionValue, starValue });

  reviewForm.reset();
  formContainer.style.display = "none";
  showCardOnScreen();
      movetop.style.visibility = "visible"


});

// ===== Local Storage =====
function storeLocalStorage(obj) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(obj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===== Show Cards =====
function showCardOnScreen() {
  stack.innerHTML = "";

  let taskMain = JSON.parse(localStorage.getItem("tasks")) || [];

  // ✅ Reverse only user-added cards
  taskMain = taskMain.reverse();

  // Combine default cards + reversed user cards
  const allCards = [...taskMain, ...defaultCards];

  allCards.forEach(task => {
    // parent container (example)
    const stack = document.querySelector(".stack");

    // cards
    const card = document.createElement("div");
    card.className = "cards";

    // userprofile
    const userProfile = document.createElement("div");
    userProfile.className = "userprofile";

    // wholeCover
    const wholeCover = document.createElement("div");
    wholeCover.className = "wholeCover";

    // imgcover
    const imgCover = document.createElement("div");
    imgCover.className = "imgcover";

    // image
    const img = document.createElement("img");
    img.id = "card-img";
    img.src = task.imgUrlValue;
    img.alt = "User Image";

    // userInfo
    const userInfo = document.createElement("div");
    userInfo.className = "userInfo";

    // name
    const name = document.createElement("h1");
    name.id = "card-name";
    name.textContent = task.nameValue;

    // passion
    const passion = document.createElement("h5");
    passion.className = "userpassion";
    passion.textContent = task.passionValue;

    // append user info
    userInfo.append(name, passion);
    imgCover.appendChild(img);
    wholeCover.append(imgCover, userInfo);
    userProfile.appendChild(wholeCover);

    // starsIcons
    const starsIcons = document.createElement("div");
    starsIcons.className = "starsIcons";

    for (let i = 0; i < task.starValue; i++) {
      const star = document.createElement("i");
      star.className = "fa-solid fa-star";
      starsIcons.appendChild(star);
    }

    // skill
    const skillDiv = document.createElement("div");
    skillDiv.className = "skill";

    const skillTitle = document.createElement("h5");
    skillTitle.textContent = "Take Service";

    const skillSpan = document.createElement("span");
    skillSpan.id = "card-skill";
    skillSpan.textContent = task.skillTypeValue;

    skillDiv.append(skillTitle, skillSpan);

    // experience
    const expTitle = document.createElement("h2");
    expTitle.textContent = "Experience";

    // description
    const desc = document.createElement("p");
    desc.id = "card-desc";
    desc.textContent =
      task.descriptionValue;

    // final append
    card.append(
      userProfile,
      starsIcons,
      skillDiv,
      expTitle,
      desc
    );

    stack.appendChild(card);


  });

  document.body.classList.remove("no-scroll")

}

showCardOnScreen();

// ===== Carousel Smooth Scroll =====
let scrollPosition = 0;


function carouselFuc() {
  stack.style.transition = "transform 0.5s ease";

// Right Arrow
document.querySelector(".right").addEventListener("click", () => {
  const cardWidth = stack.querySelector(".cards").offsetWidth + 30; // gap
  const maxScroll = stack.scrollWidth - stack.parentElement.offsetWidth;
  scrollPosition = Math.min(scrollPosition + cardWidth, maxScroll);
  stack.style.transform = `translateX(-${scrollPosition}px)`;
});

// Left Arrow
document.querySelector(".left").addEventListener("click", () => {
  const cardWidth = stack.querySelector(".cards").offsetWidth + 30; // gap
  scrollPosition = Math.max(scrollPosition - cardWidth, 0);
  stack.style.transform = `translateX(-${scrollPosition}px)`;
});
}

carouselFuc()
// Add CSS transition for smooth scroll





// Move To top Function 


function gotoTop() {

  window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    movetop.style.visibility = "visible"
  } else {
    movetop.style.visibility = "hidden"
  }
}

movetop.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });

}

}


gotoTop()




// ScrollTrigger AND GSAP Animations Start 


const header = () => {
  
    var tl1 = gsap.timeline();



    tl1.from(".logo" , {
    y: -30,
    opacity:0,
    duration:0.7,
    delay:0.4
})

tl1.from(".nav-links ul li , nav button" , {
    y: -30,
    opacity:0,
    duration:0.7,
    stagger:0.15
})

tl1.from(".hero-content h1" , {
    x: -300,
    opacity:0,
    duration:0.6

})
tl1.from(".hero-content h5" , {
    x: -100,
    opacity:0,
    duration:0.4

})

tl1.from(".hero-btns .sameBeef" , {
    opacity:0,
    duration:0.4

})

tl1.from(".hero-image" , {
    opacity:0,
    x:200,
    duration:0.5
} ,"-=0.6")


}

header()


const about = () => {
  let tl2 = gsap.timeline({
     scrollTrigger: {
    trigger: ".about-sec",
    scroller:"body",
    start: "top 60%",
    end: "top 10%",
    scrub: 1.5,
  }
  })

    tl2.from(".about-left h1" , {
     x: -60,
  opacity: 0,
  filter: "blur(6px)",
  duration: 1.3,
  ease: "power3.out"
   

  })


  tl2.from(".about-left h4" , {
   opacity: 0,
  y: 30,
  duration: 1,
  ease: "power2.out"
   
})


tl2
  .from(".about-left h5", { opacity: 0, y: 30 })
  .from(".about-left p", { opacity: 0, y: 20 }, "-=0.3")



  tl2.from(".about-right" , {
    opacity: 0,
  y: 30,
  scale: 0.96,           // soft zoom-in
  duration: 1.4,
  ease: "expo.out"
  })


}

about()



const service = () => {
  gsap.registerPlugin(ScrollTrigger);

  let tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: "#services",
      start: "top 65%",
      end: "top 15%",
      scrub: 1.2,
    }
  });

  // 🔹 Services Header Animation
  tl3.from(".services-header span, .services-header h2", {
    opacity: 0,
    y: 40,
    filter: "blur(6px)",
    duration: 1.2,
    stagger: 0.2,
    ease: "expo.out"
  })

  .from(".services-header p", {
    opacity: 0,
    y: 25,
    filter: "blur(4px)",
    duration: 1,
    ease: "power3.out"
  }, "-=0.6")
};

service();


const projectAnimation = () => {

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#project",
      start: "top 65%",
      end: "top 15%",
      scrub: 1.3,
    }
  });

  // 🔹 Project Heading Animation
  tl.from(".project-cont h4", {
    opacity: 0,
    y: 30,
    filter: "blur(6px)",
    duration: 1,
    ease: "expo.out"
  })

  .from(".project-cont h1", {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
    duration: 1.2,
    ease: "expo.out"
  }, "-=0.6")

  // 🔹 Project Cards Animation
  .from(".projectBox1", {
    opacity: 0,
    y: 80,
    scale: 0.92,
    delay:1,
    duration: 2,
    stagger: 0.25,
    ease: "power4.out"
  }, "-=0.4");

};

projectAnimation();

gsap.utils.toArray(".projectBox1-img").forEach(box => {

  box.addEventListener("mouseenter", () => {
    gsap.to(box, {
      scale: 1.05,
      duration: 0.4,
      ease: "power3.out"
    });
  });

  box.addEventListener("mouseleave", () => {
    gsap.to(box, {
      scale: 1,
      duration: 0.4,
      ease: "power3.out"
    });
  });

});



gsap.registerPlugin(ScrollTrigger);

const featureAnimation = () => {

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#feature",
      start: "top 65%",
      end: "top 15%",
      scrub: 1.3,
    }
  });

  // 🔹 Feature Heading
  tl.from(".feature-cont h5", {
    opacity: 0,
    y: 20,
    filter: "blur(4px)",
    duration: 0.9,
    ease: "expo.out"
  })

  .from(".feature-cont h1", {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
    duration: 1.2,
    ease: "expo.out"
  }, "-=0.5")

  // 🔹 Feature Boxes
  .from(".featureBox1", {
    opacity: 0,
    y: 70,
    scale: 0.9,
    duration: 1.2,
    stagger: 0.25,
    ease: "power4.out"
  }, "-=0.3");
};

featureAnimation();

gsap.utils.toArray(".featureBox1 img").forEach(icon => {

  icon.addEventListener("mouseenter", () => {
    gsap.to(icon, {
      rotate: 8,
      scale: 1.1,
      duration: 0.4,
      ease: "power2.out"
    });
  });

  icon.addEventListener("mouseleave", () => {
    gsap.to(icon, {
      rotate: 0,
      scale: 1,
      duration: 0.4
    });
  });

});





gsap.registerPlugin(ScrollTrigger);

const contactAnimation = () => {

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#contact",
      start: "top 70%",
      end: "top 20%",
      scrub: 1.2,
    }
  });

  // 🔹 Heading
  tl.from("#contact h1", {
    opacity: 0,
    y: 50,
    filter: "blur(6px)",
    duration: 1.4,
    ease: "expo.out"
  })

  // 🔹 Subheading
  .from("#contact h6", {
    opacity: 0,
    y: 30,
    duration: 1.2,
    ease: "power3.out"
  }, "-=0.8")

  // 🔹 Button
  .from("#contact .call-btn", {
    opacity: 0,
    y: 20,
    scale: 0.95,
    duration: 1,
    ease: "power3.out"
  }, "-=0.7");
};

contactAnimation();

const contactBtn = document.querySelector("#contact .call-btn");

contactBtn.addEventListener("mouseenter", () => {
  gsap.to(contactBtn, {
    scale: 1.05,
    y: -4,
    duration: 0.3,
    ease: "power2.out"
  });
});

contactBtn.addEventListener("mouseleave", () => {
  gsap.to(contactBtn, {
    scale: 1,
    y: 0,
    duration: 0.3,
    ease: "power2.out"
  });
});


// footer animation 


const footerAnimation = () => {

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".footer-sec",
      start: "top 80%",
      end: "top 30%",
      scrub: 1.2,
    }
  });

  // 🔹 Footer Content
  tl.from(".footer-cont h4, .footer-cont p, .footer-cont h1, .footer-cont h6", {
    opacity: 0,
    y: 40,
    duration: 1.2,
    stagger: 0.2,
    ease: "power3.out"
  })

  // 🔹 Social Icons
  .from(".icons-sec .icon1", {
    opacity: 0,
    y: 30,
    scale: 0.8,
    duration: 1,
    stagger: 0.15,
    ease: "back.out(1.5)"
  }, "-=0.8")

  // 🔹 Footer Nav Links and Button
  .from(".footer-nav h3, .footer-nav .link a, .footer-nav .call-btn", {
    opacity: 0,
    y: 30,
    scale: 0.9,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
  }, "-=0.7")

  // 🔹 Footer End Text
  .from(".heading-end", {
    opacity: 0,
    y: 20,
    duration: 1,
    ease: "power3.out"
  }, "-=0.5");
};

footerAnimation();


const footerBtn = document.querySelector(".footer-nav .call-btn");

footerBtn.addEventListener("mouseenter", () => {
  gsap.to(footerBtn, {
    scale: 1.05,
    y: -3,
    duration: 0.3,
    ease: "power2.out"
  });
});

footerBtn.addEventListener("mouseleave", () => {
  gsap.to(footerBtn, {
    scale: 1,
    y: 0,
    duration: 0.3,
    ease: "power2.out"
  });
});








function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

window.locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});


// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

const intro = document.querySelector(".intro-left");

window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  intro.style.transform = `translate(${x}px, ${y}px)`;
});


}

function loadingAnimation() {
    var tl = gsap.timeline();

    tl.from(".line h1", {
        y: 150,
        stagger: 0.25,
        duration: 0.6,
        delay: 0.5,
    });
    
    tl.from("#line1-part1", {
        opacity: 0,
        onStart: function() {
            var h5timer = document.querySelector("#line1-part1 h5");
            var grow = 0;
            setInterval(function() {
                if(grow < 100) {
                    h5timer.innerHTML = grow++;
                } else {
                    h5timer.innerHTML = grow;
                }
            }, 27);
        },
    });
  
    tl.to(".line h2", {
        animationName: "loaderAnime",
        opacity: 1,
    });

    tl.from(".line h4", {
        y: 150,
        stagger: 0.25,
        duration: 0.6,
    });  
    
    tl.to("#loader", {
        opacity: 0,
        duration: 0.2,
        delay: 2.6,
    });
    
    tl.from("#page1", {
        delay: 0.1,
        y: 1600,
        opacity: 0,
        duration: 0.5,
        ease: Power4,
    });
    
    tl.to("#loader", {
        display: "none",
    });

    tl.from("#nav", {
        opacity: 0,
    });

    tl.from("#hero1 h1, #hero2 h1, #hero3 h2, #hero3 h1, #hero4 h1", {
        y: 140,
        stagger: 0.2,
    });

    tl.from("#hero1, #page2", {
        opacity: 0,
    }, "-=1.2");
}

function cursorAnimation() {
    Shery.mouseFollower({
        skew: true,
        ease: "cubic-bezier(0.23, 1, 0.320, 1)",
        duration: 1,
    });
    
    Shery.makeMagnet("#nav-part2 h4");

    var videoContainer =  document.querySelector("#video-container");
    var video = document.querySelector("#video-container video");

    videoContainer.addEventListener("mouseenter", function() {
        videoContainer.addEventListener("mousemove", function(dets) {
            gsap.to(".mousefollower", {
                opacity: 0,
            });
            gsap.to("#video-cursor", {
                left: dets.x - 535,
                y: dets.y - 270,
            });
        });
    });

    videoContainer.addEventListener("mouseleave", function() {
        gsap.to(".mousefollower", {
            opacity: 1,
        });
        gsap.to("#video-cursor", {
            left: "70%",
            top: "-15%",
        });
    });
    
    var flag = 0;
    videoContainer.addEventListener("click", function() {
        if(flag == 0) {
            video.play();
            video.style.opacity = 1;
            document.querySelector("#video-cursor").innerHTML = `<i class="ri-pause-mini-fill"></i>`;
            gsap.to("#video-cursor", {
                scale: 0.5,
            });
            flag = 1;
        } else {
            video.pause();
            video.style.opacity = 0;
            document.querySelector("#video-cursor").innerHTML = `<i class="ri-play-mini-fill"></i>`;
            gsap.to("#video-cursor", {
                scale: 1,
            });
            flag = 0;
        }
    });
}

function sheryAnimation() {
    Shery.imageEffect(".image-div", {
        style: 5,
        gooey: true,
        // debug:true,
        config: {"a":{"value":2,"range":[0,30]},"b":{"value":0.75,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":0.7241195453907675},"gooey":{"value":true},"infiniteGooey":{"value":false},"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":true},"maskVal":{"value":1.23,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":0},"noise_speed":{"value":0.5,"range":[0,10]},"metaball":{"value":0.33,"range":[0,2]},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0.01,"range":[0,0.1]},"noise_height":{"value":0.5,"range":[0,2]},"noise_scale":{"value":10,"range":[0,100]}},
    });
}

function flagAnimation() {
    document.addEventListener("mousemove", function(dets) {
        gsap.to("#flag", {
            x: dets.x,
            y: dets.y,
        });
    });
    
    document.querySelector("#hero3").addEventListener("mouseenter", function() {
        gsap.to("#flag", {
            opacity: 1,
        });
    });
    
    document.querySelector("#hero3").addEventListener("mouseleave", function() {
        gsap.to("#flag", {
            opacity: 0,
        });
    });
}

function themeToggle() {
  const toggle = document.querySelector("#theme-toggle");

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
  });
}

themeToggle();

function navigationScroll() {
  const links = document.querySelectorAll("#nav-part2 h4[data-target]");

  links.forEach(link => {
    link.addEventListener("click", () => {
      const target = link.getAttribute("data-target");

      // Locomotive scroll instance
      if (window.locoScroll) {
        window.locoScroll.scrollTo(target, {
          offset: -80,
          duration: 1.4,
          easing: [0.25, 0.00, 0.35, 1.00]
        });
      } else {
        document.querySelector(target).scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });
}

function footerAnimation() {

    var clutter = "";
    var clutter2 = "";
    document.querySelector("#footer h1").textContent.split("").forEach(function(elem) {
        clutter += `<span>${elem}</span>`;
    });
    document.querySelector("#footer h1").innerHTML = clutter;
    document.querySelector("#footer h2").textContent.split("").forEach(function(elem) {
        clutter2 += `<span>${elem}</span>`;
    });
    document.querySelector("#footer h2").innerHTML = clutter2;

    document.querySelector("#footer-text").addEventListener("mouseenter", function() {
        gsap.to("#footer h1 span", {
            opacity: 0,
            stagger: 0.05,
        });
        gsap.to("#footer h2 span", {
            delay: 0.35,
            opacity: 1,
            stagger: 0.1,
        });
    });
    document.querySelector("#footer-text").addEventListener("mouseleave", function() {
        gsap.to("#footer h1 span", {
            opacity: 1,
            stagger: 0.1,
            delay: 0.35,
        });
        gsap.to("#footer h2 span", {
            opacity: 0,
            stagger: 0.05,
        });
    });
}

function textHoverWebGL() {
  const canvas = document.querySelector("#text-hover-bg");

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.z = 9;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  /* ===============================
     WIRE PLANE (HIGH DENSITY)
  =============================== */

  const geometry = new THREE.PlaneGeometry(18, 10, 420, 220);

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 }
    },

    /* ===============================
       VERTEX SHADER
    =============================== */
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vDepth;

      float zigzag(float x, float freq, float amp) {
        return sin(x * freq + uTime) * amp;
      }

      void main() {
        vUv = uv;

        vec3 pos = position;

        // lane-based parallel movement
        float lane = floor((pos.x + 9.0) * 2.0);
        float dir = mod(lane, 2.0) * 2.0 - 1.0;

        // zig-zag motion
        pos.y += zigzag(pos.x, 3.5, 0.35) * dir;
        pos.x += zigzag(pos.y, 2.5, 0.25);

        // forward travel illusion
        pos.z += sin(uTime * 0.9 + pos.y * 2.0) * 1.4;

        vDepth = pos.z;

        gl_Position =
          projectionMatrix *
          modelViewMatrix *
          vec4(pos, 1.0);
      }
    `,

    /* ===============================
       FRAGMENT SHADER
    =============================== */
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vDepth;

      // thick wire pattern
      float wire(vec2 uv) {
        float spacing = 18.0;
        float thickness = 0.08;
        float line = abs(fract(uv.y * spacing) - 0.5);
        return smoothstep(thickness, 0.0, line);
      }

      void main() {
        float wires = wire(vUv);

        // animated flow
        float pulse =
          sin(uTime * 1.5 + vUv.x * 10.0) * 0.5 + 0.5;

        vec3 base = vec3(0.15, 0.75, 1.0);
        vec3 glow = vec3(0.4, 1.0, 0.85);

        vec3 color = mix(base, glow, pulse);

        float alpha = wires * 0.75;
        alpha *= smoothstep(-1.5, 2.0, vDepth);

        gl_FragColor = vec4(color, alpha);
      }
    `
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  /* ===============================
     ANIMATION LOOP
  =============================== */

  const clock = new THREE.Clock();

  function animate() {
    material.uniforms.uTime.value = clock.getElapsedTime();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();

  /* ===============================
     RESIZE
  =============================== */

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

textHoverWebGL();
function navActiveState() {
  const sections = document.querySelectorAll("#page3, #page4, #footer");
  const navLinks = document.querySelectorAll("#nav-part2 h4[data-target]");

  sections.forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      scroller: "#main",
      start: "top center",
      end: "bottom center",
      onEnter: () => setActive(section.id),
      onEnterBack: () => setActive(section.id)
    });
  });

  function setActive(id) {
    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("data-target") === `#${id}`
      );
    });
  }
}

function dynamicBackgroundLoop() {
  const colors = [
    { bg: "#f58181e1", text: "#000000e1" }, // charcoal
    { bg: "#ddc9fa", text: "#38bdf8" }, // deep blue → cyan text
    { bg: "#8a8afeb2", text: "#fb6bba" }, // violet glow
    { bg: "#111827", text: "#34d399" }, // emerald accent
    { bg: "rgb(101, 160, 201)", text: "#f472b6" }  // pink highlight
  ];

  let index = 0;

  setInterval(() => {
    const { bg, text } = colors[index];

    document.documentElement.style.setProperty("--bg-color", bg);
    document.documentElement.style.setProperty("--text-color", text);

    index = (index + 1) % colors.length;
  }, 4000); // change every 4 seconds
}











loadingAnimation();          // 1️⃣ loader must run first

cursorAnimation();           // 2️⃣ custom cursor before interactions

locomotiveAnimation();       // 3️⃣ scrolling engine first

navigationScroll();          // 4️⃣ nav scroll depends on locomotive

navActiveState();            // 5️⃣ active links AFTER scroll setup

dynamicBackgroundLoop();     // 6️⃣ background reacts to scroll/state

sheryAnimation();            // 7️⃣ Shery needs DOM + scroll ready

flagAnimation();             // 8️⃣ hover-based animation

footerAnimation();           // 9️⃣ footer comes last






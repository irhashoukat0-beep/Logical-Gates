document.addEventListener('DOMContentLoaded', () => {
    // Navigation Mobile Menu
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger) {
        burger.addEventListener('click', () => {
            // Toggle Nav
            nav.classList.toggle('nav-active');

            // Animate Links
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });

            // Burger Animation
            burger.classList.toggle('toggle');
        });
    }

    // --- Interactive Simulator Logic ---
    const simContainer = document.getElementById("gate-simulator");
    if (simContainer) {
        const gateType = simContainer.getAttribute("data-gate");
        const btnA = document.getElementById("btn-a");
        const btnB = document.getElementById("btn-b");
        const outRes = document.getElementById("out-res");
        
        let valA = 0;
        let valB = 0;

        const updateOutput = () => {
            let res = 0;
            switch(gateType) {
                case "and": res = valA & valB; break;
                case "or": res = valA | valB; break;
                case "not": res = valA === 0 ? 1 : 0; break;
                case "nand": res = (valA & valB) === 0 ? 1 : 0; break;
                case "nor": res = (valA | valB) === 0 ? 1 : 0; break;
                case "xor": res = valA ^ valB; break;
                case "xnor": res = (valA ^ valB) === 0 ? 1 : 0; break;
            }
            
            outRes.textContent = res;
            
            if (res === 1) {
                outRes.classList.add("glow-active");
            } else {
                outRes.classList.remove("glow-active");
            }
        };

        if (btnA) {
            btnA.addEventListener("click", () => {
                valA = valA === 0 ? 1 : 0;
                btnA.textContent = valA;
                if(valA === 1) {
                    btnA.classList.add("btn-active");
                    if(btnA.nextElementSibling && btnA.nextElementSibling.classList.contains('line')) {
                        btnA.nextElementSibling.classList.add('active');
                    }
                } else {
                    btnA.classList.remove("btn-active");
                    if(btnA.nextElementSibling && btnA.nextElementSibling.classList.contains('line')) {
                        btnA.nextElementSibling.classList.remove('active');
                    }
                }
                updateOutput();
            });
        }
        
        if (btnB) {
            btnB.addEventListener("click", () => {
                valB = valB === 0 ? 1 : 0;
                btnB.textContent = valB;
                if(valB === 1) {
                    btnB.classList.add("btn-active");
                    if(btnB.nextElementSibling && btnB.nextElementSibling.classList.contains('line')) {
                        btnB.nextElementSibling.classList.add('active');
                    }
                } else {
                    btnB.classList.remove("btn-active");
                    if(btnB.nextElementSibling && btnB.nextElementSibling.classList.contains('line')) {
                        btnB.nextElementSibling.classList.remove('active');
                    }
                }
                updateOutput();
            });
        }
        
        updateOutput(); // init
    }

    // --- Circuit Builder Logic ---
    const cb = document.getElementById("circuit-builder");
    if(cb) {
        const selIn1 = document.getElementById("cb-in1");
        const selIn2 = document.getElementById("cb-in2");
        const selGate = document.getElementById("cb-gate");
        const outNode = document.getElementById("cb-out");

        const computeCircuit = () => {
            const v1 = parseInt(selIn1.value);
            const v2 = parseInt(selIn2.value);
            const gate = selGate.value;
            let res = 0;

            switch(gate) {
                case "and": res = v1 & v2; break;
                case "or": res = v1 | v2; break;
                case "nand": res = (v1 & v2) === 0 ? 1 : 0; break;
                case "nor": res = (v1 | v2) === 0 ? 1 : 0; break;
                case "xor": res = v1 ^ v2; break;
                case "xnor": res = (v1 ^ v2) === 0 ? 1 : 0; break;
            }

            outNode.textContent = res;
            if(res === 1) outNode.classList.add("glow-active");
            else outNode.classList.remove("glow-active");
        };

        selIn1.addEventListener("change", computeCircuit);
        selIn2.addEventListener("change", computeCircuit);
        selGate.addEventListener("change", computeCircuit);
        computeCircuit(); // init
    }

    // --- Form validation ---
    const form = document.querySelector(".contact-form form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Message sent successfully! Thank you for reaching out.");
            form.reset();
        });
    }

});

// Add dynamic CSS rule for navLinkFade
const style = document.createElement('style');
style.innerHTML = `
    @keyframes navLinkFade {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

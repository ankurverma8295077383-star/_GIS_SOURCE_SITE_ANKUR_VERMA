document.addEventListener("DOMContentLoaded", () => {
    
    // Explicit Activation of GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // ==========================================
    // 1. EXACT TEXT REVEAL ANIMATION (NFT STYLE)
    // ==========================================
    const titleEl = document.getElementById('heroTitle');
    if (titleEl) {
        const textContent = titleEl.innerText;
        titleEl.innerHTML = ''; // Wipe original layout
        
        // Split text into lines/words to inject animated spans cleanly
        const words = textContent.split(' ');
        words.forEach(word => {
            const wordSpan = document.createElement('span');
            wordSpan.style.display = 'inline-block';
            wordSpan.style.whiteSpace = 'nowrap';
            
            word.split('').forEach(char => {
                const charSpan = document.createElement('span');
                charSpan.innerText = char;
                charSpan.classList.add('char');
                wordSpan.appendChild(charSpan);
            });
            
            titleEl.appendChild(wordSpan);
            // Re-insert spaces between parsed layout nodes
            titleEl.appendChild(document.createTextNode(' '));
        });

        // Trigger text reveal staggering setup
        gsap.to('.char', {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out",
            delay: 0.2
        });
    }

    // ==========================================
    // 2. HERO COMPONENT LOAD STAGGER
    // ==========================================
    const tl = gsap.timeline();
    tl.from(".header-container", { y: -60, opacity: 0, duration: 0.6, ease: "power3.out" })
      .from("#heroDesc", { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.2")
      .from(".hero-btns", { y: 15, opacity: 0, duration: 0.5 }, "-=0.4")
      .from(".hero-card-side", { scale: 0.93, opacity: 0, duration: 0.8, ease: "back.out(1.5)" }, "-=0.5");

    // ==========================================
    // 3. SCROLLTRIGGER INTERSECTION FOR CARDS
    // ==========================================
    gsap.from(".title-section-anim", {
        scrollTrigger: { trigger: ".title-section-anim", start: "top 85%" },
        x: -30, opacity: 0, duration: 0.6, ease: "power3.out"
    });

    gsap.utils.toArray('.nft-card').forEach((card, idx) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            delay: (idx % 3) * 0.1 // Staggers row items as page scrolls down
        });
    });

    gsap.from(".terminal-box-anim", {
        scrollTrigger: { trigger: ".terminal-box-anim", start: "top 90%" },
        y: 40, opacity: 0, duration: 0.8, ease: "power2.out"
    });

    gsap.from(".contributors-section-anim", {
        scrollTrigger: { trigger: ".contributors-section-anim", start: "top 85%" },
        y: 40, opacity: 0, duration: 0.8, ease: "power3.out"
    });

    // ==========================================
    // 4. EXACT STAGGERED LI ACCORDION DROP FLOW
    // ==========================================
    const triggers = document.querySelectorAll('.accordion-trigger');
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const card = this.closest('.nft-card');
            const targetContent = card.querySelector('.accordion-content');
            const targetIconBox = this.querySelector('.icon-box');
            const childLinks = targetContent.querySelectorAll('.link-node');
            
            const isCurrentlyOpen = card.classList.contains('active-panel');

            if (!isCurrentlyOpen) {
                // Open selected panel block
                card.classList.add('active-panel');
                
                // Animate container to fully layout dynamic inner height nodes
                gsap.to(targetContent, { height: "auto", duration: 0.45, ease: "power3.out" });
                gsap.to(targetIconBox, { rotate: -180, duration: 0.3, ease: "power2.out" });
                
                // Custom fluid flow stagger for list contents
                gsap.fromTo(childLinks, 
                    { x: -15, opacity: 0 }, 
                    { x: 0, opacity: 1, stagger: 0.05, duration: 0.3, ease: "power2.out", delay: 0.05 }
                );
            } else {
                // Close current target element sequence
                card.classList.remove('active-panel');
                gsap.to(childLinks, { opacity: 0, x: -10, duration: 0.15 });
                gsap.to(targetIconBox, { rotate: 0, duration: 0.3, ease: "power2.out" });
                gsap.to(targetContent, { height: 0, duration: 0.4, ease: "power2.inOut" });
            }
        });
    });

// ==========================================
    // 5. DATA FILTER ROUTINE (WITH DROPDOWN OVERLAY)
    // ==========================================
    const searchField = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown'); // Naya Dropdown

    if (searchField && searchDropdown) {
        searchField.addEventListener('input', function(e) {
            const val = e.target.value.toLowerCase().trim();
            searchDropdown.innerHTML = ''; // Purane dropdown results clear karo
            let matchFoundInDropdown = false;

            if (val === '') {
                searchDropdown.classList.add('hidden');
            }

            document.querySelectorAll('.nft-card').forEach(card => {
                const cardTitle = card.querySelector('h3').innerText; // Original case UI ke liye
                const cardTitleLower = cardTitle.toLowerCase();
                const links = card.querySelectorAll('.link-node a'); 
                
                let hasMatchingLinkInCard = false;

                links.forEach(link => {
                    const linkText = link.innerText;
                    const linkTextLower = linkText.toLowerCase();
                    const linkHref = link.getAttribute('href');

                    // Dropdown Generation Logic & Card Filtering Logic
                    if (val !== '' && (linkTextLower.includes(val) || cardTitleLower.includes(val))) {
                        matchFoundInDropdown = true;
                        hasMatchingLinkInCard = true;
                        
                        // 1. Dropdown item create karo
                        const dropItem = document.createElement('a');
                        dropItem.href = linkHref;
                        dropItem.target = '_blank'; // Naye tab me open hoga
                        dropItem.className = 'block px-4 py-3 border-b border-white/5 hover:bg-white/10 transition-colors text-left';
                        
                        // Dropdown UI: Upar Link name, neeche Card name
                        dropItem.innerHTML = `
                            <p class="text-sm font-bold text-white mb-0.5">${linkText}</p>
                            <p class="text-[10px] text-purple-400 uppercase tracking-wider font-semibold">Folder: ${cardTitle}</p>
                        `;
                        searchDropdown.appendChild(dropItem);
                    }
                    
                    // 2. Niche wale main cards ko hide/show karne ka logic
                    if (val === '' || linkTextLower.includes(val) || cardTitleLower.includes(val)) {
                        link.parentElement.style.display = 'block';
                    } else {
                        link.parentElement.style.display = 'none';
                    }
                });

                // Main card visibility
                if (val === '' || hasMatchingLinkInCard) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            // Dropdown visibility handle karo
            if (val !== '') {
                searchDropdown.classList.remove('hidden');
                if (!matchFoundInDropdown) {
                    searchDropdown.innerHTML = '<div class="p-4 text-sm text-gray-500 text-center font-mono">No matching GIS data found.</div>';
                }
            }
            ScrollTrigger.refresh();
        });

        // Bahar click karne par dropdown band karne ka failsafe
        document.addEventListener('click', function(e) {
            if (!searchField.contains(e.target) && !searchDropdown.contains(e.target)) {
                searchDropdown.classList.add('hidden');
            }
        });
    }

    // ==========================================
    // 6. HARDCORE ENCRYPTED CODE INTEGRITY SECURITY
    // ==========================================
    document.addEventListener('contextmenu', event => event.preventDefault());
    document.onkeydown = function(e) {
        if(e.keyCode == 123 || 
           (e.ctrlKey && e.shiftKey && (e.keyCode == 73 || e.keyCode == 74)) || 
           (e.ctrlKey && (e.keyCode == 85 || e.keyCode == 83 || e.keyCode == 67))) {
            return false;
        }
    };
});



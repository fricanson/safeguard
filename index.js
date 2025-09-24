 document.addEventListener('DOMContentLoaded', function() {
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            const mobileDropdownBtn = document.getElementById('mobileDropdownBtn');
            const mobileDropdownContent = document.getElementById('mobileDropdownContent');
            
            const yearElement = document.getElementById('year');
            const currentYear = new Date().getFullYear();
            yearElement.textContent = currentYear;
            
            // Toggle mobile menu
            mobileMenuBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent event bubbling
                
                const isOpen = mobileMenu.style.display === 'block';
                mobileMenu.style.display = isOpen ? 'none' : 'block';
                
                // Animate hamburger to X
                const spans = this.querySelectorAll('span');
                if (!isOpen) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
                } else {
                    spans[0].style.transform = 'rotate(0) translate(0, 0)';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'rotate(0) translate(0, 0)';
                }
            });
            
            // Toggle mobile dropdown
            mobileDropdownBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent event bubbling
                
                const isOpen = mobileDropdownContent.style.display === 'block';
                mobileDropdownContent.style.display = isOpen ? 'none' : 'block';
                
                // Rotate arrow
                const arrow = this.querySelector('svg');
                arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(event) {
                if (!mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                    mobileMenu.style.display = 'none';
                    
                    // Reset hamburger animation
                    const spans = mobileMenuBtn.querySelectorAll('span');
                    spans[0].style.transform = 'rotate(0) translate(0, 0)';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'rotate(0) translate(0, 0)';
                    
                    // Close dropdown too
                    mobileDropdownContent.style.display = 'none';
                    const arrow = mobileDropdownBtn.querySelector('svg');
                    arrow.style.transform = 'rotate(0deg)';
                }
            });
            
            // Prevent menu from closing when clicking inside it
            mobileMenu.addEventListener('click', function(e) {
                e.stopPropagation();
            });
            
            // FAQ toggle functionality
               var acc = document.getElementsByClassName("accordion");
               var i;

               for (i = 0; i < acc.length; i++) {
                acc[i].addEventListener("click", function () {
                this.classList.toggle("active");
                this.parentElement.classList.toggle("active");

                var pannel = this.nextElementSibling;

                if (pannel.style.display === "block") {
                    pannel.style.display = "none";
                } else {
                    pannel.style.display = "block";
                }
            });
           }
});
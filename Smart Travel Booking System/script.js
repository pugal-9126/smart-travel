document.addEventListener('DOMContentLoaded', () => {

    // Tab Switching Logic
    const tabs = document.querySelectorAll('.tab-item');
    const panels = document.querySelectorAll('.search-panel');
    const body = document.body;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked tab
            tab.classList.add('active');

            // Get target panel id
            const targetId = tab.getAttribute('data-target');
            
            // Hide all panels
            panels.forEach(panel => panel.classList.remove('active'));
            
            // Show target panel
            const targetPanel = document.getElementById(`panel-${targetId}`);
            if(targetPanel) {
                targetPanel.classList.add('active');
            }

            // Update body theme class (for CSS variables)
            body.className = `theme-${targetId}`;
        });
    });

    // Swap Btn Logic (For Bus and Train)
    const swapBtns = document.querySelectorAll('.swap-btn');
    swapBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Find the panel the button belongs to
            const panel = btn.closest('.search-panel');
            if (panel) {
                // Get the input blocks adjacent to it
                // Usually the first two input[type="text"] in the panel
                const inputs = panel.querySelectorAll('input[type="text"]');
                if (inputs.length >= 2) {
                    const temp = inputs[0].value;
                    inputs[0].value = inputs[1].value;
                    inputs[1].value = temp;
                    
                    // Add a tiny animation effect to the icon
                    const icon = btn.querySelector('i');
                    icon.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        icon.style.transform = 'scale(1)';
                    }, 200);
                }
            }
        });
    });

    // Handle search submissions
    const searchBtns = document.querySelectorAll('.btn-search');
    searchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Check if it's the bus search button
            if (btn.classList.contains('btn-bus')) {
                e.preventDefault();
                const originalText = btn.textContent;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
                
                setTimeout(() => {
                    window.location.href = 'bus-results.html';
                }, 800);
                return;
            }

            // Check if it's the train search button
            if (btn.classList.contains('btn-train')) {
                e.preventDefault();
                const originalText = btn.textContent;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
                
                // Get the inputs
                const panel = btn.closest('.search-panel');
                const inputs = panel.querySelectorAll('input');
                const fromVal = inputs[0] ? inputs[0].value.trim() : '';
                const toVal = inputs[1] ? inputs[1].value.trim() : '';
                const dateVal = inputs[2] ? inputs[2].value : '';
                
                const params = new URLSearchParams();
                if(fromVal) params.append('src', fromVal);
                if(toVal) params.append('dst', toVal);
                if(dateVal) params.append('date', dateVal);

                setTimeout(() => {
                    window.location.href = `train-results.html?${params.toString()}`;
                }, 800);
                return;
            }

            // Check if it's the metro search button
            if (btn.classList.contains('btn-metro')) {
                e.preventDefault();
                const originalText = btn.textContent;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
                
                // Get the inputs
                const panel = btn.closest('.search-panel');
                const inputs = panel.querySelectorAll('input');
                const fromVal = inputs[0] ? inputs[0].value.trim() : '';
                const toVal = inputs[1] ? inputs[1].value.trim() : '';
                
                const params = new URLSearchParams();
                if(fromVal) params.append('src', fromVal);
                if(toVal) params.append('dst', toVal);

                setTimeout(() => {
                    window.location.href = `metro-results.html?${params.toString()}`;
                }, 800);
                return;
            }

            // Check if it's the hotel search button
            if (btn.classList.contains('btn-hotel')) {
                e.preventDefault();
                const originalText = btn.textContent;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
                
                const panel = btn.closest('.search-panel');
                const inputs = panel.querySelectorAll('input');
                const cityVal = inputs[0] ? inputs[0].value.trim() : '';
                const checkInVal = inputs[1] ? inputs[1].value : '';
                const checkOutVal = inputs[2] ? inputs[2].value : '';
                
                const params = new URLSearchParams();
                if(cityVal) params.append('city', cityVal);
                if(checkInVal) params.append('in', checkInVal);
                if(checkOutVal) params.append('out', checkOutVal);

                setTimeout(() => {
                    window.location.href = `hotel-results.html?${params.toString()}`;
                }, 800);
                return;
            }

            // Normal logic for other buttons without a page yet
            if(!btn.closest('form')) {
                e.preventDefault();
                const originalText = btn.textContent;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
                btn.style.opacity = '0.9';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.opacity = '1';
                }, 1000);
            }
        });
    });
    // Modal Logic
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');

    if (loginBtn && loginModal && closeModal) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.add('active');
        });

        closeModal.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });

        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });
    }

    // Dynamic populate train results page based on URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    if (window.location.pathname.includes('train-results.html') || document.querySelector('.modify-search-header')) {
        const src = urlParams.get('src');
        const dst = urlParams.get('dst');
        const date = urlParams.get('date');
        
        const values = document.querySelectorAll('.modify-search-header .field-box .value');
        if (values.length >= 3) {
            if (src) values[0].textContent = src;
            if (dst) values[1].textContent = dst;
            if (date) {
                const d = new Date(date);
                if (!isNaN(d.getTime())) {
                    const options = { day: '2-digit', month: 'short', year: 'numeric' };
                    values[2].textContent = d.toLocaleDateString('en-GB', options);
                } else {
                    values[2].textContent = date;
                }
            }
        }
    }

    // Train Results Class Box Click to Navigate to Booking
    const classBoxes = document.querySelectorAll('.class-box');
    classBoxes.forEach(box => {
        box.addEventListener('click', () => {
            // Find train name and price from the UI or use dummy data
            const trainCard = box.closest('.train-card');
            let trainTitle = '12676 Kovai Sf Exp';
            let price = '205';
            
            if (trainCard) {
                const trainNameEl = trainCard.querySelector('.train-name');
                if (trainNameEl) trainTitle = trainNameEl.textContent.trim();
                
                const priceEl = box.querySelector('.price');
                if (priceEl && priceEl.textContent) {
                    price = priceEl.textContent.replace('₹', '').trim();
                }
            }
            
            const p = new URLSearchParams();
            p.append('train', trainTitle);
            p.append('price', price);
            
            // Add loading effect to box
            box.style.opacity = '0.7';
            
            setTimeout(() => {
                window.location.href = `train-booking.html?${p.toString()}`;
            }, 300);
        });
    });
    
    // Train Booking page populate dynamic data logic
    if (window.location.pathname.includes('train-booking.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const train = urlParams.get('train');
        const price = urlParams.get('price');
        
        if (train) {
            const titleEl = document.getElementById('booking-train-title');
            if (titleEl) titleEl.textContent = train;
            
            const summaryName = document.querySelector('.summary-train-name');
            if (summaryName) summaryName.textContent = train;
        }
        
        if (price) {
            const priceEl = document.getElementById('booking-price');
            if (priceEl) priceEl.textContent = '₹' + price;
        }
        
        // Back Button
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }
        
        // Continue Button
        const continueBtn = document.querySelector('.btn-continue');
        if (continueBtn) {
            continueBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const originalText = continueBtn.textContent;
                continueBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                
                // Simulate network request
                setTimeout(() => {
                    window.location.href = 'train-success.html';
                }, 1200);
            });
        }
    }

    // Metro Results page populate dynamic data logic
    if (window.location.pathname.includes('metro-results.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const src = urlParams.get('src');
        const dst = urlParams.get('dst');
        
        if (src) {
            const srcEl1 = document.getElementById('metro-src');
            const srcEl2 = document.getElementById('line-src');
            if(srcEl1) srcEl1.textContent = src;
            if(srcEl2) srcEl2.textContent = src;
        }
        
        if (dst) {
            const dstEl1 = document.getElementById('metro-dst');
            const dstEl2 = document.getElementById('line-dst');
            if(dstEl1) dstEl1.textContent = dst;
            if(dstEl2) dstEl2.textContent = dst;
        }

        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }
        
        // Metro Proceed to Pay logic
        const proceedBtn = document.querySelector('.btn-generate-qr');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const originalText = proceedBtn.textContent;
                proceedBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                
                const totalAmtEl = document.querySelector('.total-amt');
                let amt = '50';
                if(totalAmtEl) amt = totalAmtEl.textContent.replace('₹', '').trim();
                
                const p = new URLSearchParams();
                p.append('amt', amt);
                
                setTimeout(() => {
                    window.location.href = `payment.html?${p.toString()}`;
                }, 800);
            });
        }
        
        // Passengers increment / decrement logic (dummy)
        const minusBtn = document.querySelector('.btn-counter.minus');
        const plusBtn = document.querySelector('.btn-counter.plus');
        const countVal = document.querySelector('.count-value');
        const totalAmt = document.querySelector('.total-amt');
        
        if (minusBtn && plusBtn && countVal && totalAmt) {
            let count = 1;
            const baseFare = 50;
            
            plusBtn.addEventListener('click', () => {
                if(count < 6) {
                    count++;
                    countVal.textContent = count;
                    totalAmt.textContent = '₹' + (count * baseFare);
                }
            });
            
            minusBtn.addEventListener('click', () => {
                if(count > 1) {
                    count--;
                    countVal.textContent = count;
                    totalAmt.textContent = '₹' + (count * baseFare);
                }
            });
        }
    }
    
    // Payment Page logic
    if (window.location.pathname.includes('payment.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        let amt = urlParams.get('amt') || '50';
        
        const payBase = document.getElementById('pay-base');
        const payTotal = document.getElementById('pay-total');
        const btnAmt = document.getElementById('btn-pay-amt');
        
        if (payBase) payBase.textContent = '₹' + amt;
        if (payTotal) payTotal.textContent = '₹' + amt;
        if (btnAmt) btnAmt.textContent = '₹' + amt;
        
        // Method selection
        const methodHeaders = document.querySelectorAll('.method-header');
        methodHeaders.forEach(header => {
            header.addEventListener('click', () => {
                document.querySelectorAll('.method-card').forEach(card => card.classList.remove('active-method'));
                const card = header.closest('.method-card');
                if (card) {
                    card.classList.add('active-method');
                    const radio = card.querySelector('input[type="radio"]');
                    if (radio) radio.checked = true;
                }
            });
        });
        // Pay Button
        const payBtn = document.querySelector('.btn-pay');
        if (payBtn) {
            payBtn.addEventListener('click', (e) => {
                e.preventDefault();
                payBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Securely...';
                
                setTimeout(() => {
                    window.location.href = 'train-success.html';
                }, 1500);
            });
        }
        
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }
    }

    // Hotel Results Page logic
    if (window.location.pathname.includes('hotel-results.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const city = urlParams.get('city');
        const checkIn = urlParams.get('in');
        const checkOut = urlParams.get('out');
        
        if (city) {
            const cityEl = document.getElementById('hotel-city');
            if(cityEl) cityEl.textContent = city;
        }
        
        if (checkIn && checkOut) {
            const dIn = new Date(checkIn);
            const dOut = new Date(checkOut);
            if (!isNaN(dIn.getTime()) && !isNaN(dOut.getTime())) {
                const opt = { day: '2-digit', month: 'short' };
                const year = dOut.getFullYear();
                const dateStr = `${dIn.toLocaleDateString('en-GB', opt)} - ${dOut.toLocaleDateString('en-GB', opt)} ${year}`;
                const datesEl = document.getElementById('hotel-dates');
                if(datesEl) datesEl.textContent = dateStr;
            }
        }

        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }
        
        // "Select Room" Button logic
        const bookBtns = document.querySelectorAll('.btn-book');
        bookBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.hotel-card');
                const hotelName = card.querySelector('.title-wrap h3').textContent;
                const priceText = card.querySelector('.amount').textContent.replace(/,/g, '');
                
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                
                const p = new URLSearchParams();
                p.append('hotel', hotelName);
                p.append('price', priceText);
                
                setTimeout(() => {
                    window.location.href = `hotel-booking.html?${p.toString()}`;
                }, 600);
            });
        });
    }

    // Hotel Booking Page logic
    if (window.location.pathname.includes('hotel-booking.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const hotel = urlParams.get('hotel');
        const price = urlParams.get('price');
        
        if (hotel) {
            const hNameEl = document.getElementById('summary-hotel-name');
            if(hNameEl) hNameEl.textContent = hotel;
        }
        
        if (price) {
            const basePrice = parseInt(price);
            const nights = 2; // Fixed logic mock for now
            const totalBase = basePrice * nights;
            const taxes = Math.round(totalBase * 0.12);
            const discount = 500;
            const absoluteTotal = totalBase + taxes - discount;
            
            document.getElementById('summary-base-price').textContent = '₹' + totalBase.toLocaleString();
            document.getElementById('summary-taxes').textContent = '₹' + taxes.toLocaleString();
            document.getElementById('summary-total-price').textContent = '₹' + absoluteTotal.toLocaleString();
            
            // Proceed to Payment Action
            const proceedBtn = document.querySelector('.btn-proceed-pay');
            if (proceedBtn) {
                proceedBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    proceedBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    
                    const p = new URLSearchParams();
                    p.append('amt', absoluteTotal);
                    setTimeout(() => {
                        window.location.href = `payment.html?${p.toString()}`;
                    }, 800);
                });
            }
        }

        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }
    }
});

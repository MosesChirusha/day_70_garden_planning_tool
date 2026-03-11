(function() {
            // ---------- crop database (name, sq ft per plant, category) ----------
            const cropDatabase = [
                { name: "Tomato", sqFt: 1.0, category: "fruit" },
                { name: "Pepper", sqFt: 1.0, category: "fruit" },
                { name: "Lettuce", sqFt: 0.5, category: "leafy" },
                { name: "Carrot", sqFt: 0.25, category: "root" },
                { name: "Radish", sqFt: 0.1, category: "root" },
                { name: "Spinach", sqFt: 0.4, category: "leafy" },
                { name: "Beans (bush)", sqFt: 0.5, category: "legume" },
                { name: "Cucumber", sqFt: 1.5, category: "fruit" },
                { name: "Zucchini", sqFt: 2.0, category: "fruit" },
                { name: "Onion", sqFt: 0.25, category: "bulb" },
                { name: "Garlic", sqFt: 0.1, category: "bulb" },
                { name: "Basil", sqFt: 0.3, category: "herb" },
                { name: "Strawberry", sqFt: 0.5, category: "fruit" }
            ];

            // ---------- state ----------
            let garden = {
                width: 4,
                length: 8
            };
            let plan = []; // array of { cropName, quantity }

            // ---------- DOM elements ----------
            const widthInput = document.getElementById('width');
            const lengthInput = document.getElementById('length');
            const updateAreaBtn = document.getElementById('updateAreaBtn');
            const totalAreaSpan = document.getElementById('totalArea');
            const cropContainer = document.getElementById('cropContainer');
            const planContainer = document.getElementById('planContainer');
            const emptyPlanMessage = document.getElementById('emptyPlanMessage');
            const usedAreaSpan = document.getElementById('usedArea');
            const remainingAreaSpan = document.getElementById('remainingArea');
            const cropCountSpan = document.getElementById('cropCount');
            const warningContainer = document.getElementById('warningContainer');
            const clearPlanBtn = document.getElementById('clearPlanBtn');

            // ---------- helpers ----------
            function getTotalArea() {
                return garden.width * garden.length;
            }

            function updateAreaDisplay() {
                totalAreaSpan.textContent = getTotalArea().toFixed(1);
                updateSummaryAndWarnings();
            }

            // render crop library
            function renderCrops() {
                let html = '';
                cropDatabase.forEach(crop => {
                    html += `
                        <div class="crop-item">
                            <div class="crop-info">
                                <span class="crop-name">${crop.name}</span>
                                <span class="crop-spacing">${crop.sqFt} sq ft / plant</span>
                            </div>
                            <div class="crop-action">
                                <input type="number" id="qty-${crop.name.replace(/\s/g,'')}" min="1" value="1" style="width: 60px;">
                                <button class="btn small" data-crop="${crop.name}" data-sqft="${crop.sqFt}">add</button>
                            </div>
                        </div>
                    `;
                });
                cropContainer.innerHTML = html;

                // attach add event listeners
                cropContainer.querySelectorAll('button[data-crop]').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const cropName = btn.dataset.crop;
                        const sqFt = parseFloat(btn.dataset.sqft);
                        const input = document.getElementById(`qty-${cropName.replace(/\s/g,'')}`);
                        const qty = parseInt(input.value, 10);
                        if (isNaN(qty) || qty < 1) {
                            alert('Please enter a valid quantity (at least 1).');
                            return;
                        }
                        addToPlan(cropName, sqFt, qty);
                    });
                });
            }

            // add crop to plan
            function addToPlan(cropName, sqFt, qty) {
                // check if crop already in plan
                const existing = plan.find(item => item.cropName === cropName);
                if (existing) {
                    existing.quantity += qty;
                } else {
                    plan.push({ cropName, quantity: qty, sqFt });
                }
                renderPlan();
                updateSummaryAndWarnings();
            }

            // remove from plan
            function removeFromPlan(cropName) {
                plan = plan.filter(item => item.cropName !== cropName);
                renderPlan();
                updateSummaryAndWarnings();
            }

            // clear entire plan
            function clearPlan() {
                plan = [];
                renderPlan();
                updateSummaryAndWarnings();
            }

            // render garden plan
            function renderPlan() {
                if (plan.length === 0) {
                    planContainer.innerHTML = '';
                    emptyPlanMessage.style.display = 'block';
                } else {
                    emptyPlanMessage.style.display = 'none';
                    let html = '';
                    plan.forEach(item => {
                        html += `
                            <div class="plan-item">
                                <div class="plan-info">
                                    <span class="plan-name">${item.cropName}</span>
                                    <span class="plan-details">${item.quantity} plants · ${(item.quantity * item.sqFt).toFixed(1)} sq ft</span>
                                </div>
                                <button class="remove-btn" data-crop="${item.cropName}">✕</button>
                            </div>
                        `;
                    });
                    planContainer.innerHTML = html;

                    // attach remove events
                    planContainer.querySelectorAll('.remove-btn').forEach(btn => {
                        btn.addEventListener('click', (e) => {
                            const cropName = btn.dataset.crop;
                            removeFromPlan(cropName);
                        });
                    });
                }
            }

            // calculate totals and warnings
            function updateSummaryAndWarnings() {
                const totalArea = getTotalArea();
                let used = 0;
                plan.forEach(item => {
                    used += item.quantity * item.sqFt;
                });
                const remaining = totalArea - used;
                const cropCount = plan.reduce((acc, item) => acc + item.quantity, 0);

                usedAreaSpan.textContent = used.toFixed(1);
                remainingAreaSpan.textContent = remaining.toFixed(1);
                cropCountSpan.textContent = cropCount;

                // warnings and suggestions
                let warningHtml = '';
                if (remaining < 0) {
                    warningHtml = `<div class="warning">⚠️ You've exceeded your garden area by ${(-remaining).toFixed(1)} sq ft. Adjust quantities or remove some crops.</div>`;
                } else if (remaining > 0) {
                    // suggest crops that could fit
                    const possible = cropDatabase.filter(c => c.sqFt <= remaining + 0.01).map(c => c.name).slice(0, 3);
                    if (possible.length > 0) {
                        warningHtml = `<div class="warning" style="background: #e3f5e3; border-left-color: #3f8740; color: #1f541f;">💡 You have ${remaining.toFixed(1)} sq ft left. Consider adding: ${possible.join(', ')}.</div>`;
                    }
                }
                warningContainer.innerHTML = warningHtml;
            }

            // update dimensions from inputs
            function updateDimensions() {
                let w = parseFloat(widthInput.value);
                let l = parseFloat(lengthInput.value);
                if (isNaN(w) || w < 0.5) w = 4;
                if (isNaN(l) || l < 0.5) l = 8;
                garden.width = w;
                garden.length = l;
                widthInput.value = w;
                lengthInput.value = l;
                updateAreaDisplay();
                updateSummaryAndWarnings();
            }

            // ---------- event listeners ----------
            updateAreaBtn.addEventListener('click', updateDimensions);
            clearPlanBtn.addEventListener('click', clearPlan);

            // also update on input change (optional)
            widthInput.addEventListener('change', updateDimensions);
            lengthInput.addEventListener('change', updateDimensions);

            // ---------- initial render ----------
            renderCrops();
            updateDimensions(); // sets initial display
        })();
(function () {
    const MAX_COMPARE = 3;
    const DEFAULT_COMPARE_IDS = ["hd-650-ref", "sundara-planar"];
    const PRODUCTS = Array.isArray(window.SONIX_CATALOG) ? window.SONIX_CATALOG : [];

    const COMPARE_ROWS = [
        { label: "Category", getValue: (p) => p.categoryLabel },
        { label: "Price (INR)", getValue: (p) => formatPrice(p.price) },
        { label: "Lab Rating", getValue: (p) => `${p.rating.toFixed(1)} / 5.0` },
        { label: "Driver / Topology", getValue: (p) => p.driver },
        { label: "Frequency Range", getValue: (p) => p.frequency },
        { label: "Impedance", getValue: (p) => p.impedance },
        { label: "Sensitivity / Output", getValue: (p) => p.sensitivity },
        { label: "Drive Requirement", getValue: (p) => p.amplification },
        { label: "Connectivity", getValue: (p) => p.connectivity },
        { label: "Weight", getValue: (p) => p.weight },
        { label: "Best Suited For", getValue: (p) => p.bestFor },
        { label: "Sub-Bass / Bass", getValue: (p) => `${p.tuning.bass} / 100`, scoreKey: "bass" },
        { label: "Midrange Clarity", getValue: (p) => `${p.tuning.mids} / 100`, scoreKey: "mids" },
        { label: "Treble Extension", getValue: (p) => `${p.tuning.treble} / 100`, scoreKey: "treble" },
        { label: "Soundstage Width", getValue: (p) => `${p.tuning.stage} / 100`, scoreKey: "stage" },
        { label: "Detail Retrieval", getValue: (p) => `${p.tuning.detail} / 100`, scoreKey: "detail" }
    ];

    const state = {
        category: "all",
        query: "",
        sort: "featured",
        selectedIds: DEFAULT_COMPARE_IDS.filter((id) => PRODUCTS.some((p) => p.id === id)),
        highlightDiff: true
    };

    const dom = {
        menuToggle: document.getElementById("menu-toggle"),
        primaryNav: document.getElementById("primary-nav"),
        navCompareCount: document.getElementById("nav-compare-count"),
        categoryTabs: document.getElementById("category-tabs"),
        searchInput: document.getElementById("search-input"),
        sortSelect: document.getElementById("sort-select"),
        resultCount: document.getElementById("result-count"),
        productGrid: document.getElementById("product-grid"),
        compareContainer: document.getElementById("compare-container"),
        diffToggle: document.getElementById("diff-toggle"),
        presetCompareBtn: document.getElementById("preset-compare-btn"),
        clearCompareBtn: document.getElementById("clear-compare-btn"),
        compareDock: document.getElementById("compare-dock"),
        dockTitle: document.getElementById("dock-title"),
        dockChips: document.getElementById("dock-chips"),
        specModal: document.getElementById("spec-modal"),
        modalBody: document.getElementById("modal-body"),
        modalClose: document.getElementById("modal-close")
    };

    function formatPrice(amount) {
        return `₹${Number(amount).toLocaleString("en-IN")}`;
    }

    function escapeHtml(text) {
        return String(text)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");
    }

    function renderTonalBar(label, value) {
        const clamped = Math.max(0, Math.min(100, Number(value) || 0));
        return `
            <div class="tonal-row">
                <span>${escapeHtml(label)}</span>
                <div class="bar-track" aria-hidden="true">
                    <div class="bar-fill" style="width: ${clamped}%"></div>
                </div>
                <span>${clamped}</span>
            </div>
        `;
    }

    function getFilteredProducts() {
        const q = state.query.trim().toLowerCase();
        const filtered = PRODUCTS.filter((product) => {
            const matchesCategory = state.category === "all" || product.category === state.category;
            if (!matchesCategory) {
                return false;
            }
            if (!q) {
                return true;
            }
            const searchable = [
                product.brand,
                product.name,
                product.categoryLabel,
                product.driver,
                product.impedance,
                product.bestFor,
                product.summary
            ]
                .join(" ")
                .toLowerCase();
            return searchable.includes(q);
        });

        const sorted = [...filtered];
        if (state.sort === "price-asc") {
            sorted.sort((a, b) => a.price - b.price);
        } else if (state.sort === "price-desc") {
            sorted.sort((a, b) => b.price - a.price);
        } else if (state.sort === "rating-desc") {
            sorted.sort((a, b) => b.rating - a.rating);
        }
        return sorted;
    }

    function toggleSelection(productId) {
        const idx = state.selectedIds.indexOf(productId);
        if (idx >= 0) {
            state.selectedIds.splice(idx, 1);
        } else if (state.selectedIds.length < MAX_COMPARE) {
            state.selectedIds.push(productId);
        }
        renderAll();
    }

    function renderCatalog() {
        const items = getFilteredProducts();
        const atLimit = state.selectedIds.length >= MAX_COMPARE;

        dom.resultCount.textContent = `Showing ${items.length} of ${PRODUCTS.length} reference devices`;

        if (items.length === 0) {
            dom.productGrid.innerHTML = `
                <div class="empty-state">
                    <p>No audio devices matched your current filter or search query.</p>
                    <button type="button" class="btn btn-secondary btn-sm" data-reset-filters="true">
                        Reset Filters
                    </button>
                </div>
            `;
            return;
        }

        dom.productGrid.innerHTML = items
            .map((p) => {
                const isSelected = state.selectedIds.includes(p.id);
                const disabledAttr = !isSelected && atLimit ? "disabled" : "";
                const compareText = isSelected
                    ? "Selected"
                    : atLimit
                      ? "Max 3 Selected"
                      : "Add to Compare";
                const compareBtnClass = isSelected ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";

                return `
                    <article class="product-card ${isSelected ? "is-selected" : ""}">
                        <div class="card-top">
                            <span class="category-badge">${escapeHtml(p.categoryLabel)}</span>
                            <span class="rating-pill">&#9733; ${p.rating.toFixed(1)}</span>
                        </div>

                        <div class="card-art">${p.artwork}</div>

                        <span class="card-brand">${escapeHtml(p.brand)}</span>
                        <div class="card-title-row">
                            <h3 class="card-title">${escapeHtml(p.name)}</h3>
                            <span class="card-price">${formatPrice(p.price)}</span>
                        </div>

                        <p class="card-summary">${escapeHtml(p.summary)}</p>

                        <div class="spec-pills">
                            <div class="spec-chip">
                                <span>Impedance</span>
                                <strong title="${escapeHtml(p.impedance)}">${escapeHtml(p.impedance)}</strong>
                            </div>
                            <div class="spec-chip">
                                <span>Sensitivity</span>
                                <strong title="${escapeHtml(p.sensitivity)}">${escapeHtml(p.sensitivity)}</strong>
                            </div>
                            <div class="spec-chip">
                                <span>Driver</span>
                                <strong title="${escapeHtml(p.driver)}">${escapeHtml(p.driver)}</strong>
                            </div>
                        </div>

                        <div class="tonal-preview" aria-label="Tonal profile">
                            ${renderTonalBar("Bass", p.tuning.bass)}
                            ${renderTonalBar("Mids", p.tuning.mids)}
                            ${renderTonalBar("Treble", p.tuning.treble)}
                        </div>

                        <div class="card-actions">
                            <button
                                type="button"
                                class="btn btn-ghost btn-sm"
                                data-inspect="${escapeHtml(p.id)}"
                            >
                                Inspect Specs
                            </button>
                            <button
                                type="button"
                                class="${compareBtnClass}"
                                data-compare="${escapeHtml(p.id)}"
                                aria-pressed="${isSelected}"
                                ${disabledAttr}
                            >
                                ${compareText}
                            </button>
                        </div>
                    </article>
                `;
            })
            .join("");
    }

    function renderComparisonMatrix() {
        const selected = state.selectedIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter(Boolean);

        if (selected.length === 0) {
            dom.compareContainer.innerHTML = `
                <div class="compare-empty">
                    <p>No devices selected yet. Pick up to 3 models from the catalog above or load the reference pair.</p>
                    <button type="button" class="btn btn-primary btn-sm" data-load-preset="true">
                        Load Reference Pair
                    </button>
                </div>
            `;
            return;
        }

        const headerCols = selected
            .map(
                (p) => `
                    <th scope="col">
                        <div class="compare-col-head">
                            <div>
                                <span>${escapeHtml(p.brand)}</span>
                                <strong>${escapeHtml(p.name)}</strong>
                            </div>
                            <button
                                type="button"
                                class="remove-col-btn"
                                data-remove-compare="${escapeHtml(p.id)}"
                                aria-label="Remove ${escapeHtml(p.name)} from comparison"
                            >
                                &times;
                            </button>
                        </div>
                    </th>
                `
            )
            .join("");

        const bodyRows = COMPARE_ROWS.map((row) => {
            const values = selected.map((p) => row.getValue(p));
            const hasDiff = selected.length > 1 && new Set(values).size > 1;
            const rowClass = state.highlightDiff && hasDiff ? "diff-row" : "";

            const cells = selected
                .map((p, i) => {
                    if (row.scoreKey) {
                        const score = p.tuning[row.scoreKey];
                        return `
                            <td>
                                <div class="bar-track" style="margin-bottom: 0.35rem" aria-hidden="true">
                                    <div class="bar-fill" style="width: ${score}%"></div>
                                </div>
                                <span>${escapeHtml(values[i])}</span>
                            </td>
                        `;
                    }
                    return `<td>${escapeHtml(values[i])}</td>`;
                })
                .join("");

            return `
                <tr class="${rowClass}">
                    <th scope="row">${escapeHtml(row.label)}</th>
                    ${cells}
                </tr>
            `;
        }).join("");

        dom.compareContainer.innerHTML = `
            <div class="compare-scroll">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th scope="col">Specification</th>
                            ${headerCols}
                        </tr>
                    </thead>
                    <tbody>
                        ${bodyRows}
                    </tbody>
                </table>
            </div>
        `;
    }

    function renderDock() {
        const selected = state.selectedIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter(Boolean);

        dom.navCompareCount.textContent = String(selected.length);

        if (selected.length === 0) {
            dom.compareDock.hidden = true;
            return;
        }

        dom.compareDock.hidden = false;
        dom.dockTitle.textContent = `${selected.length} of ${MAX_COMPARE} selected`;
        dom.dockChips.innerHTML = selected
            .map(
                (p) => `
                    <span class="dock-chip">
                        <span>${escapeHtml(p.name)}</span>
                        <button
                            type="button"
                            data-remove-compare="${escapeHtml(p.id)}"
                            aria-label="Remove ${escapeHtml(p.name)}"
                        >
                            &times;
                        </button>
                    </span>
                `
            )
            .join("");
    }

    function openSpecModal(productId) {
        const p = PRODUCTS.find((item) => item.id === productId);
        if (!p) {
            return;
        }
        const isSelected = state.selectedIds.includes(p.id);
        const atLimit = state.selectedIds.length >= MAX_COMPARE;

        dom.modalBody.innerHTML = `
            <span class="eyebrow">${escapeHtml(p.brand)} &bull; ${escapeHtml(p.categoryLabel)}</span>
            <h2 id="modal-title" style="margin: 0.3rem 0 0.5rem;">${escapeHtml(p.name)} &mdash; ${formatPrice(p.price)}</h2>
            <p style="margin: 0 0 1rem; color: var(--text-secondary);">${escapeHtml(p.summary)}</p>

            <div class="card-art" style="height: 140px;">${p.artwork}</div>

            <div class="modal-spec-grid">
                <div class="modal-spec-item"><span>Driver Topology</span><strong>${escapeHtml(p.driver)}</strong></div>
                <div class="modal-spec-item"><span>Frequency Response</span><strong>${escapeHtml(p.frequency)}</strong></div>
                <div class="modal-spec-item"><span>Impedance</span><strong>${escapeHtml(p.impedance)}</strong></div>
                <div class="modal-spec-item"><span>Sensitivity / Power</span><strong>${escapeHtml(p.sensitivity)}</strong></div>
                <div class="modal-spec-item"><span>Amplification</span><strong>${escapeHtml(p.amplification)}</strong></div>
                <div class="modal-spec-item"><span>Weight</span><strong>${escapeHtml(p.weight)}</strong></div>
            </div>

            <h3 style="margin: 0 0 0.5rem; font-size: 0.95rem;">Acoustic Tuning Profile</h3>
            <div class="tonal-preview">
                ${renderTonalBar("Sub-Bass", p.tuning.bass)}
                ${renderTonalBar("Midrange", p.tuning.mids)}
                ${renderTonalBar("Treble", p.tuning.treble)}
                ${renderTonalBar("Stage", p.tuning.stage)}
                ${renderTonalBar("Detail", p.tuning.detail)}
            </div>

            <h3 style="margin: 0.9rem 0 0.35rem; font-size: 0.95rem;">Highlights</h3>
            <ul class="modal-pros">
                ${p.pros.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>

            <button
                type="button"
                class="btn ${isSelected ? "btn-secondary" : "btn-primary"}"
                data-compare="${escapeHtml(p.id)}"
                ${!isSelected && atLimit ? "disabled" : ""}
            >
                ${isSelected ? "Remove from Comparison" : atLimit ? "Comparison Full (Max 3)" : "Add to Comparison"}
            </button>
        `;

        dom.specModal.hidden = false;
        dom.modalClose.focus();
    }

    function closeSpecModal() {
        dom.specModal.hidden = true;
    }

    function renderAll() {
        renderCatalog();
        renderComparisonMatrix();
        renderDock();
    }

    function bindEvents() {
        dom.menuToggle.addEventListener("click", () => {
            const open = dom.primaryNav.classList.toggle("is-open");
            dom.menuToggle.setAttribute("aria-expanded", String(open));
        });

        dom.primaryNav.addEventListener("click", (e) => {
            if (e.target.matches(".nav-link")) {
                dom.primaryNav.classList.remove("is-open");
                dom.menuToggle.setAttribute("aria-expanded", "false");
            }
        });

        dom.categoryTabs.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-category]");
            if (!btn) {
                return;
            }
            state.category = btn.dataset.category;
            dom.categoryTabs.querySelectorAll(".tab-btn").forEach((tab) => {
                const active = tab === btn;
                tab.classList.toggle("active", active);
                tab.setAttribute("aria-selected", String(active));
            });
            renderCatalog();
        });

        dom.searchInput.addEventListener("input", (e) => {
            state.query = e.target.value;
            renderCatalog();
        });

        dom.sortSelect.addEventListener("change", (e) => {
            state.sort = e.target.value;
            renderCatalog();
        });

        dom.diffToggle.checked = state.highlightDiff;
        dom.diffToggle.addEventListener("change", (e) => {
            state.highlightDiff = e.target.checked;
            renderComparisonMatrix();
        });

        dom.presetCompareBtn.addEventListener("click", () => {
            state.selectedIds = [...DEFAULT_COMPARE_IDS];
            renderAll();
        });

        dom.clearCompareBtn.addEventListener("click", () => {
            state.selectedIds = [];
            renderAll();
        });

        document.addEventListener("click", (e) => {
            const compareBtn = e.target.closest("[data-compare]");
            if (compareBtn) {
                toggleSelection(compareBtn.dataset.compare);
                if (!dom.specModal.hidden) {
                    openSpecModal(compareBtn.dataset.compare);
                }
                return;
            }

            const removeBtn = e.target.closest("[data-remove-compare]");
            if (removeBtn) {
                toggleSelection(removeBtn.dataset.removeCompare);
                return;
            }

            const inspectBtn = e.target.closest("[data-inspect]");
            if (inspectBtn) {
                openSpecModal(inspectBtn.dataset.inspect);
                return;
            }

            if (e.target.closest("[data-load-preset]")) {
                state.selectedIds = [...DEFAULT_COMPARE_IDS];
                renderAll();
                return;
            }

            if (e.target.closest("[data-reset-filters]")) {
                state.category = "all";
                state.query = "";
                state.sort = "featured";
                dom.searchInput.value = "";
                dom.sortSelect.value = "featured";
                dom.categoryTabs.querySelectorAll(".tab-btn").forEach((tab) => {
                    const isAll = tab.dataset.category === "all";
                    tab.classList.toggle("active", isAll);
                    tab.setAttribute("aria-selected", String(isAll));
                });
                renderCatalog();
            }
        });

        dom.modalClose.addEventListener("click", closeSpecModal);
        dom.specModal.addEventListener("click", (e) => {
            if (e.target === dom.specModal) {
                closeSpecModal();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !dom.specModal.hidden) {
                closeSpecModal();
            }
        });
    }

    bindEvents();
    renderAll();
})();

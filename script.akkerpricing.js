.it.has-opts { cursor: pointer; position: relative; padding-right: 28px; transition: background .15s; }
.it.has-opts:hover { background: rgba(110, 38, 44, .05); border-radius: 10px; }
.it.has-opts::after { content: '›'; position: absolute; right: 10px; top: 50%; transform: translateY(-50%); font-size: 1.3rem; opacity: .55; }
.opt-modal-backdrop { position: fixed; inset: 0; background: rgba(24, 18, 16, .48); display: flex; align-items: flex-end; justify-content: center; z-index: 120; padding: 16px; }
@media (min-width: 640px) { .opt-modal-backdrop { align-items: center; } }
.opt-modal { background: var(--bg, #faf6f0); color: var(--ink, #231815); width: 100%; max-width: 460px; border-radius: 18px; padding: 22px; box-shadow: 0 20px 50px rgba(0,0,0,.25); max-height: 85vh; overflow-y: auto; }
.opt-modal-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
.opt-modal-head h3 { margin: 0; font-size: 1.35rem; }
.opt-close { background: none; border: 0; font-size: 1.5rem; cursor: pointer; line-height: 1; padding: 4px 8px; color: inherit; }
.opt-group { margin-top: 16px; border-top: 1px solid rgba(35,24,21,.12); padding-top: 12px; }
.opt-group h4 { margin: 0 0 8px; font-size: .85rem; text-transform: uppercase; letter-spacing: .06em; opacity: .7; }
.opt-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: 10px; cursor: pointer; gap: 10px; }
.opt-row:hover { background: rgba(35,24,21,.05); }
.opt-row label { display: flex; align-items: center; gap: 10px; cursor: pointer; flex: 1; }
.opt-total-bar { margin-top: 20px; padding-top: 14px; border-top: 1px solid rgba(35,24,21,.15); display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 1.2rem; }
const ITEM_OPTIONS = {
  // Multi-price / size & variant items
  "Benedicts, bacon": { sizes: [{ label: "Single", price: 62 }, { label: "Double", price: 92 }] },
  "Benedicts, bacon & avocado": { sizes: [{ label: "Single", price: 89 }, { label: "Double", price: 119 }] },
  "Chicken Salad": { sizes: [{ label: "Half", price: 77 }, { label: "Full", price: 102 }] },
  "Banting Chicken Salad": { sizes: [{ label: "Half", price: 87 }, { label: "Full", price: 112 }] },
  "Chicken & Bacon Salad": { sizes: [{ label: "Half", price: 78 }, { label: "Full", price: 106 }] },
  "Wille Dingo": { sizes: [{ label: "Not so hungry", price: 69 }, { label: "Very hungry", price: 103 }] },
  "Cake of the day": { sizes: [{ label: "Standard slice", price: 55 }, { label: "Deluxe / Specialty slice", price: 75 }] },
  "Filter Coffee": { sizes: [{ label: "Cup", price: 33 }, { label: "Mug", price: 43 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Filter Coffee refill": { sizes: [{ label: "Cup", price: 26 }, { label: "Mug", price: 36 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Caffeine Free Coffee": { sizes: [{ label: "Cup", price: 38 }, { label: "Mug", price: 48 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Camp Coffee": { sizes: [{ label: "Cup", price: 42 }, { label: "Mug", price: 52 }] },
  "Cappuccino": { sizes: [{ label: "Small / Cup", price: 42 }, { label: "Medium / Mug", price: 52 }, { label: "Large", price: 58 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Caffeine Free Cappuccino": { sizes: [{ label: "Cup", price: 42 }, { label: "Mug", price: 52 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Skinny Cappuccino": { sizes: [{ label: "Cup", price: 40 }, { label: "Mug", price: 50 }] },
  "Cappuccino with cream or mousse": { sizes: [{ label: "Small / Cup", price: 46 }, { label: "Medium / Mug", price: 56 }, { label: "Large", price: 62 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Espresso": { sizes: [{ label: "Single", price: 26 }, { label: "Double", price: 32 }] },
  "Americano": { sizes: [{ label: "Cup", price: 36 }, { label: "Mug", price: 46 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Flat White": { sizes: [{ label: "Cup", price: 37 }, { label: "Mug", price: 49 }], addons: [{ label: "Alternative milk", price: 6 }] },
  "Red Cappuccino": { sizes: [{ label: "Cup", price: 40 }, { label: "Mug", price: 54 }], addons: [{ label: "Alternative milk", price: 6 }] },

  // Free included choices (R0 change) & Build-your-own top-ups
  "Savoury Tart Quiche": { sizes: [{ label: "With salad", price: 72 }, { label: "With chips", price: 72 }] },
  "Spinach Quiche": { sizes: [{ label: "With salad", price: 72 }, { label: "With chips", price: 72 }] },
  "Biltong Quiche": { sizes: [{ label: "With salad", price: 77 }, { label: "With chips", price: 77 }] },
  "Spinach, Feta & Mushroom Pancake": { sizes: [{ label: "With salad", price: 89 }, { label: "With chips", price: 89 }] },
  "Mince Pancake": { sizes: [{ label: "With salad", price: 99 }, { label: "With chips", price: 99 }] },
  "Chicken Mayo & Mushroom Pancake": { sizes: [{ label: "With salad", price: 99 }, { label: "With chips", price: 99 }] },
  "Akker Medley": { sizes: [{ label: "Prego sauce", price: 119 }, { label: "Smokey BBQ sauce", price: 119 }] },
  "Waffle, caramel & banana": { sizes: [{ label: "With cream", price: 62 }, { label: "With ice cream", price: 62 }] },
  "Waffle, chocolate mousse": { sizes: [{ label: "With cream", price: 65 }, { label: "With ice cream", price: 65 }] },
  "Waffle with syrup": { sizes: [{ label: "With cream", price: 52 }, { label: "With ice cream", price: 52 }] },
  "Fresh Fruit Salad": { sizes: [{ label: "With cream", price: 51 }, { label: "With ice cream", price: 51 }] },
  "Chocolate Mousse": { sizes: [{ label: "With cream", price: 82 }, { label: "With ice cream", price: 82 }] },
  "Warm Chocolate Pudding": { sizes: [{ label: "With cream", price: 93 }, { label: "With ice cream", price: 93 }] },
  "Pedros": { sizes: [{ label: "Cape Velvet", price: 63 }, { label: "Kahlua", price: 63 }, { label: "Amarula", price: 63 }] },
  "Omelette base": {
    sizes: [{ label: "Plain Omelette Base", price: 37 }],
    addons: [
      { label: "Ham", price: 32 }, { label: "Bacon", price: 32 }, { label: "Mince", price: 32 },
      { label: "Avocado", price: 32 }, { label: "Tomato", price: 17 }, { label: "Mushrooms", price: 17 },
      { label: "Green Pepper", price: 17 }, { label: "Onion", price: 17 }, { label: "Spinach", price: 25 },
      { label: "Feta", price: 25 }, { label: "Cheddar", price: 25 }, { label: "Mozzarella", price: 25 }
    ]
  }
};

function openItemModal(name, priceStr, desc) {
  const cfg = ITEM_OPTIONS[name];
  if (!cfg) return;
  const old = document.getElementById('optModal');
  if (old) old.remove();

  const wrap = document.createElement('div');
  wrap.id = 'optModal';
  wrap.className = 'opt-modal-backdrop';
  wrap.innerHTML = `
    <div class="opt-modal" role="dialog" aria-modal="true" aria-label="${name}">
      <div class="opt-modal-head">
        <div>
          <h3>${name}</h3>
          ${desc ? `<p class="note" style="margin:4px 0 0">${desc}</p>` : ''}
        </div>
        <button class="opt-close" type="button" aria-label="Close">&times;</button>
      </div>
      ${cfg.sizes ? `
        <div class="opt-group">
          <h4>Choose Option / Size</h4>
          ${cfg.sizes.map((s, idx) => `
            <div class="opt-row">
              <label><input type="radio" name="opt-size" value="${s.price}" ${idx === 0 ? 'checked' : ''}> <span>${s.label}</span></label>
              <span>R${s.price}</span>
            </div>
          `).join('')}
        </div>` : ''}
      ${cfg.addons ? `
        <div class="opt-group">
          <h4>Extras / Top-ups</h4>
          ${cfg.addons.map(a => `
            <div class="opt-row">
              <label><input type="checkbox" class="opt-addon" value="${a.price}"> <span>${a.label}</span></label>
              <span>+R${a.price}</span>
            </div>
          `).join('')}
        </div>` : ''}
      <div class="opt-total-bar">
        <span>Total</span>
        <span id="optLiveTotal">R0</span>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);

  const updateTotal = () => {
    const sizeInput = wrap.querySelector('input[name="opt-size"]:checked');
    let total = sizeInput ? Number(sizeInput.value) : 0;
    wrap.querySelectorAll('.opt-addon:checked').forEach(cb => total += Number(cb.value));
    wrap.querySelector('#optLiveTotal').textContent = 'R' + total;
  };
  wrap.addEventListener('change', updateTotal);
  wrap.querySelector('.opt-close').onclick = () => wrap.remove();
  wrap.onclick = e => { if (e.target === wrap) wrap.remove(); };
  updateTotal();
}

function showTab(k) {
  if (!M[k]) k = 'specials';
  tabs.innerHTML = Object.keys(M).map(x => `<button role="tab" aria-selected="${x == k}" data-k="${x}">${M[x].t}</button>`).join('');
  const sel = tabs.querySelector('[aria-selected="true"]');
  if (sel) tabs.scrollLeft = sel.offsetLeft - (tabs.clientWidth - sel.offsetWidth) / 2;
  const m = M[k];
  panel.innerHTML = m.deals
    ? m.deals.map(d => `<div class="deal"><h3>${d[0]}</h3><p><b>${d[1]}</b></p><p style="color:var(--ink);margin-top:4px">${d[2]}</p></div>`).join('')
    : '<div class="items">' + m.i.map(x => {
        if (x.length < 3) return `<h3 class="sh">${x[0]}${x[1] ? `<small>${x[1]}</small>` : ''}</h3>`;
        const interactive = Boolean(ITEM_OPTIONS[x[0]]);
        return `<div class="it${interactive ? ' has-opts' : ''}" data-item="${x[0].replace(/"/g, '&quot;')}" data-price="${x[1]}" data-desc="${(x[2] || '').replace(/"/g, '&quot;')}"><b>${x[0]}</b><span class="p">${x[1]}</span><small>${x[2]}</small></div>`;
      }).join('') + '</div>';

  panel.querySelectorAll('.it.has-opts').forEach(el => {
    el.onclick = () => openItemModal(el.dataset.item, el.dataset.price, el.dataset.desc);
  });
  panel.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300 });
}
